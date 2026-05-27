import {
    Injectable,
    NotFoundException
} from '@nestjs/common';
import { LeniencyScope } from '@oasis/prisma-inventory';
import { PrismaService } from '../../../prisma/prisma.service';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SizeEntry {
  variantId: string;
  size: number;
  availablePairs: number; // pairCount - reservedPairs at the selling shelf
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
  mirrorSize: number | null; // null = this size is free (no mirror obligation)
  isFree: boolean;
}

// ─── Service ──────────────────────────────────────────────────────────────────

@Injectable()
export class PairingService {
  constructor(private readonly prisma: PrismaService) {}

  // ─── Mirror computation ───────────────────────────────────────────────────

  // Returns the mirror size for a given size in a run, or null if free.
  //
  // Algorithm: pair ends inward.
  //   Run [36,37,38,39,40,41] → pairs: 36↔41, 37↔40, free: 38, 39
  //   Run [22,23,24,25,26]    → pairs: 22↔26, 23↔25, free: 24
  //
  // "Free" = the exact middle of an odd-length run. Even-length runs have
  // no middle — every size has a mirror (confirmed: 38 and 39 are each
  // individually free in a 36–41 run, meaning they are NOT paired with
  // each other — they are each self-free).
  getMirrorSize(size: number, runMin: number, runMax: number): MirrorInfo {
    const runLength = runMax - runMin + 1;
    const position = size - runMin; // 0-indexed position in the run

    // For even-length runs: every position has a mirror.
    // For odd-length runs: the exact middle position is free.
    const middlePosition = (runLength - 1) / 2; // e.g. run of 6 → 2.5 (no exact middle)

    const isExactMiddle =
      runLength % 2 === 1 && position === Math.floor(middlePosition);

    if (isExactMiddle) {
      return { size, mirrorSize: null, isFree: true };
    }

    // Mirror = the size at the symmetric position from the other end.
    const mirrorPosition = runLength - 1 - position;
    const mirrorSize = runMin + mirrorPosition;

    // A size is "free" if its mirror position is itself (can't happen in
    // even runs, only in the exact middle of odd runs — already handled).
    // For even-length runs with two middle sizes (e.g. 38 and 39 in 36–41):
    // each mirrors the OTHER end, not each other. 38 is at position 2,
    // mirror is position 3 = 39... wait — let's recheck with the confirmed rule.
    //
    // Confirmed by owner: in run 36–41 (positions 0–5):
    //   pos 0 (36) ↔ pos 5 (41)
    //   pos 1 (37) ↔ pos 4 (40)
    //   pos 2 (38) → FREE individually
    //   pos 3 (39) → FREE individually
    //
    // This means in a 6-size even run, the two middle positions (2 and 3)
    // are BOTH free — they do not pair with each other.
    // Middle zone = positions where the mirror would be the other middle.
    // Detect: if mirrorPosition is also a "middle" position.
    const lowerMiddle = Math.floor((runLength - 1) / 2);
    const upperMiddle = Math.ceil((runLength - 1) / 2);
    const isInMiddleZone =
      position >= lowerMiddle && position <= upperMiddle;
    const mirrorIsInMiddleZone =
      mirrorPosition >= lowerMiddle && mirrorPosition <= upperMiddle;

    if (isInMiddleZone && mirrorIsInMiddleZone && position !== mirrorPosition) {
      // Both this size and its geometric mirror are in the middle zone —
      // treat both as free (confirmed behaviour for 38 and 39 in 36–41).
      return { size, mirrorSize: null, isFree: true };
    }

    return { size, mirrorSize, isFree: false };
  }

  // ─── Leniency check ───────────────────────────────────────────────────────

  // Determines whether a size may sell solo under the leniency clause.
  // Leniency applies when pairingLeniencyEnabled = true and the size is on
  // the ABUNDANT side of its mirror pair in the current shelf counts.
  //
  // leniencyScope = PER_MIRROR_PAIR (default): compare this pair only.
  // leniencyScope = WHOLE_RUN: compare totals across the entire run.
  canSellSolo(params: {
    size: number;
    mirrorSize: number;
    shelfCounts: Map<number, number>; // size → available pairs
    leniencyScope: LeniencyScope;
    runMin: number;
    runMax: number;
  }): boolean {
    const { size, mirrorSize, shelfCounts, leniencyScope, runMin, runMax } =
      params;

    if (leniencyScope === LeniencyScope.PER_MIRROR_PAIR) {
      const thisCount = shelfCounts.get(size) ?? 0;
      const mirrorCount = shelfCounts.get(mirrorSize) ?? 0;
      // Abundant side: this size has strictly more pairs than its mirror.
      return thisCount > mirrorCount;
    }

    // WHOLE_RUN: sum all sizes on each "side" of the run centre.
    const runLength = runMax - runMin + 1;
    const centre = (runMin + runMax) / 2;

    let lowerTotal = 0;
    let upperTotal = 0;

    for (let s = runMin; s <= runMax; s++) {
      const count = shelfCounts.get(s) ?? 0;
      if (s < centre) lowerTotal += count;
      else if (s > centre) upperTotal += count;
      // Exact centre (odd-length run middle) is free — not counted either side.
    }

    const sizeIsLowerHalf = size < centre;
    return sizeIsLowerHalf
      ? lowerTotal > upperTotal   // lower half abundant → lower may sell solo
      : upperTotal > lowerTotal;  // upper half abundant → upper may sell solo
  }

  // ─── Validate a wholesale basket ─────────────────────────────────────────

  // Core public method — called by the sale flow before any stock is touched.
  //
  // basket: the sizes and quantities the wholesale customer wants to buy.
  // locationId: the shelf they are buying from (for live stock counts).
  //
  // Returns { valid, errors, warnings }.
  // If valid = false, the sale must be blocked.
  async validateWholesaleBasket(params: {
    productId: string;
    locationId: string;
    basket: BasketItem[];
  }): Promise<PairingValidationResult> {
    const { productId, locationId, basket } = params;
    const errors: string[] = [];
    const warnings: string[] = [];

    // Load product pairing config.
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: { variants: true },
    });

    if (!product) {
      throw new NotFoundException(`Product ${productId} not found`);
    }

    // Pairing rule not applicable to this product — always valid.
    if (!product.pairingRuleApplies) {
      return { valid: true, errors: [], warnings: [] };
    }

    // Product has no size run configured — cannot validate pairing.
    if (product.sizeRunMin === null || product.sizeRunMax === null) {
      warnings.push(
        'Product has no size run configured — pairing rule skipped. ' +
          'Configure sizeRunMin/sizeRunMax via the admin panel.',
      );
      return { valid: true, errors: [], warnings };
    }

    const { sizeRunMin, sizeRunMax } = product;

    // Build a map of variantId → size (number) for basket validation.
    const variantToSize = new Map<string, number>();
    for (const v of product.variants) {
      const parsed = parseInt(v.size, 10);
      if (!isNaN(parsed)) variantToSize.set(v.id, parsed);
    }

    // Build basket as size → quantity.
    const basketBySize = new Map<number, number>();
    for (const item of basket) {
      const size = variantToSize.get(item.variantId);
      if (size === undefined) {
        errors.push(
          `Variant ${item.variantId} does not belong to product ${productId} or has no numeric size`,
        );
        continue;
      }
      basketBySize.set(size, (basketBySize.get(size) ?? 0) + item.quantity);
    }

    if (errors.length > 0) return { valid: false, errors, warnings };

    // Load current shelf stock counts for leniency checks.
    const shelfRows = await this.prisma.shelfStock.findMany({
      where: {
        locationId,
        variant: { productId },
      },
      include: { variant: true },
    });

    // Build a map of size → available pairs on the shelf.
    const shelfCounts = new Map<number, number>();
    for (const row of shelfRows) {
      const size = parseInt(row.variant.size, 10);
      if (!isNaN(size)) {
        shelfCounts.set(size, row.pairCount - row.reservedPairs);
      }
    }

    // Validate each size in the basket against the pairing rule.
    for (const [size, qty] of basketBySize) {
      const { mirrorSize, isFree } = this.getMirrorSize(
        size,
        sizeRunMin,
        sizeRunMax,
      );

      // Free size — no pairing obligation, always valid.
      if (isFree) continue;

      // Size has a mirror — check if the mirror is also in the basket.
      const mirrorQty = mirrorSize !== null
        ? (basketBySize.get(mirrorSize) ?? 0)
        : 0;

      if (mirrorQty >= qty) {
        // Mirror is present in equal or greater quantity — rule satisfied.
        continue;
      }

      // Mirror is absent or insufficient. Check leniency.
      if (product.pairingLeniencyEnabled && mirrorSize !== null) {
        const soloAllowed = this.canSellSolo({
          size,
          mirrorSize,
          shelfCounts,
          leniencyScope: product.leniencyScope,
          runMin: sizeRunMin,
          runMax: sizeRunMax,
        });

        if (soloAllowed) {
          warnings.push(
            `Size ${size} selling solo under leniency — ` +
              `it is on the abundant side of the ${size}↔${mirrorSize} mirror pair.`,
          );
          continue;
        }
      }

      // Rule violated.
      const needed = qty - mirrorQty;
      errors.push(
        mirrorSize !== null
          ? `Size ${size} requires its mirror size ${mirrorSize}. ` +
            `Add ${needed} more pair(s) of size ${mirrorSize} to this order, ` +
            `or remove ${needed} pair(s) of size ${size}.`
          : `Size ${size} has no mirror in the current run — contact support.`,
      );
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  // ─── Size run helpers (used by admin panel) ───────────────────────────────

  // Returns the full pairing map for a product's size run.
  // Useful for the admin panel to display which sizes pair with which.
  getPairingMap(
    runMin: number,
    runMax: number,
  ): MirrorInfo[] {
    const result: MirrorInfo[] = [];
    for (let size = runMin; size <= runMax; size++) {
      result.push(this.getMirrorSize(size, runMin, runMax));
    }
    return result;
  }

  // Returns the pairing map for a product by ID.
  async getProductPairingMap(productId: string): Promise<MirrorInfo[]> {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) throw new NotFoundException(`Product ${productId} not found`);
    if (product.sizeRunMin === null || product.sizeRunMax === null) return [];
    return this.getPairingMap(product.sizeRunMin, product.sizeRunMax);
  }
}
