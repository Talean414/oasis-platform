import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

export interface LowStockAlert {
  type: 'branch' | 'global';
  branchId?: string;
  productId: string;
  productName: string;
  productSku: string;
  availableQuantity: number;
  reservedQuantity: number;
  freeQuantity: number;
  threshold: number;
  deficit: number; // how many units below threshold
}

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  async findBranchInventory(branchId: string, productId: string) {
    return this.prisma.branchInventory.findUnique({
      where: { branchId_productId: { branchId, productId } },
      include: {
        product: true,
        packagedInventory: { include: { packagingUnit: true } },
      },
    });
  }

  async createBranchInventory(branchId: string, productId: string) {
    return this.prisma.branchInventory.create({
      data: { branchId, productId },
      include: {
        product: true,
        packagedInventory: { include: { packagingUnit: true } },
      },
    });
  }

  async updateAvailableQuantity(inventoryId: string, quantity: number) {
    return this.prisma.branchInventory.update({
      where: { id: inventoryId },
      data: { availableQuantity: quantity },
      include: {
        product: true,
        packagedInventory: { include: { packagingUnit: true } },
      },
    });
  }

  // ── Low Stock Threshold ───────────────────────────────────────────────────

  async updateBranchThreshold(
    branchId: string,
    productId: string,
    threshold: number,
  ) {
    const existing = await this.prisma.branchInventory.findUnique({
      where: { branchId_productId: { branchId, productId } },
    });

    if (!existing) {
      throw new NotFoundException(
        `Branch inventory not found for product ${productId} at branch ${branchId}`,
      );
    }

    return this.prisma.branchInventory.update({
      where: { branchId_productId: { branchId, productId } },
      data: { lowStockThreshold: threshold },
      include: { product: true },
    });
  }

  async updateGlobalThreshold(productId: string, threshold: number) {
    const existing = await this.prisma.globalInventory.findUnique({
      where: { productId },
    });

    if (!existing) {
      throw new NotFoundException(`Global inventory not found for product ${productId}`);
    }

    return this.prisma.globalInventory.update({
      where: { productId },
      data: { lowStockThreshold: threshold },
      include: { product: true },
    });
  }

  // ── Low Stock Alerts ──────────────────────────────────────────────────────

  // Returns all branch inventory items where free quantity <= threshold.
  // "free" = availableQuantity - reservedQuantity
  async getBranchLowStockAlerts(branchId: string): Promise<LowStockAlert[]> {
    const items = await this.prisma.branchInventory.findMany({
      where: { branchId },
      include: { product: true },
    });

    return items
      .filter((item) => {
        const free = item.availableQuantity - item.reservedQuantity;
        return free <= item.lowStockThreshold;
      })
      .map((item) => {
        const free = item.availableQuantity - item.reservedQuantity;
        return {
          type: 'branch' as const,
          branchId: item.branchId,
          productId: item.productId,
          productName: item.product.name,
          productSku: item.product.sku,
          availableQuantity: item.availableQuantity,
          reservedQuantity: item.reservedQuantity,
          freeQuantity: free,
          threshold: item.lowStockThreshold,
          deficit: item.lowStockThreshold - free,
        };
      });
  }

  async getGlobalLowStockAlerts(): Promise<LowStockAlert[]> {
    const items = await this.prisma.globalInventory.findMany({
      include: { product: true },
    });

    return items
      .filter((item) => item.totalAvailable <= item.lowStockThreshold)
      .map((item) => ({
        type: 'global' as const,
        productId: item.productId,
        productName: item.product.name,
        productSku: item.product.sku,
        availableQuantity: item.totalAvailable,
        reservedQuantity: item.totalReserved,
        freeQuantity: item.totalAvailable - item.totalReserved,
        threshold: item.lowStockThreshold,
        deficit: item.lowStockThreshold - item.totalAvailable,
      }));
  }

  // ── Packaged Inventory ────────────────────────────────────────────────────

  async updatePackagedInventory(
    branchId: string,
    productId: string,
    packagingUnitId: string,
    quantity: number,
  ) {
    const branchInventory = await this.prisma.branchInventory.findUnique({
      where: { branchId_productId: { branchId, productId } },
    });

    if (!branchInventory) {
      throw new Error('Branch inventory not found');
    }

    const existing = await this.prisma.branchPackagedInventory.findUnique({
      where: {
        branchId_productId_packagingUnitId: { branchId, productId, packagingUnitId },
      },
    });

    if (!existing) {
      return this.prisma.branchPackagedInventory.create({
        data: {
          branchId,
          productId,
          packagingUnitId,
          quantity,
          branchInventoryId: branchInventory.id,
        },
        include: {
          packagingUnit: true,
          branchInventory: { include: { product: true } },
        },
      });
    }

    return this.prisma.branchPackagedInventory.update({
      where: { id: existing.id },
      data: { quantity },
      include: {
        packagingUnit: true,
        branchInventory: { include: { product: true } },
      },
    });
  }

  async getBranchPackagedInventory(branchId: string, productId: string) {
    return this.prisma.branchPackagedInventory.findMany({
      where: { branchId, productId },
      include: {
        packagingUnit: true,
        branchInventory: { include: { product: true } },
      },
    });
  }

  async getAllBranchInventory(branchId: string) {
    return this.prisma.branchInventory.findMany({
      where: { branchId },
      include: {
        product: true,
        packagedInventory: { include: { packagingUnit: true } },
      },
    });
  }
}
