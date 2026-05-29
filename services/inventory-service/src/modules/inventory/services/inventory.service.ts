import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

export interface LowStockAlert {
  type: 'branch' | 'global';
  branchId: string;
  locationId: string;
  variantId: string;
  productId: string;
  productName: string;
  variantSku: string;
  size: string;
  pairCount: number;
  reservedPairs: number;
  availablePairs: number;
  threshold: number;
  deficit: number;
}

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  // ─── Internal helpers ─────────────────────────────────────────────────────

  // Resolves a branchId + locationType to a StockLocation id.
  private async getLocationId(
    branchId: string,
    type: 'WAREHOUSE' | 'BACK_STORE' | 'SHELF',
  ) {
    const location = await this.prisma.stockLocation.findUnique({
      where: { branchId_type: { branchId, type } },
    });
    if (!location) {
      throw new NotFoundException(
        `Stock location not found: branch=${branchId} type=${type}`,
      );
    }
    return location.id;
  }

  // ─── Shelf stock ──────────────────────────────────────────────────────────

  // Find a single ShelfStock row for a variant at a branch shelf.
  async findShelfStock(branchId: string, variantId: string) {
    const locationId = await this.getLocationId(branchId, 'SHELF');
    return this.prisma.shelfStock.findUnique({
      where: { locationId_variantId: { locationId, variantId } },
      include: {
        variant: { include: { product: true } },
        location: true,
      },
    });
  }

  // Get or create a ShelfStock row — used internally when recording movements.
  async getOrCreateShelfStock(branchId: string, variantId: string) {
    const locationId = await this.getLocationId(branchId, 'SHELF');

    const existing = await this.prisma.shelfStock.findUnique({
      where: { locationId_variantId: { locationId, variantId } },
    });
    if (existing) return existing;

    return this.prisma.shelfStock.create({
      data: { locationId, variantId, pairCount: 0, reservedPairs: 0 },
    });
  }

  // Update the pair count on a shelf stock row directly.
  // Used by MovementsService inside a transaction.
  async updateShelfPairCount(shelfStockId: string, pairCount: number) {
    return this.prisma.shelfStock.update({
      where: { id: shelfStockId },
      data: { pairCount },
      include: {
        variant: { include: { product: true } },
        location: true,
      },
    });
  }

  // Return all ShelfStock rows for a branch, grouped logically.
  async getAllShelfStock(branchId: string) {
    const locationId = await this.getLocationId(branchId, 'SHELF');
    return this.prisma.shelfStock.findMany({
      where: { locationId },
      include: {
        variant: {
          include: {
            product: true,
            sizeGroup: { select: { id: true, name: true } },
          },
        },
        colorCounts: true,
      },
      orderBy: { variant: { product: { name: 'asc' } } },
    });
  }

  // ─── Low stock thresholds ─────────────────────────────────────────────────

  async updateShelfThreshold(
    branchId: string,
    variantId: string,
    threshold: number,
  ) {
    const locationId = await this.getLocationId(branchId, 'SHELF');

    const existing = await this.prisma.shelfStock.findUnique({
      where: { locationId_variantId: { locationId, variantId } },
    });
    if (!existing) {
      throw new NotFoundException(
        `Shelf stock not found for variant ${variantId} at branch ${branchId}`,
      );
    }

    return this.prisma.shelfStock.update({
      where: { id: existing.id },
      data: { lowStockThreshold: threshold },
      include: { variant: { include: { product: true } } },
    });
  }

  // Warehouse threshold update — keyed to variant at the global location.
  async updateWarehouseThreshold(variantId: string, threshold: number) {
    const locationId = await this.getLocationId('global', 'WAREHOUSE');

    const existing = await this.prisma.shelfStock.findUnique({
      where: { locationId_variantId: { locationId, variantId } },
    });
    if (!existing) {
      throw new NotFoundException(
        `Warehouse stock not found for variant ${variantId}`,
      );
    }

    return this.prisma.shelfStock.update({
      where: { id: existing.id },
      data: { lowStockThreshold: threshold },
      include: { variant: { include: { product: true } } },
    });
  }

  // ─── Low stock alerts ─────────────────────────────────────────────────────

  // Branch shelf alerts — free pairs (pairCount - reservedPairs) <= threshold.
  async getBranchLowStockAlerts(branchId: string): Promise<LowStockAlert[]> {
    const locationId = await this.getLocationId(branchId, 'SHELF');

    const items = await this.prisma.shelfStock.findMany({
      where: { locationId },
      include: { variant: { include: { product: true } } },
    });

    return items
      .filter((item) => {
        const available = item.pairCount - item.reservedPairs;
        return available <= item.lowStockThreshold;
      })
      .map((item) => {
        const availablePairs = item.pairCount - item.reservedPairs;
        return {
          type: 'branch' as const,
          branchId,
          locationId: item.locationId,
          variantId: item.variantId,
          productId: item.variant.productId,
          productName: item.variant.product.name,
          variantSku: item.variant.sku,
          size: item.variant.size,
          pairCount: item.pairCount,
          reservedPairs: item.reservedPairs,
          availablePairs,
          threshold: item.lowStockThreshold,
          deficit: item.lowStockThreshold - availablePairs,
        };
      });
  }

  // Warehouse (global) low stock alerts.
  async getGlobalLowStockAlerts(): Promise<LowStockAlert[]> {
    const locationId = await this.getLocationId('global', 'WAREHOUSE');

    const items = await this.prisma.shelfStock.findMany({
      where: { locationId },
      include: { variant: { include: { product: true } } },
    });

    return items
      .filter((item) => {
        const available = item.pairCount - item.reservedPairs;
        return available <= item.lowStockThreshold;
      })
      .map((item) => {
        const availablePairs = item.pairCount - item.reservedPairs;
        return {
          type: 'global' as const,
          branchId: 'global',
          locationId: item.locationId,
          variantId: item.variantId,
          productId: item.variant.productId,
          productName: item.variant.product.name,
          variantSku: item.variant.sku,
          size: item.variant.size,
          pairCount: item.pairCount,
          reservedPairs: item.reservedPairs,
          availablePairs,
          threshold: item.lowStockThreshold,
          deficit: item.lowStockThreshold - availablePairs,
        };
      });
  }

  // ─── Packaged stock (back store / warehouse whole units) ──────────────────

  // Get or create a PackagedStock row for a variant at a location.
  async getOrCreatePackagedStock(
    locationId: string,
    variantId: string,
    unitId: string,
  ) {
    const existing = await this.prisma.packagedStock.findUnique({
      where: {
        locationId_variantId_unitId: { locationId, variantId, unitId },
      },
    });
    if (existing) return existing;

    return this.prisma.packagedStock.create({
      data: { locationId, variantId, unitId, unitCount: 0 },
    });
  }

  async updatePackagedStock(
    branchId: string,
    variantId: string,
    packagingUnitId: string,
    unitCount: number,
    locationType: 'WAREHOUSE' | 'BACK_STORE' = 'BACK_STORE',
  ) {
    const locationId = await this.getLocationId(branchId, locationType);

    const existing = await this.prisma.packagedStock.findUnique({
      where: {
        locationId_variantId_unitId: {
          locationId,
          variantId,
          unitId: packagingUnitId,
        },
      },
    });

    if (!existing) {
      return this.prisma.packagedStock.create({
        data: {
          locationId,
          variantId,
          unitId: packagingUnitId,
          unitCount,
        },
        include: {
          variant: { include: { product: true } },
          unit: true,
        },
      });
    }

    return this.prisma.packagedStock.update({
      where: { id: existing.id },
      data: { unitCount },
      include: {
        variant: { include: { product: true } },
        unit: true,
      },
    });
  }

  async getBackStoreStock(branchId: string) {
    const locationId = await this.getLocationId(branchId, 'BACK_STORE');

    return this.prisma.packagedStock.findMany({
      where: { locationId },
      include: {
        variant: { include: { product: true } },
        unit: true,
      },
      orderBy: { variant: { product: { name: 'asc' } } },
    });
  }

  // ─── Cross-branch availability (for storefront) ───────────────────────────

  // Returns total available pairs for a variant across all SHELF locations.
  // Used by the storefront to show honest cross-branch stock counts.
  // Nearest-first ordering: boutique → oyugis → kisii.
  async getCrossBranchAvailability(variantId: string) {
    const BRANCH_PRIORITY = ['boutique', 'oyugis', 'kisii'];

    const rows = await this.prisma.shelfStock.findMany({
      where: {
        variantId,
        location: { type: 'SHELF' },
      },
      include: { location: true },
    });

    const byBranch = rows.map((row) => ({
      branchId: row.location.branchId,
      locationId: row.locationId,
      availablePairs: row.pairCount - row.reservedPairs,
      priority: BRANCH_PRIORITY.indexOf(row.location.branchId),
    }));

    byBranch.sort((a, b) => a.priority - b.priority);

    const totalAvailable = byBranch.reduce(
      (sum, b) => sum + Math.max(0, b.availablePairs),
      0,
    );

    return { totalAvailable, byBranch };
  }
}
