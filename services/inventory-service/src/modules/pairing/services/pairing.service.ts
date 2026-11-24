import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LeniencyScope } from '@oasis/prisma-inventory';
import { PrismaService } from '../../../prisma/prisma.service';
import { InventoryFeatureFlagsService } from '../../../features/features.service';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SizeEntry {
  variantId: string;
  size: number;
  availablePairs: number;
}

export interface BasketItem {
  variantId: string;
  quantity: number;
}

export interface PairingValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface MirrorInfo {
  size: number;
  mirrorSize: number | null;
  isFree: boolean;
}

// ─── Service ──────────────────────────────────────────────────────────────────

@Injectable()
export class PairingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly featureFlags: InventoryFeatureFlagsService,
  ) {}

  // ─── Mirror computation ───────────────────────────────────────────────────

  // Pairs ends inward. Free = middle of odd-length run, or both middle
  // sizes in an even-length run (confirmed: 38 and 39 are each free in 36–41).
  getMirrorSize(size: number, runMin: number, runMax: number): MirrorInfo {
    const runLength = runMax - runMin + 1;
    const position = size - runMin;
    const middlePosition = (runLength - 1) / 2;

    const isExactMiddle =
      runLength % 2 === 1 && position === Math.floor(middlePosition);

    if (isExactMiddle) {
      return { size, mirrorSize: null, isFree: true };
    }

    const mirrorPosition = runLength - 1 - position;
    const lowerMiddle = Math.floor((runLength - 1) / 2);
    const upperMiddle = Math.ceil((runLength - 1) / 2);
    const isInMiddleZone = position >= lowerMiddle && position <= upperMiddle;
    const mirrorIsInMiddleZone =
      mirrorPosition >= lowerMiddle && mirrorPosition <= upperMiddle;

    if (isInMiddleZone && mirrorIsInMiddleZone && position !== mirrorPosition) {
      return { size, mirrorSize: null, isFree: true };
    }

    const mirrorSize = runMin + mirrorPosition;
    return { size, mirrorSize, isFree: false };
  }

  // ─── Leniency check ───────────────────────────────────────────────────────

  canSellSolo(params: {
    size: number;
    mirrorSize: number;
    shelfCounts: Map<number, number>;
    leniencyScope: LeniencyScope;
    runMin: number;
    runMax: number;
  }): boolean {
    const { size, mirrorSize, shelfCounts, leniencyScope, runMin, runMax } =
      params;

    if (leniencyScope === LeniencyScope.PER_MIRROR_PAIR) {
      const thisCount = shelfCounts.get(size) ?? 0;
      const mirrorCount = shelfCounts.get(mirrorSize) ?? 0;
      return thisCount > mirrorCount;
    }

    const centre = (runMin + runMax) / 2;
    let lowerTotal = 0;
    let upperTotal = 0;
    for (let s = runMin; s <= runMax; s++) {
      const count = shelfCounts.get(s) ?? 0;
      if (s < centre) lowerTotal += count;
      else if (s > centre) upperTotal += count;
    }
    const sizeIsLowerHalf = size < centre;
    return sizeIsLowerHalf
      ? lowerTotal > upperTotal
      : upperTotal > lowerTotal;
  }

  // ─── Validate one size group's basket slice ───────────────────────────────

  private async validateGroupSlice(params: {
    groupId: string;
    locationId: string;
    basketBySize: Map<number, number>;
    sizeRunMin: number;
    sizeRunMax: number;
    pairingRuleApplies: boolean;
    pairingLeniencyEnabled: boolean;
    leniencyScope: LeniencyScope;
    groupName: string;
    productId: string;
  }): Promise<{ errors: string[]; warnings: string[] }> {
    const {
      locationId,
      basketBySize,
      sizeRunMin,
      sizeRunMax,
      pairingRuleApplies,
      pairingLeniencyEnabled,
      leniencyScope,
      groupName,
      groupId,
    } = params;

    const errors: string[] = [];
    const warnings: string[] = [];

    if (!pairingRuleApplies) return { errors, warnings };

    // Load shelf stock counts for this size group's variants at this location
    const shelfRows = await this.prisma.shelfStock.findMany({
      where: {
        locationId,
        variant: { sizeGroupId: groupId },
      },
      include: { variant: true },
    });

    const shelfCounts = new Map<number, number>();
    for (const row of shelfRows) {
      const size = parseInt(row.variant.size, 10);
      if (!isNaN(size)) {
        shelfCounts.set(size, row.pairCount - row.reservedPairs);
      }
    }

    for (const [size, qty] of basketBySize) {
      const { mirrorSize, isFree } = this.getMirrorSize(
        size,
        sizeRunMin,
        sizeRunMax,
      );

      if (isFree) continue;

      const mirrorQty = mirrorSize !== null
        ? (basketBySize.get(mirrorSize) ?? 0)
        : 0;

      if (mirrorQty >= qty) continue;

      if (pairingLeniencyEnabled && mirrorSize !== null) {
        const soloAllowed = this.canSellSolo({
          size,
          mirrorSize,
          shelfCounts,
          leniencyScope,
          runMin: sizeRunMin,
          runMax: sizeRunMax,
        });
        if (soloAllowed) {
          warnings.push(
            `[${groupName}] Size ${size} selling solo under leniency — ` +
              `abundant side of ${size}↔${mirrorSize} mirror pair.`,
          );
          continue;
        }
      }

      const needed = qty - mirrorQty;
      errors.push(
        mirrorSize !== null
          ? `[${groupName}] Size ${size} requires mirror size ${mirrorSize}. ` +
            `Add ${needed} more pair(s) of size ${mirrorSize}, ` +
            `or remove ${needed} pair(s) of size ${size}.`
          : `[${groupName}] Size ${size} has no mirror — contact support.`,
      );
    }

    return { errors, warnings };
  }

  // ─── Validate a wholesale basket ─────────────────────────────────────────
  //
  // Basket items are grouped by sizeGroupId.
  // Each group is validated independently — no cross-group pairing.
  // Items with no sizeGroupId (DEFAULT variants) skip pairing validation.
  //
  // Example: TN 190 order with sizes from both 36-41 and 40-45 groups:
  //   Group "36-41": {36:1, 41:1} → valid (paired)
  //   Group "40-45": {40:1, 45:1} → valid (paired)
  //   Size 40 from group "36-41" does NOT pair with size 40 from group "40-45"

  async validateWholesaleBasket(params: {
    productId: string;
    locationId?: string;
    branchId?: string;
    basket: BasketItem[];
  }): Promise<PairingValidationResult> {
    const { productId, basket } = params;
    const errors: string[] = [];
    const warnings: string[] = [];

    const locationId = params.locationId ?? (await this.resolveShelfLocationId(params.branchId));
    if (!locationId) {
      return {
        valid: false,
        errors: ['Could not resolve shelf location for pairing validation'],
        warnings: [],
      };
    }

    // Boutique wholesale bypass (owner decision 2026-11-19): at boutique,
    // wholesale orders take ANY size combination — the pairing rule does not
    // apply at all. Server-enforced here so both the employee app precheck
    // and the order-service revalidation see the same answer. Fail closed:
    // no flag file / read error => pairing enforced as usual.
    //
    // Note: the bypass disables ONLY the pairing rule. Variant-existence and
    // variant-belongs-to-product checks still run below — those are basket
    // sanity invariants, not the pairing rule.
    let branchId = params.branchId;
    if (!branchId) {
      const loc = await this.prisma.stockLocation.findUnique({
        where: { id: locationId },
        select: { branchId: true },
      });
      branchId = loc?.branchId;
    }
    const bypassPairing =
      !!branchId &&
      this.featureFlags.isEnabled(
        'sales.boutique_wholesale_free_pairing',
        branchId,
      );
    if (bypassPairing) {
      warnings.push('Pairing rule bypassed at this branch (boutique wholesale)');
    }

    // Load all variants for the basket items
    const variantIds = basket.map((b) => b.variantId);
    const variants = await this.prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
      include: { sizeGroup: true },
    });

    if (variants.length === 0) {
      return { valid: true, errors: [], warnings: [] };
    }

    // Verify all variants belong to the correct product
    const wrongProduct = variants.filter((v) => v.productId !== productId);
    if (wrongProduct.length > 0) {
      return {
        valid: false,
        errors: [
          `Variants ${wrongProduct.map((v) => v.id).join(', ')} do not belong to product ${productId}`,
        ],
        warnings: [],
      };
    }

    // Build variantId → variant map
    const variantMap = new Map(variants.map((v) => [v.id, v]));

    // Group basket items by sizeGroupId
    // Items with no sizeGroupId (DEFAULT) skip pairing
    const groupedBasket = new Map<
      string,
      { items: Map<number, number>; groupName: string; sizeRunMin: number; sizeRunMax: number; pairingRuleApplies: boolean; pairingLeniencyEnabled: boolean; leniencyScope: LeniencyScope }
    >();

    for (const item of basket) {
      const variant = variantMap.get(item.variantId);
      if (!variant) {
        errors.push(`Variant ${item.variantId} not found`);
        continue;
      }

      // DEFAULT variants (no sizeGroupId) skip pairing validation
      if (!variant.sizeGroupId || !variant.sizeGroup) continue;

      const group = variant.sizeGroup;
      const size = parseInt(variant.size, 10);
      if (isNaN(size)) continue;

      if (!groupedBasket.has(group.id)) {
        groupedBasket.set(group.id, {
          items: new Map(),
          groupName: group.name,
          sizeRunMin: group.sizeRunMin,
          sizeRunMax: group.sizeRunMax,
          // Bypass turns the pairing rule off for every group at this branch
          // (validateGroupSlice early-returns when this is false, and never
          // touches shelfStock). Everything else is unchanged.
          pairingRuleApplies: bypassPairing ? false : group.pairingRuleApplies,
          pairingLeniencyEnabled: group.pairingLeniencyEnabled,
          leniencyScope: group.leniencyScope as LeniencyScope,
        });
      }

      const entry = groupedBasket.get(group.id)!;
      entry.items.set(size, (entry.items.get(size) ?? 0) + item.quantity);
    }

    if (errors.length > 0) return { valid: false, errors, warnings };

    // Validate each group independently
    for (const [groupId, entry] of groupedBasket) {
      const result = await this.validateGroupSlice({
        groupId,
        locationId,
        basketBySize: entry.items,
        sizeRunMin: entry.sizeRunMin,
        sizeRunMax: entry.sizeRunMax,
        pairingRuleApplies: entry.pairingRuleApplies,
        pairingLeniencyEnabled: entry.pairingLeniencyEnabled,
        leniencyScope: entry.leniencyScope,
        groupName: entry.groupName,
        productId,
      });
      errors.push(...result.errors);
      warnings.push(...result.warnings);
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  // Resolves a branchId to its SHELF StockLocation id — mirrors the same
  // lookup used elsewhere in inventory-service (e.g. InventoryService.getLocationId).
  private async resolveShelfLocationId(branchId?: string): Promise<string | null> {
    if (!branchId) return null;
    const location = await this.prisma.stockLocation.findUnique({
      where: { branchId_type: { branchId, type: 'SHELF' } },
    });
    return location?.id ?? null;
  }

  // ─── Pairing map helpers ─────────────────────────────────────────────────

  getPairingMap(runMin: number, runMax: number): MirrorInfo[] {
    const result: MirrorInfo[] = [];
    for (let size = runMin; size <= runMax; size++) {
      result.push(this.getMirrorSize(size, runMin, runMax));
    }
    return result;
  }

  // Returns pairing map per size group for a product.
  async getProductPairingMap(
    productId: string,
  ): Promise<{ groupId: string; groupName: string; map: MirrorInfo[] }[]> {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: { sizeGroups: { orderBy: { sizeRunMin: 'asc' } } },
    });
    if (!product) throw new NotFoundException(`Product ${productId} not found`);

    return product.sizeGroups.map((group) => ({
      groupId: group.id,
      groupName: group.name,
      map: this.getPairingMap(group.sizeRunMin, group.sizeRunMax),
    }));
  }
}
