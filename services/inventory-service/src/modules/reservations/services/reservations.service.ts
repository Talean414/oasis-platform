import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ReservationStatus } from '@oasis/prisma-inventory';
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

  // ─── Release ──────────────────────────────────────────────────────────────

  async releaseReservation(reservationId: string) {
    const reservation = await this.prisma.inventoryReservation.findUnique({
      where: { id: reservationId },
    });

    if (!reservation) {
      throw new NotFoundException(`Reservation ${reservationId} not found`);
    }

    // Already released/expired/completed — nothing left to do. Rejecting or
    // holding an order whose reservation the cron already expired (a long
    // review-queue wait) is the normal case, not an error: the stock was
    // already put back, so this call is just confirming that already-true
    // state rather than something going wrong.
    if (reservation.status !== ReservationStatus.ACTIVE) {
      return reservation;
    }

    const shelfStock = await this.prisma.shelfStock.findUnique({
      where: {
        locationId_variantId: {
          locationId: reservation.locationId,
          variantId: reservation.variantId,
        },
      },
    });

    await this.prisma.$transaction([
      ...(shelfStock
        ? [
            this.prisma.shelfStock.update({
              where: { id: shelfStock.id },
              data: { reservedPairs: { decrement: reservation.quantity } },
            }),
          ]
        : []),
      this.prisma.inventoryReservation.update({
        where: { id: reservation.id },
        data: { status: ReservationStatus.RELEASED, releasedAt: new Date() },
      }),
    ]);

    return this.prisma.inventoryReservation.findUnique({
      where: { id: reservationId },
    });
  }

  // ─── Complete ─────────────────────────────────────────────────────────────

  // Called when a sale is confirmed — decrements both pairCount and
  // reservedPairs (the reservation is fulfilled, not just released).
  async completeReservation(reservationId: string) {
    const reservation = await this.prisma.inventoryReservation.findUnique({
      where: { id: reservationId },
    });

    if (!reservation) {
      throw new NotFoundException(`Reservation ${reservationId} not found`);
    }

    if (reservation.status === ReservationStatus.COMPLETED) {
      return reservation; // already completed — idempotent no-op
    }

    const shelfStock = await this.prisma.shelfStock.findUnique({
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

    if (reservation.status !== ReservationStatus.ACTIVE) {
      // The hold lapsed (cron-expired or released) before this order got
      // approved — a long review-queue wait, not a bug. The order is still
      // legitimately being approved right now, so re-validate against
      // CURRENT shelf stock instead of trusting the stale reservation:
      // other sales may have consumed that stock while this order waited.
      const available = shelfStock.pairCount - shelfStock.reservedPairs;
      if (available < reservation.quantity) {
        throw new BadRequestException(
          `Stock for this item changed since the order was placed — only ${available} ` +
            `pair${available === 1 ? '' : 's'} available now, this order needs ${reservation.quantity}. ` +
            'Reject this order or have the employee resubmit with an adjusted quantity.',
        );
      }
      await this.prisma.$transaction([
        this.prisma.shelfStock.update({
          where: { id: shelfStock.id },
          data: { pairCount: { decrement: reservation.quantity } },
        }),
        this.prisma.inventoryReservation.update({
          where: { id: reservation.id },
          data: { status: ReservationStatus.COMPLETED, completedAt: new Date() },
        }),
      ]);
      return this.prisma.inventoryReservation.findUnique({ where: { id: reservationId } });
    }

    await this.prisma.$transaction([
      // Decrement both pairCount and reservedPairs — stock has left the shelf.
      this.prisma.shelfStock.update({
        where: { id: shelfStock.id },
        data: {
          pairCount: { decrement: reservation.quantity },
          reservedPairs: { decrement: reservation.quantity },
        },
      }),
      this.prisma.inventoryReservation.update({
        where: { id: reservation.id },
        data: { status: ReservationStatus.COMPLETED, completedAt: new Date() },
      }),
    ]);

    return this.prisma.inventoryReservation.findUnique({
      where: { id: reservationId },
    });
  }

  // ─── Expire ───────────────────────────────────────────────────────────────

  // Finds all active reservations past their expiresAt and releases them.
  @Cron(CronExpression.EVERY_MINUTE)
  async expireReservations() {
    const expired = await this.prisma.inventoryReservation.findMany({
      where: {
        status: ReservationStatus.ACTIVE,
        expiresAt: { lt: new Date() },
      },
    });

    for (const reservation of expired) {
      // Release restores the reservedPairs count.
      await this.releaseReservation(reservation.id);

      // Then mark specifically as EXPIRED (releaseReservation sets RELEASED).
      await this.prisma.inventoryReservation.update({
        where: { id: reservation.id },
        data: { status: ReservationStatus.EXPIRED },
      });
    }

    if (expired.length > 0) {
      this.logger.info(
        { event: 'reservation.expired', count: expired.length },
        `Expired ${expired.length} stale reservation(s)`,
      );
    }

    return expired.length;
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
