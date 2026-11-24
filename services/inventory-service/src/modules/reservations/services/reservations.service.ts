import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InventoryReservation, ReservationStatus } from '@oasis/prisma-inventory';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { runSerializable } from '../../../common/serializable-transaction.util';
import { PrismaService } from '../../../prisma/prisma.service';
import { InventoryService } from '../../inventory/services/inventory.service';
import { CreateReservationDto } from '../dto/create-reservation.dto';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectPinoLogger(ReservationsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly inventoryService: InventoryService,
  ) {}

  // ─── Availability pre-check ────────────────────────────────────────────────
  // Read-only — checks every item's shelf stock in one pass so a caller can
  // report every shortfall at once instead of only discovering the second
  // one after fixing the first and resubmitting.

  async checkAvailability(
    branchId: string,
    items: { variantId: string; quantity: number }[],
  ): Promise<
    { variantId: string; available: number; requested: number }[]
  > {
    const location = await this.prisma.stockLocation.findUnique({
      where: { branchId_type: { branchId, type: 'SHELF' } },
    });
    if (!location) {
      throw new NotFoundException(
        `Shelf location not found for branch ${branchId}`,
      );
    }

    const shelfRows = await this.prisma.shelfStock.findMany({
      where: {
        locationId: location.id,
        variantId: { in: items.map((i) => i.variantId) },
      },
    });
    const byVariant = new Map(shelfRows.map((r) => [r.variantId, r]));

    const shortfalls: { variantId: string; available: number; requested: number }[] = [];
    for (const item of items) {
      const row = byVariant.get(item.variantId);
      const available = row ? row.pairCount - row.reservedPairs : 0;
      if (available < item.quantity) {
        shortfalls.push({ variantId: item.variantId, available, requested: item.quantity });
      }
    }
    return shortfalls;
  }

  // ─── Reserve ──────────────────────────────────────────────────────────────

  async reserveInventory(dto: CreateReservationDto) {
    // Resolve locationId from branchId — reservations always target a SHELF.
    const location = await this.prisma.stockLocation.findUnique({
      where: { branchId_type: { branchId: dto.branchId, type: 'SHELF' } },
    });
    if (!location) {
      throw new NotFoundException(
        `Shelf location not found for branch ${dto.branchId}`,
      );
    }

    return runSerializable(this.prisma, async (tx) => {
      const shelfStock = await tx.shelfStock.findUnique({
        where: {
          locationId_variantId: {
            locationId: location.id,
            variantId: dto.variantId,
          },
        },
      });

      if (!shelfStock) {
        throw new BadRequestException(
          `No shelf stock found for variant ${dto.variantId} at branch ${dto.branchId}`,
        );
      }

      const available = shelfStock.pairCount - shelfStock.reservedPairs;
      if (available < dto.quantity) {
        throw new BadRequestException(
          `Insufficient available stock. Available: ${available}, requested: ${dto.quantity}`,
        );
      }

      const reservation = await tx.inventoryReservation.create({
        data: {
          variantId: dto.variantId,
          locationId: location.id,
          quantity: dto.quantity,
          referenceId: dto.referenceId,
          createdBy: dto.createdBy,
          expiresAt: new Date(dto.expiresAt),
          status: ReservationStatus.ACTIVE,
        },
      });
      await tx.shelfStock.update({
        where: { id: shelfStock.id },
        data: { reservedPairs: { increment: dto.quantity } },
      });

      return reservation;
    });
  }

  // ─── Settle an active hold (release / expire) ─────────────────────────────
  // Moves an ACTIVE hold to a terminal state and returns its pairs to the
  // shelf. The status change is a conditional update (only from ACTIVE), so
  // when the expiry cron and a release race, exactly one of them returns the
  // pairs. Losing the race is a no-op, not an error.
  private async settleActiveHold(
    reservationId: string,
    target: 'RELEASED' | 'EXPIRED',
  ): Promise<{ reservation: InventoryReservation; changed: boolean }> {
    return runSerializable(this.prisma, async (tx) => {
      const reservation = await tx.inventoryReservation.findUnique({
        where: { id: reservationId },
      });
      if (!reservation) {
        throw new NotFoundException(`Reservation ${reservationId} not found`);
      }

      // Already released/expired/completed — nothing left to do. Rejecting or
      // holding an order whose reservation the cron already expired (a long
      // review-queue wait) is the normal case, not an error.
      if (reservation.status !== ReservationStatus.ACTIVE) {
        return { reservation, changed: false };
      }

      const claimed = await tx.inventoryReservation.updateMany({
        where: { id: reservationId, status: ReservationStatus.ACTIVE },
        data: { status: target, releasedAt: new Date() },
      });
      if (claimed.count === 0) {
        // Another request settled it between our read and our claim.
        const current = await tx.inventoryReservation.findUniqueOrThrow({
          where: { id: reservationId },
        });
        return { reservation: current, changed: false };
      }

      const shelfStock = await tx.shelfStock.findUnique({
        where: {
          locationId_variantId: {
            locationId: reservation.locationId,
            variantId: reservation.variantId,
          },
        },
      });
      if (shelfStock) {
        const returned = await tx.shelfStock.updateMany({
          where: { id: shelfStock.id, reservedPairs: { gte: reservation.quantity } },
          data: { reservedPairs: { decrement: reservation.quantity } },
        });
        if (returned.count === 0) {
          // Would drive reservedPairs negative — the stock records disagree
          // with the hold. Abort the whole change rather than guess.
          throw new Error(
            `Shelf ${shelfStock.id} holds fewer reserved pairs than reservation ${reservationId} — stock needs review`,
          );
        }
      }

      const updated = await tx.inventoryReservation.findUniqueOrThrow({
        where: { id: reservationId },
      });
      return { reservation: updated, changed: true };
    });
  }

  // ─── Release ──────────────────────────────────────────────────────────────

  async releaseReservation(reservationId: string) {
    const { reservation } = await this.settleActiveHold(
      reservationId,
      ReservationStatus.RELEASED,
    );
    return reservation;
  }

  // ─── Complete ─────────────────────────────────────────────────────────────

  // Called when a sale is confirmed. Two cases, each decided by a conditional
  // update so concurrent calls cannot both act on the same state:
  //   - hold is still ACTIVE: the sale consumes the held pairs
  //     (pairCount and reservedPairs both go down).
  //   - hold lapsed (released/expired) while the order waited for approval:
  //     the sale must fit current shelf stock, so it only goes through if
  //     pairCount still covers it. Two lapsed holds can't both take the same
  //     last pairs.
  async completeReservation(reservationId: string) {
    return runSerializable(this.prisma, async (tx) => {
      const reservation = await tx.inventoryReservation.findUnique({
        where: { id: reservationId },
      });
      if (!reservation) {
        throw new NotFoundException(`Reservation ${reservationId} not found`);
      }
      if (reservation.status === ReservationStatus.COMPLETED) {
        return reservation; // already completed — idempotent no-op
      }

      const shelfStock = await tx.shelfStock.findUnique({
        where: {
          locationId_variantId: {
            locationId: reservation.locationId,
            variantId: reservation.variantId,
          },
        },
      });
      if (!shelfStock) {
        throw new BadRequestException('Shelf stock not found for this reservation');
      }

      const quantity = reservation.quantity;

      // Case 1: the hold is still active — consume it.
      const activeClaim = await tx.inventoryReservation.updateMany({
        where: { id: reservationId, status: ReservationStatus.ACTIVE },
        data: { status: ReservationStatus.COMPLETED, completedAt: new Date() },
      });
      if (activeClaim.count === 1) {
        const consumed = await tx.shelfStock.updateMany({
          where: {
            id: shelfStock.id,
            pairCount: { gte: quantity },
            reservedPairs: { gte: quantity },
          },
          data: {
            pairCount: { decrement: quantity },
            reservedPairs: { decrement: quantity },
          },
        });
        if (consumed.count === 0) {
          throw new Error(
            `Shelf ${shelfStock.id} cannot cover active reservation ${reservationId} — stock needs review`,
          );
        }
        return tx.inventoryReservation.findUniqueOrThrow({ where: { id: reservationId } });
      }

      // Case 2: the hold lapsed (its pairs were already returned to the shelf).
      // Re-validate against CURRENT stock: other sales may have taken it while
      // this order waited for approval.
      const lapsedClaim = await tx.inventoryReservation.updateMany({
        where: {
          id: reservationId,
          status: { in: [ReservationStatus.RELEASED, ReservationStatus.EXPIRED] },
        },
        data: { status: ReservationStatus.COMPLETED, completedAt: new Date() },
      });
      if (lapsedClaim.count === 0) {
        // Completed by a concurrent request between our read and our claim.
        return tx.inventoryReservation.findUniqueOrThrow({ where: { id: reservationId } });
      }

      // Lapsed orders may consume only unreserved stock. A simple pairCount
      // check can take pairs already held by someone else. Keep the check and
      // decrement in one row-locked SQL statement under concurrent holds.
      const sold = await tx.$executeRaw`UPDATE "shelf_stock" SET "pairCount" = "pairCount" - ${quantity}, "updatedAt" = clock_timestamp() WHERE "id"=${shelfStock.id}::uuid AND "pairCount" - "reservedPairs" >= ${quantity}`;
      if (sold === 0) {
        const current = await tx.shelfStock.findUniqueOrThrow({ where: { id: shelfStock.id } });
        const available = current.pairCount - current.reservedPairs;
        // Throwing rolls back the COMPLETED claim above.
        throw new BadRequestException(
          `Stock for this item changed since the order was placed — only ${available} ` +
            `pair${available === 1 ? '' : 's'} available now, this order needs ${quantity}. ` +
            'Reject this order or have the employee resubmit with an adjusted quantity.',
        );
      }

      return tx.inventoryReservation.findUniqueOrThrow({ where: { id: reservationId } });
    });
  }

  // ─── Expire ───────────────────────────────────────────────────────────────

  // Finds active reservations past their expiresAt and settles each one as
  // EXPIRED. Settling is race-safe, so a hold that a request releases or
  // completes at the same moment is left as that request set it.
  @Cron(CronExpression.EVERY_MINUTE)
  async expireReservations() {
    const candidates = await this.prisma.inventoryReservation.findMany({
      where: {
        status: ReservationStatus.ACTIVE,
        expiresAt: { lt: new Date() },
      },
    });

    let expiredCount = 0;
    for (const reservation of candidates) {
      const { changed } = await this.settleActiveHold(
        reservation.id,
        ReservationStatus.EXPIRED,
      );
      if (changed) expiredCount++;
    }

    if (expiredCount > 0) {
      this.logger.info(
        { event: 'reservation.expired', count: expiredCount },
        `Expired ${expiredCount} stale reservation(s)`,
      );
    }

    return expiredCount;
  }

  // ─── Query ────────────────────────────────────────────────────────────────

  async findActiveReservations(params: {
    variantId?: string;
    locationId?: string;
    referenceId?: string;
  }) {
    return this.prisma.inventoryReservation.findMany({
      where: {
        status: ReservationStatus.ACTIVE,
        ...params,
      },
      orderBy: { expiresAt: 'asc' },
    });
  }
}
