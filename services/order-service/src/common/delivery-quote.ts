// A fail-closed calculation primitive for future storefront checkout. Values must
// come from trusted product data and admin-configured rate tables, never the
// customer's claimed price or weight. This is not yet wired to an endpoint.
export interface DeliveryRateTier {
  minWeightGrams: number;
  maxWeightGrams: number | null; // inclusive; null means no upper bound
  bulky: boolean;
  feeCents: number;
}

export interface DeliveryRoute {
  channelEnabled: boolean;
  destinationEnabled: boolean;
  tiers: DeliveryRateTier[];
  handlingFeeCents: number;
}

function nonNegativeInteger(value: number): boolean {
  return Number.isSafeInteger(value) && value >= 0;
}

/** Validate an entire rate card before saving or using it. Bounds are inclusive. */
export function validateDeliveryRateTiers(tiers: DeliveryRateTier[]): void {
  for (const tier of tiers) {
    if (!nonNegativeInteger(tier.minWeightGrams) || tier.minWeightGrams === 0 ||
        (tier.maxWeightGrams !== null && (!nonNegativeInteger(tier.maxWeightGrams) || tier.maxWeightGrams < tier.minWeightGrams)) ||
        !nonNegativeInteger(tier.feeCents)) throw new Error('Invalid delivery rate tier');
  }
  for (const bulky of [false, true]) {
    const sorted = tiers.filter((tier) => tier.bulky === bulky).slice().sort((a, b) => a.minWeightGrams - b.minWeightGrams);
    for (let i = 1; i < sorted.length; i++) {
      const previousMax = sorted[i - 1].maxWeightGrams;
      if (previousMax === null || sorted[i].minWeightGrams <= previousMax) {
        throw new Error('Overlapping delivery rate tiers');
      }
    }
  }
}

/** Prices are integer cents; overlapping tiers are rejected rather than guessed. */
export function calculateDeliveryQuote(
  route: DeliveryRoute,
  parcel: { weightGrams: number; bulky: boolean },
): { carrierFeeCents: number; handlingFeeCents: number; totalCents: number } {
  if (!route.channelEnabled || !route.destinationEnabled) throw new Error('Delivery route unavailable');
  if (!nonNegativeInteger(parcel.weightGrams) || parcel.weightGrams === 0) throw new Error('Parcel weight unavailable');
  if (!nonNegativeInteger(route.handlingFeeCents)) throw new Error('Invalid handling fee');
  validateDeliveryRateTiers(route.tiers);
  const matches = route.tiers.filter((tier) => tier.bulky === parcel.bulky &&
    parcel.weightGrams >= tier.minWeightGrams &&
    (tier.maxWeightGrams === null || parcel.weightGrams <= tier.maxWeightGrams));
  if (matches.length !== 1) throw new Error('No unique delivery rate for parcel');
  const totalCents = matches[0].feeCents + route.handlingFeeCents;
  if (!Number.isSafeInteger(totalCents)) throw new Error('Invalid delivery total');
  return { carrierFeeCents: matches[0].feeCents, handlingFeeCents: route.handlingFeeCents, totalCents };
}
