import {
    BadRequestException,
    Injectable,
} from '@nestjs/common';

import {
    InventoryMovementType,
} from '@oasis/prisma-inventory';

import { PrismaService } from '../../../prisma/prisma.service';

import { MovementsService } from '../../movements/services/movements.service';

import { InventoryService } from '../../inventory/services/inventory.service';

import { CreateTransferDto } from '../dto/create-transfer.dto';

@Injectable()
export class TransfersService {
  constructor(
    private readonly prisma: PrismaService,

    private readonly movementsService:
      MovementsService,

    private readonly inventoryService:
      InventoryService,
  ) {}

  async transferInventory(
    dto: CreateTransferDto,
  ) {
    /**
     * SAME BRANCH PROTECTION
     */
    if (
      dto.sourceBranchId &&
      dto.sourceBranchId ===
        dto.destinationBranchId
    ) {
      throw new BadRequestException(
        'Cannot transfer inventory to the same branch',
      );
    }

    /**
     * SOURCE INVENTORY VALIDATION
     * (only if transferring FROM another branch)
     */
    if (dto.sourceBranchId) {
      const sourceInventory =
        await this.inventoryService.findBranchInventory(
          dto.sourceBranchId,
          dto.productId,
        );

      if (!sourceInventory) {
        throw new BadRequestException(
          'Source inventory not found',
        );
      }

      const available =
        sourceInventory.availableQuantity -
        sourceInventory.reservedQuantity;

      if (available < dto.quantity) {
        throw new BadRequestException(
          'Insufficient source inventory',
        );
      }
    }

    /**
     * ATOMIC TRANSFER
     */
    return this.prisma.$transaction(
      async () => {
        /**
         * TRANSFER OUT
         */
        if (dto.sourceBranchId) {
          await this.movementsService.createSystemMovement({
            branchId: dto.sourceBranchId,

            productId: dto.productId,

            type:
              InventoryMovementType.TRANSFER_OUT,

            quantity: dto.quantity,

            performedBy: dto.performedBy,

            reason:
              dto.reason ??
              `Transfer to ${dto.destinationBranchId}`,
          });
        }

        /**
         * TRANSFER IN
         */
        await this.movementsService.createSystemMovement({
          branchId:
            dto.destinationBranchId,

          productId: dto.productId,

          type:
            InventoryMovementType.TRANSFER_IN,

          quantity: dto.quantity,

          performedBy: dto.performedBy,

          reason:
            dto.reason ??
            `Transfer from ${
              dto.sourceBranchId ??
              'GLOBAL_WAREHOUSE'
            }`,
        });

        return {
          success: true,
        };
      },
    );
  }
}
