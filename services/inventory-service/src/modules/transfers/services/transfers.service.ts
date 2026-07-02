import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MovementType } from '@oasis/prisma-inventory';
import { runSerializable } from '../../../common/serializable-transaction.util';
import { PrismaService } from '../../../prisma/prisma.service';
import { GlobalInventoryService } from '../../global-inventory/services/global-inventory.service';
import { InventoryService } from '../../inventory/services/inventory.service';
import { CreateTransferDto } from '../dto/create-transfer.dto';
import { CreatePackagedTransferDto } from '../dto/create-packaged-transfer.dto';

@Injectable()
export class TransfersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly inventoryService: InventoryService,
    private readonly globalInventoryService: GlobalInventoryService,
  ) {}

  async transferInventory(dto: CreateTransferDto) {
    // Default performedBy to system if not provided by caller.
    dto.performedBy = dto.performedBy ?? 'system';
    // ── Same-branch guard ──────────────────────────────────────────────────
    if (
      dto.sourceBranchId &&
      dto.sourceBranchId === dto.destinationBranchId
    ) {
      throw new BadRequestException(
        'Cannot transfer inventory to the same branch',
      );
    }

    if (dto.sourceBranchId) {
      return this.branchToBranchTransfer(dto);
    } else {
      return this.warehouseToBranchTransfer(dto);
    }
  }

  // ─── Branch → Branch (shelf to shelf) ────────────────────────────────────

  private async branchToBranchTransfer(dto: CreateTransferDto) {
    // Resolve source and destination SHELF locations.
    const [sourceLoc, destLoc] = await Promise.all([
      this.prisma.stockLocation.findUnique({
        where: {
          branchId_type: { branchId: dto.sourceBranchId!, type: 'SHELF' },
        },
      }),
      this.prisma.stockLocation.findUnique({
        where: {
          branchId_type: { branchId: dto.destinationBranchId, type: 'SHELF' },
        },
      }),
    ]);

    if (!sourceLoc) {
      throw new NotFoundException(
        `Shelf location not found for source branch ${dto.sourceBranchId}`,
      );
    }
    if (!destLoc) {
      throw new NotFoundException(
        `Shelf location not found for destination branch ${dto.destinationBranchId}`,
      );
    }

    // Atomic: check source availability, deduct source, upsert + add to
    // destination, and record both movements — all inside one serializable
    // transaction so a concurrent transfer/sale can't oversell the same
    // source stock between the availability check and the write.
    await runSerializable(this.prisma, async (tx) => {
      const sourceStock = await tx.shelfStock.findUnique({
        where: {
          locationId_variantId: {
            locationId: sourceLoc.id,
            variantId: dto.variantId,
          },
        },
      });

      if (!sourceStock) {
        throw new BadRequestException(
          `No shelf stock found for variant ${dto.variantId} at branch ${dto.sourceBranchId}`,
        );
      }

      const free = sourceStock.pairCount - sourceStock.reservedPairs;
      if (free < dto.quantity) {
        throw new BadRequestException(
          `Insufficient free stock. Free: ${free}, requested: ${dto.quantity}`,
        );
      }

      // Deduct from source shelf.
      await tx.shelfStock.update({
        where: { id: sourceStock.id },
        data: { pairCount: { decrement: dto.quantity } },
      });
      await tx.inventoryMovement.create({
        data: {
          variantId: dto.variantId,
          locationId: sourceLoc.id,
          type: MovementType.TRANSFER_OUT,
          quantity: dto.quantity,
          performedBy: dto.performedBy ?? 'system',
          reason: dto.reason ?? `Transfer to ${dto.destinationBranchId}`,
        },
      });

      // Add to destination shelf — create the row if this is the first
      // stock of this variant to ever reach that branch.
      await tx.shelfStock.upsert({
        where: {
          locationId_variantId: {
            locationId: destLoc.id,
            variantId: dto.variantId,
          },
        },
        create: {
          locationId: destLoc.id,
          variantId: dto.variantId,
          pairCount: dto.quantity,
          reservedPairs: 0,
        },
        update: { pairCount: { increment: dto.quantity } },
      });
      await tx.inventoryMovement.create({
        data: {
          variantId: dto.variantId,
          locationId: destLoc.id,
          type: MovementType.TRANSFER_IN,
          quantity: dto.quantity,
          performedBy: dto.performedBy ?? 'system',
          reason: dto.reason ?? `Transfer from ${dto.sourceBranchId}`,
        },
      });
    });

    return { success: true, type: 'branch-to-branch' };
  }

  // ─── Warehouse → Branch back store (packaged units) ─────────────────────
  // Moves sacks/boxes from warehouse PackagedStock to branch BACK_STORE PackagedStock.

  async transferPackagedUnits(dto: CreatePackagedTransferDto) {
    const warehouse = await this.prisma.stockLocation.findUnique({
      where: { branchId_type: { branchId: 'global', type: 'WAREHOUSE' } },
    });
    if (!warehouse) throw new NotFoundException('Warehouse location not found');

    const destLoc = await this.prisma.stockLocation.findUnique({
      where: { branchId_type: { branchId: dto.destinationBranchId, type: 'BACK_STORE' } },
    });
    if (!destLoc) throw new NotFoundException(
      `Back store location not found for branch ${dto.destinationBranchId}. Create it first.`
    );

    // Get anchor variant for this size group (same logic as receiving)
    const sizeGroup = await this.prisma.productSizeGroup.findUnique({
      where: { id: dto.sizeGroupId },
      include: { variants: { take: 1, orderBy: { size: 'asc' } } },
    });
    if (!sizeGroup) throw new NotFoundException(`Size group ${dto.sizeGroupId} not found`);
    const anchorVariantId = sizeGroup.variants[0]?.id;
    if (!anchorVariantId) throw new NotFoundException('Size group has no variants');

    // Atomic: check warehouse availability, deduct warehouse, upsert + add to
    // branch back store, and record both movements — all inside one
    // serializable transaction so a concurrent transfer/crack-open can't
    // oversell the same warehouse packaged stock between check and write.
    await runSerializable(this.prisma, async (tx) => {
      const warehouseStock = await tx.packagedStock.findUnique({
        where: {
          locationId_variantId_unitId: {
            locationId: warehouse.id,
            variantId: anchorVariantId,
            unitId: dto.packagingUnitId,
          },
        },
      });
      if (!warehouseStock || warehouseStock.unitCount < dto.unitCount) {
        throw new BadRequestException(
          `Insufficient warehouse stock. Available: ${warehouseStock?.unitCount ?? 0}, requested: ${dto.unitCount}`
        );
      }

      // Deduct from warehouse
      await tx.packagedStock.update({
        where: { id: warehouseStock.id },
        data: { unitCount: { decrement: dto.unitCount } },
      });

      // Upsert to branch back store
      await tx.packagedStock.upsert({
        where: {
          locationId_variantId_unitId: {
            locationId: destLoc.id,
            variantId: anchorVariantId,
            unitId: dto.packagingUnitId,
          },
        },
        create: {
          locationId: destLoc.id,
          variantId: anchorVariantId,
          unitId: dto.packagingUnitId,
          unitCount: dto.unitCount,
        },
        update: { unitCount: { increment: dto.unitCount } },
      });

      // Record movements
      await tx.inventoryMovement.create({
        data: {
          variantId: anchorVariantId,
          locationId: warehouse.id,
          type: 'WAREHOUSE_TO_BRANCH',
          quantity: dto.unitCount,
          packagingUnitId: dto.packagingUnitId,
          packagingQty: dto.unitCount,
          reason: dto.reason ?? `Transfer to ${dto.destinationBranchId}`,
          performedBy: dto.performedBy ?? 'system',
        },
      });
      await tx.inventoryMovement.create({
        data: {
          variantId: anchorVariantId,
          locationId: destLoc.id,
          type: 'TRANSFER_IN',
          quantity: dto.unitCount,
          packagingUnitId: dto.packagingUnitId,
          packagingQty: dto.unitCount,
          reason: dto.reason ?? 'Transfer from warehouse',
          performedBy: dto.performedBy ?? 'system',
        },
      });
    });

    return { success: true, type: 'warehouse-to-backstore', unitCount: dto.unitCount };
  }

  // ─── Warehouse → Branch (global stock to branch shelf) ───────────────────

  // The warehouse holds pairs at the global SHELF location (transitional —
  // until packaging units are configured for full WAREHOUSE → BACK_STORE →
  // CRACK_OPEN → SHELF flow). This deducts from the warehouse shelf and
  // adds to the destination branch shelf.
  private async warehouseToBranchTransfer(dto: CreateTransferDto) {
    // Resolve warehouse location.
    const warehouseLoc = await this.prisma.stockLocation.findUnique({
      where: { branchId_type: { branchId: 'global', type: 'WAREHOUSE' } },
    });
    if (!warehouseLoc) {
      throw new NotFoundException('Warehouse location not found');
    }

    // Resolve destination SHELF location.
    const destLoc = await this.prisma.stockLocation.findUnique({
      where: {
        branchId_type: { branchId: dto.destinationBranchId, type: 'SHELF' },
      },
    });
    if (!destLoc) {
      throw new NotFoundException(
        `Shelf location not found for destination branch ${dto.destinationBranchId}`,
      );
    }

    // Atomic: check warehouse availability, deduct warehouse, upsert + add to
    // destination branch shelf. The availability check happens inside the
    // same serializable transaction as the write so a concurrent transfer
    // can't oversell the same warehouse stock between check and write.
    await runSerializable(this.prisma, async (tx) => {
      const warehouseStock = await tx.shelfStock.findUnique({
        where: {
          locationId_variantId: {
            locationId: warehouseLoc.id,
            variantId: dto.variantId,
          },
        },
      });

      if (!warehouseStock) {
        throw new BadRequestException(
          `No warehouse stock found for variant ${dto.variantId}`,
        );
      }

      const warehouseFree =
        warehouseStock.pairCount - warehouseStock.reservedPairs;
      if (warehouseFree < dto.quantity) {
        throw new BadRequestException(
          `Insufficient warehouse stock. Available: ${warehouseFree}, requested: ${dto.quantity}`,
        );
      }

      // Deduct from warehouse ShelfStock directly.
      await tx.shelfStock.update({
        where: {
          locationId_variantId: {
            locationId: warehouseLoc.id,
            variantId: dto.variantId,
          },
        },
        data: { pairCount: { decrement: dto.quantity } },
      });

      // Record warehouse movement.
      await tx.inventoryMovement.create({
        data: {
          variantId: dto.variantId,
          locationId: warehouseLoc.id,
          type: MovementType.WAREHOUSE_TO_BRANCH,
          quantity: dto.quantity,
          performedBy: dto.performedBy ?? 'system',
          reason: dto.reason ?? `Warehouse transfer to ${dto.destinationBranchId}`,
        },
      });

      // Upsert destination branch ShelfStock — create if first transfer of this variant.
      await tx.shelfStock.upsert({
        where: {
          locationId_variantId: {
            locationId: destLoc.id,
            variantId: dto.variantId,
          },
        },
        create: {
          locationId: destLoc.id,
          variantId: dto.variantId,
          pairCount: dto.quantity,
          reservedPairs: 0,
        },
        update: {
          pairCount: { increment: dto.quantity },
        },
      });

      // Record branch shelf movement.
      await tx.inventoryMovement.create({
        data: {
          variantId: dto.variantId,
          locationId: destLoc.id,
          type: MovementType.TRANSFER_IN,
          quantity: dto.quantity,
          performedBy: dto.performedBy ?? 'system',
          reason: dto.reason ?? 'Transfer from global warehouse',
        },
      });
    });

    return { success: true, type: 'warehouse-to-branch' };
  }
}
