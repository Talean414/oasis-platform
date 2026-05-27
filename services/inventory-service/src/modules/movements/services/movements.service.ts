import { BadRequestException, Injectable } from '@nestjs/common';
import { InventoryMovementType } from '@oasis/prisma-inventory';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../../prisma/prisma.service';
import { GlobalInventoryService } from '../../global-inventory/services/global-inventory.service';
import { InventoryService } from '../../inventory/services/inventory.service';
import { CreateMovementDto } from '../dto/create-movement.dto';

@Injectable()
export class MovementsService {
  constructor(
    @InjectPinoLogger(MovementsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly inventoryService: InventoryService,
    private readonly globalInventoryService: GlobalInventoryService,
  ) {}

  async createMovement(dto: CreateMovementDto) {
    // Transfer movements must come through TransfersService
    if (
      dto.type === InventoryMovementType.TRANSFER_IN ||
      dto.type === InventoryMovementType.TRANSFER_OUT
    ) {
      throw new BadRequestException(
        'Transfer movements must be created through TransfersService',
      );
    }
    return this.createMovementInternal(dto);
  }

  // Called by TransfersService — bypasses the transfer type guard
  async createSystemMovement(dto: CreateMovementDto) {
    return this.createMovementInternal(dto);
  }

  private async createMovementInternal(dto: CreateMovementDto) {
    // Auto-create branch inventory if it doesn't exist yet
    let inventory = await this.inventoryService.findBranchInventory(
      dto.branchId,
      dto.productId,
    );

    if (!inventory) {
      inventory = await this.inventoryService.createBranchInventory(
        dto.branchId,
        dto.productId,
      );
    }

    if (!inventory) {
      throw new BadRequestException('Failed to initialize branch inventory');
    }

    // Calculate updated branch quantity based on movement type
    let updatedQuantity = inventory.availableQuantity;

    switch (dto.type) {
      case InventoryMovementType.PURCHASE:
      case InventoryMovementType.TRANSFER_IN:
      case InventoryMovementType.RETURN:
        updatedQuantity += dto.quantity;
        break;

      case InventoryMovementType.SALE:
      case InventoryMovementType.DAMAGE:
        updatedQuantity -= dto.quantity;
        break;

      case InventoryMovementType.TRANSFER_OUT:
        // For branch-to-branch transfers, only free stock can leave.
        // Free = availableQuantity - reservedQuantity.
        // We must not transfer reserved stock — it's already spoken for.
        const free = inventory.availableQuantity - inventory.reservedQuantity;
        if (free < dto.quantity) {
          throw new BadRequestException(
            `Insufficient free inventory for transfer. Free: ${free}, requested: ${dto.quantity}`,
          );
        }
        updatedQuantity -= dto.quantity;
        break;

      case InventoryMovementType.ADJUSTMENT:
        updatedQuantity = dto.quantity;
        break;
    }

    if (updatedQuantity < 0) {
      throw new BadRequestException(
        `Insufficient inventory. Current: ${inventory.availableQuantity}, requested: ${dto.quantity}`,
      );
    }

    const movement = await this.prisma.$transaction(async (tx) => {
      const created = await tx.inventoryMovement.create({
        data: {
          branchId: dto.branchId,
          productId: dto.productId,
          type: dto.type,
          quantity: dto.quantity,
          reason: dto.reason,
          performedBy: dto.performedBy,
          referenceId: dto.referenceId,
        },
        include: { product: true },
      });

      await tx.branchInventory.update({
        where: { id: inventory!.id },
        data: { availableQuantity: updatedQuantity },
      });

      // Global inventory delta — only for non-transfer movements.
      // Global stock is managed explicitly in TransfersService for transfers.
      // TRANSFER_IN/OUT between branches: global total doesn't change.
      // TRANSFER_IN from global warehouse: global already decremented in TransfersService.
      const globalInventory = await tx.globalInventory.findUnique({
        where: { productId: dto.productId },
      });

      if (globalInventory) {
        let globalDelta = 0;

        switch (dto.type) {
          case InventoryMovementType.PURCHASE:
          case InventoryMovementType.RETURN:
            globalDelta = dto.quantity;
            break;
          case InventoryMovementType.SALE:
          case InventoryMovementType.DAMAGE:
            globalDelta = -dto.quantity;
            break;
          case InventoryMovementType.ADJUSTMENT:
            globalDelta = updatedQuantity - inventory!.availableQuantity;
            break;
          // TRANSFER_IN / TRANSFER_OUT: global total NOT touched here.
          // Global-to-branch deduction is handled in TransfersService.
          // Branch-to-branch transfers don't change the global total.
        }

        if (globalDelta !== 0) {
          await tx.globalInventory.update({
            where: { id: globalInventory.id },
            data: { totalAvailable: { increment: globalDelta } },
          });
        }
      }

      return created;
    });

    this.logger.info({
      event: 'inventory.movement.created',
      movementId: movement.id,
      type: dto.type,
      branchId: dto.branchId,
      productId: dto.productId,
      quantity: dto.quantity,
    });

    return movement;
  }
}
