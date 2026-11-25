import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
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

  // ─── Back store stock ────────────────────────────────────────────────────

  async getBackStorePackagedStock(branchId: string) {
    const locationId = await this.getLocationId(branchId, 'BACK_STORE');

    const rows = await this.prisma.packagedStock.findMany({
      where: { locationId },
      include: {
        variant: {
          include: {
            product: true,
            sizeGroup: { select: { id: true, name: true, sizeRunMin: true, sizeRunMax: true } },
          },
        },
        unit: {
          include: { containsUnit: true },
        },
      },
      orderBy: { variant: { product: { name: 'asc' } } },
    });

    // Group by product → size group
    const byProduct = new Map<string, {
      productId: string;
      productName: string;
      sizeGroups: {
        groupId: string;
        groupName: string;
        sizeRunMin: number;
        sizeRunMax: number;
        units: {
          stockId: string;
          unitId: string;
          unitName: string;
          unitType: string;
          unitCount: number;
          pairsPerUnit: number;
          containsUnit: { name: string } | null;
        }[];
      }[];
    }>();

    for (const row of rows) {
      if (row.unitCount === 0) continue;
      const pid = row.variant.product.id;
      const pname = row.variant.product.name;
      const gid = row.variant.sizeGroup?.id ?? 'unknown';
      const gname = row.variant.sizeGroup?.name ?? 'Unknown';
      const sizeRunMin = row.variant.sizeGroup?.sizeRunMin ?? 0;
      const sizeRunMax = row.variant.sizeGroup?.sizeRunMax ?? 0;

      if (!byProduct.has(pid)) {
        byProduct.set(pid, { productId: pid, productName: pname, sizeGroups: [] });
      }
      const prod = byProduct.get(pid)!;
      let group = prod.sizeGroups.find((g) => g.groupId === gid);
      if (!group) {
        group = { groupId: gid, groupName: gname, sizeRunMin, sizeRunMax, units: [] };
        prod.sizeGroups.push(group);
      }

      // Calculate pairs per unit by walking the chain
      let pairsPerUnit = row.unit.countOfChild;
      if (row.unit.containsUnit) {
        pairsPerUnit = row.unit.countOfChild * row.unit.containsUnit.countOfChild;
      }

      group.units.push({
        stockId: row.id,
        unitId: row.unitId,
        unitName: row.unit.name,
        unitType: row.unit.unitType,
        unitCount: row.unitCount,
        pairsPerUnit,
        containsUnit: row.unit.containsUnit ? { name: row.unit.containsUnit.name } : null,
      });
    }

    return Array.from(byProduct.values());
  }

  // ─── Crack open packaged units → shelf pairs ──────────────────────────────

  async crackOpenUnits(params: {
    branchId: string;
    stockId: string;
    unitsToCrack: number;
    performedBy: string;
    // Optional per-size override. When set, it fully replaces the even
    // split: the caller distributes ALL pairs (must sum to the total
    // unpacked pairs) across the group's variants themselves.
    sizeBreakdown?: { variantId: string; pairs: number }[];
  }) {
    const locationId = await this.getLocationId(params.branchId, 'BACK_STORE');
    const shelfLocationId = await this.getLocationId(params.branchId, 'SHELF');

    const stockRow = await this.prisma.packagedStock.findUnique({
      where: { id: params.stockId },
      include: {
        unit: { include: { containsUnit: true } },
        variant: {
          include: {
            sizeGroup: {
              include: {
                variants: { orderBy: { size: 'asc' } },
              },
            },
          },
        },
      },
    });

    if (!stockRow) throw new Error('Stock row not found');
    if (stockRow.locationId !== locationId) throw new Error('Stock not at this branch');
    if (stockRow.unitCount < params.unitsToCrack) {
      throw new Error(`Only ${stockRow.unitCount} available, requested ${params.unitsToCrack}`);
    }

    const sizeGroup = stockRow.variant.sizeGroup;
    if (!sizeGroup) throw new Error('No size group on variant');

    // Calculate pairs per size
    let pairsPerUnit = stockRow.unit.countOfChild;
    if (stockRow.unit.containsUnit) {
      pairsPerUnit = stockRow.unit.countOfChild * stockRow.unit.containsUnit.countOfChild;
    }
    const totalPairs = pairsPerUnit * params.unitsToCrack;

    // Per-size pair allocation. Default: even split with the remainder
    // spread over the first sizes (original behaviour). With sizeBreakdown,
    // the caller's exact per-size counts are used — validated hard before
    // anything is written.
    const variantsAsc = [...sizeGroup.variants].sort((a, b) => {
      const na = parseInt(a.size, 10), nb = parseInt(b.size, 10);
      if (Number.isNaN(na) || Number.isNaN(nb)) return a.size.localeCompare(b.size);
      return na - nb;
    });
    const pairsByVariant = new Map<string, number>();

    if (params.sizeBreakdown) {
      if (!Array.isArray(params.sizeBreakdown) || params.sizeBreakdown.length === 0) {
        throw new BadRequestException('sizeBreakdown must be a non-empty array when provided.');
      }
      const groupVariantIds = new Set(variantsAsc.map((v) => v.id));
      const seen = new Set<string>();
      let sum = 0;
      for (const entry of params.sizeBreakdown) {
        if (!entry || typeof entry.variantId !== 'string') {
          throw new BadRequestException('Each sizeBreakdown entry needs a variantId.');
        }
        if (!Number.isInteger(entry.pairs) || entry.pairs < 0) {
          throw new BadRequestException(`pairs must be an integer ≥ 0 (got ${entry.pairs} for variant ${entry.variantId}).`);
        }
        if (!groupVariantIds.has(entry.variantId)) {
          throw new BadRequestException(
            `Variant ${entry.variantId} is not part of size group "${sizeGroup.name}".`,
          );
        }
        if (seen.has(entry.variantId)) {
          throw new BadRequestException(`Duplicate variantId ${entry.variantId} in sizeBreakdown.`);
        }
        seen.add(entry.variantId);
        sum += entry.pairs;
        pairsByVariant.set(entry.variantId, entry.pairs);
      }
      if (sum !== totalPairs) {
        throw new BadRequestException(
          `Size breakdown sums to ${sum} pairs, but ${params.unitsToCrack} × ${pairsPerUnit} pairs/unit = ${totalPairs} pairs. Fix the counts — nothing was written.`,
        );
      }
    } else {
      const sizeCount = variantsAsc.length;
      const pairsPerSize = Math.floor(totalPairs / sizeCount);
      const remainder = totalPairs % sizeCount;
      variantsAsc.forEach((v, i) => {
        pairsByVariant.set(v.id, pairsPerSize + (i < remainder ? 1 : 0));
      });
    }

    await this.prisma.$transaction(async (tx) => {
      // Deduct from back store
      await tx.packagedStock.update({
        where: { id: params.stockId },
        data: { unitCount: { decrement: params.unitsToCrack } },
      });

      // Add pairs to shelf per size
      for (const variant of variantsAsc) {
        const pairs = pairsByVariant.get(variant.id) ?? 0;
        if (pairs === 0) continue;

        await tx.shelfStock.upsert({
          where: {
            locationId_variantId: {
              locationId: shelfLocationId,
              variantId: variant.id,
            },
          },
          create: {
            locationId: shelfLocationId,
            variantId: variant.id,
            pairCount: pairs,
            reservedPairs: 0,
          },
          update: { pairCount: { increment: pairs } },
        });

        await tx.inventoryMovement.create({
          data: {
            variantId: variant.id,
            locationId: shelfLocationId,
            type: 'CRACK_OPEN',
            quantity: pairs,
            packagingUnitId: stockRow.unitId,
            packagingQty: params.unitsToCrack,
            reason: `Cracked open ${params.unitsToCrack} ${stockRow.unit.name}`,
            performedBy: params.performedBy,
          },
        });
      }
    });

    return {
      success: true,
      unitsCracked: params.unitsToCrack,
      pairsAdded: totalPairs,
      // Echo what was actually applied so the UI can show it.
      sizeBreakdown: variantsAsc.map((v) => ({ variantId: v.id, size: v.size, pairs: pairsByVariant.get(v.id) ?? 0 })),
    };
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
