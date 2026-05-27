import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';
import { InventoryMovementType } from '@oasis/prisma-inventory';
import { PrismaService } from '../../../prisma/prisma.service';
import { GlobalInventoryService } from '../../global-inventory/services/global-inventory.service';
import { InventoryService } from '../../inventory/services/inventory.service';
import { MovementsService } from '../../movements/services/movements.service';
import { CreateTransferDto } from '../dto/create-transfer.dto';

@Injectable()
export class TransfersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly movementsService: MovementsService,
    private readonly inventoryService: InventoryService,
    private readonly globalInventoryService: GlobalInventoryService,
  ) {}

  async transferInventory(dto: CreateTransferDto) {
    // ── Same-branch guard ────────────────────────────────────────────────────
    if (
      dto.sourceBranchId &&
      dto.sourceBranchId === dto.destinationBranchId
    ) {
      throw new BadRequestException(
        'Cannot transfer inventory to the same branch',
      );
    }

    // ── Validate source availability before touching anything ────────────────

    if (dto.sourceBranchId) {
      // Branch-to-branch: check free quantity (available minus reserved)
      const sourceInventory = await this.inventoryService.findBranchInventory(
        dto.sourceBranchId,
        dto.productId,
      );

      if (!sourceInventory) {
        throw new BadRequestException('Source branch inventory not found');
      }

      const free =
        sourceInventory.availableQuantity - sourceInventory.reservedQuantity;

      if (free < dto.quantity) {
        throw new BadRequestException(
          `Insufficient source inventory. Free: ${free}, requested: ${dto.quantity}`,
        );
      }
    } else {
      // Global-to-branch: check global free quantity
      const globalInventory = await this.globalInventoryService.findByProductId(
        dto.productId,
      );

      if (!globalInventory) {
        throw new BadRequestException('Global inventory not found for this product');
      }

      const globalFree =
        globalInventory.totalAvailable - globalInventory.totalReserved;

      if (globalFree < dto.quantity) {
        throw new BadRequestException(
          `Insufficient global stock. Free: ${globalFree}, requested: ${dto.quantity}`,
        );
      }
    }

    // ── Atomic transfer ───────────────────────────────────────────────────────

    return this.prisma.$transaction(async (tx) => {
      if (dto.sourceBranchId) {
        // ── Branch → Branch ──────────────────────────────────────────────────
        // Deduct from source branch
        await this.movementsService.createSystemMovement({
          branchId: dto.sourceBranchId,
          productId: dto.productId,
          type: InventoryMovementType.TRANSFER_OUT,
          quantity: dto.quantity,
          performedBy: dto.performedBy,
          reason: dto.reason ?? `Transfer to ${dto.destinationBranchId}`,
        });

        // Add to destination branch
        await this.movementsService.createSystemMovement({
          branchId: dto.destinationBranchId,
          productId: dto.productId,
          type: InventoryMovementType.TRANSFER_IN,
          quantity: dto.quantity,
          performedBy: dto.performedBy,
          reason: dto.reason ?? `Transfer from ${dto.sourceBranchId}`,
        });

        // Branch-to-branch: global total stays the same — stock just moves
      } else {
        // ── Global Warehouse → Branch ────────────────────────────────────────
        // Deduct from global warehouse
        await tx.globalInventory.update({
          where: { productId: dto.productId },
          data: { totalAvailable: { decrement: dto.quantity } },
        });

        // Add to destination branch (creates branch inventory if needed)
        await this.movementsService.createSystemMovement({
          branchId: dto.destinationBranchId,
          productId: dto.productId,
          type: InventoryMovementType.TRANSFER_IN,
          quantity: dto.quantity,
          performedBy: dto.performedBy,
          reason: dto.reason ?? 'Transfer from global warehouse',
        });
      }

      return { success: true };
    });
  }
}
