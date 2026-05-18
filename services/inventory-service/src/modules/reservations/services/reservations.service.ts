import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';

import {
  ReservationStatus,
} from '@oasis/prisma-inventory';

import { PrismaService } from '../../../prisma/prisma.service';
import { InventoryService } from '../../inventory/services/inventory.service';
import { CreateReservationDto } from '../dto/create-reservation.dto';

@Injectable()
export class ReservationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly inventoryService: InventoryService,
  ) {}

  async reserveInventory(
    dto: CreateReservationDto,
  ) {
    const inventory =
      await this.inventoryService.findBranchInventory(
        dto.branchId,
        dto.productId,
      );

    if (!inventory) {
      throw new BadRequestException(
        'Inventory not found',
      );
    }

    const remainingAvailable =
      inventory.availableQuantity -
      inventory.reservedQuantity;

    if (
      remainingAvailable < dto.quantity
    ) {
      throw new BadRequestException(
        'Insufficient available inventory',
      );
    }

    const reservation =
      await this.prisma.inventoryReservation.create({
        data: {
          branchId: dto.branchId,
          productId: dto.productId,
          quantity: dto.quantity,
          referenceId: dto.referenceId,
          createdBy: dto.createdBy,
          expiresAt: new Date(dto.expiresAt),
          status: ReservationStatus.ACTIVE,
        },
      });

    await this.prisma.branchInventory.update({
      where: {
        id: inventory.id,
      },
      data: {
        reservedQuantity: {
          increment: dto.quantity,
        },
      },
    });

    return reservation;
  }

  async releaseReservation(
    reservationId: string,
  ) {
    const reservation =
      await this.prisma.inventoryReservation.findUnique({
        where: {
          id: reservationId,
        },
      });

    if (
      !reservation ||
      reservation.status !==
      ReservationStatus.ACTIVE
    ) {
      throw new BadRequestException(
        'Reservation not active',
      );
    }

    const inventory =
      await this.inventoryService.findBranchInventory(
        reservation.branchId,
        reservation.productId,
      );

    if (inventory) {
      await this.prisma.branchInventory.update({
        where: {
          id: inventory.id,
        },
        data: {
          reservedQuantity: {
            decrement: reservation.quantity,
          },
        },
      });
    }

    return this.prisma.inventoryReservation.update({
      where: {
        id: reservation.id,
      },
      data: {
        status: ReservationStatus.RELEASED,
        releasedAt: new Date(),
      },
    });
  }

  async completeReservation(
    reservationId: string,
  ) {
    const reservation =
      await this.prisma.inventoryReservation.findUnique({
        where: {
          id: reservationId,
        },
      });

    if (
      !reservation ||
      reservation.status !==
      ReservationStatus.ACTIVE
    ) {
      throw new BadRequestException(
        'Reservation not active',
      );
    }

    const inventory =
      await this.inventoryService.findBranchInventory(
        reservation.branchId,
        reservation.productId,
      );

    if (!inventory) {
      throw new BadRequestException(
        'Inventory not found',
      );
    }

    await this.prisma.branchInventory.update({
      where: {
        id: inventory.id,
      },
      data: {
        availableQuantity: {
          decrement: reservation.quantity,
        },
        reservedQuantity: {
          decrement: reservation.quantity,
        },
      },
    });

    return this.prisma.inventoryReservation.update({
      where: {
        id: reservation.id,
      },
      data: {
        status: ReservationStatus.COMPLETED,
        completedAt: new Date(),
      },
    });
  }

  /**
   * Identifies and processes reservations that have exceeded their
   * expiry time. Restores inventory and marks status as EXPIRED.
   */
  async expireReservations() {
    const expiredReservations =
      await this.prisma.inventoryReservation.findMany({
        where: {
          status: ReservationStatus.ACTIVE,
          expiresAt: {
            lt: new Date(),
          },
        },
      });

    for (const reservation of expiredReservations) {
      // First, call releaseReservation to restore the inventory counts
      await this.releaseReservation(
        reservation.id,
      );

      // Then, update the status specifically to EXPIRED
      // (releaseReservation defaults it to RELEASED)
      await this.prisma.inventoryReservation.update({
        where: {
          id: reservation.id,
        },
        data: {
          status: ReservationStatus.EXPIRED,
        },
      });
    }

    return expiredReservations.length;
  }
}
