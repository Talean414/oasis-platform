// Discount arithmetic, in integer cents and basis points (1% = 100 bp), so it
// is exact. A sale's discounts are recomputed from its stored requests, in a
// fixed order: line discounts first (in request order), then the whole-sale
// discount on what is left. The order's total is always subtotal − discounts.

export type DiscountScopeT = 'LINE' | 'ORDER';
export type DiscountKindT = 'PERCENT' | 'AMOUNT';

export interface DiscountRequestLike {
  id: string;
  scope: DiscountScopeT;
  orderItemId: string | null;
  kind: DiscountKindT;
  value: string; // percent (e.g. "10") or KES (e.g. "150.00")
  createdAt: Date;
}

export interface LineBasis {
  id: string;
  lineCents: number;
}

/** A percent as basis points. "12.5" → 1250. Refuses anything that isn't a plain number. */
export function percentToBasisPoints(value: string): number {
  if (!/^\d{1,3}(\.\d{1,2})?$/.test(value.trim())) {
    throw new Error(`Discount percent must be a number with up to 2 decimals, got "${value}"`);
  }
  const bp = Math.round(Number(value) * 100);
  if (bp <= 0 || bp > 10000) {
    throw new Error('Discount percent must be more than 0 and at most 100');
  }
  return bp;
}

/** A KES amount in cents. "150" → 15000. */
export function amountToCents(value: string): number {
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(value.trim())) {
    throw new Error(`Discount amount must be a KES amount with up to 2 decimals, got "${value}"`);
  }
  const cents = Math.round(Number(value) * 100);
  if (cents <= 0) throw new Error('Discount amount must be more than 0');
  return cents;
}

/** The discount in cents against a basis, rounded half-up. Never more than the basis. */
export function discountCents(kind: DiscountKindT, value: string, basisCents: number): number {
  if (kind === 'PERCENT') {
    const bp = percentToBasisPoints(value);
    return Math.floor((basisCents * bp + 5000) / 10000);
  }
  const cents = amountToCents(value);
  if (cents > basisCents) {
    throw new Error('A discount cannot be larger than the price it applies to');
  }
  return cents;
}

/** Hard ceiling: no discount may take more than this share of what it applies to. */
export const MAX_DISCOUNT_PERCENT = 70;

/** True when the discount is at most MAX_DISCOUNT_PERCENT of its basis. */
export function withinCeiling(discountCents: number, basisCents: number): boolean {
  return discountCents * 100 <= MAX_DISCOUNT_PERCENT * basisCents;
}

export interface Threshold {
  maxPercentBp: number;
  maxAmountCents: number;
}

/**
 * A discount is inside the threshold when it is no more than maxPercent of its
 * basis AND no more than maxAmount KES. With no threshold set, the caller passes
 * zeros, so every discount needs approval.
 */
export function withinThreshold(discount: number, basisCents: number, t: Threshold): boolean {
  if (discount <= 0) return true;
  if (discount > t.maxAmountCents) return false;
  if (basisCents <= 0) return false;
  return discount * 10000 <= t.maxPercentBp * basisCents;
}

export interface Computed {
  /** Discount per discount-request id, in cents. */
  amounts: Map<string, number>;
  /** Discount per line item id, in cents. */
  lineDiscounts: Map<string, number>;
  orderDiscountCents: number;
  totalDiscountCents: number;
}

/**
 * Recomputes every APPROVED discount against the current lines. Throws if any
 * discount would exceed what it applies to, so an inconsistent set can't be saved.
 * `requests` must be the APPROVED ones only.
 */
export function computeDiscounts(lines: LineBasis[], requests: DiscountRequestLike[]): Computed {
  const amounts = new Map<string, number>();
  const lineDiscounts = new Map<string, number>();
  const remaining = new Map(lines.map((l) => [l.id, l.lineCents]));
  let orderDiscountCents = 0;

  const ordered = [...requests].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  for (const r of ordered.filter((r) => r.scope === 'LINE')) {
    if (!r.orderItemId || !remaining.has(r.orderItemId)) {
      throw new Error(`Line discount ${r.id} points at an item that is not on this sale`);
    }
    const basis = remaining.get(r.orderItemId)!;
    const cents = discountCents(r.kind, r.value, basis);
    amounts.set(r.id, cents);
    remaining.set(r.orderItemId, basis - cents);
    lineDiscounts.set(r.orderItemId, (lineDiscounts.get(r.orderItemId) ?? 0) + cents);
  }

  const afterLines = [...remaining.values()].reduce((a, b) => a + b, 0);
  for (const r of ordered.filter((r) => r.scope === 'ORDER')) {
    const cents = discountCents(r.kind, r.value, afterLines - orderDiscountCents);
    amounts.set(r.id, cents);
    orderDiscountCents += cents;
  }

  return {
    amounts,
    lineDiscounts,
    orderDiscountCents,
    totalDiscountCents: [...lineDiscounts.values()].reduce((a, b) => a + b, 0) + orderDiscountCents,
  };
}
