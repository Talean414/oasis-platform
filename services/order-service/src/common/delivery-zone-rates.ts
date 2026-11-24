export type ZoneRate = { minWeightGrams: number; maxWeightGrams: number | null; includedWeightGrams: number; baseFeeCents: number; extraKgFeeCents: number; packagingFeeCents: number };
const validInt = (n: number) => Number.isSafeInteger(n) && n >= 0 && n <= 2147483647;

/** No implicit fallback beyond a bracket: a card must explicitly cover it. */
export function validateZoneRates(rates: ZoneRate[]) {
  if (!Array.isArray(rates) || rates.length > 100) throw new Error('Invalid zone rate card');
  const sorted = [...rates].sort((a, b) => a.minWeightGrams - b.minWeightGrams);
  for (let i = 0; i < sorted.length; i++) {
    const r = sorted[i];
    if (!r || !validInt(r.minWeightGrams) || r.minWeightGrams < 1 || (r.maxWeightGrams !== null && (!validInt(r.maxWeightGrams) || r.maxWeightGrams < r.minWeightGrams)) || !validInt(r.includedWeightGrams) || (r.maxWeightGrams !== null && r.includedWeightGrams > r.maxWeightGrams) || !validInt(r.baseFeeCents) || !validInt(r.extraKgFeeCents) || !validInt(r.packagingFeeCents)) throw new Error('Invalid zone rate');
    if (i && (sorted[i - 1].maxWeightGrams === null || sorted[i - 1].maxWeightGrams! >= r.minWeightGrams)) throw new Error('Overlapping zone rates');
  }
}
export function calculateZoneRate(rates: ZoneRate[], billableWeightGrams: number) {
  validateZoneRates(rates);
  if (!validInt(billableWeightGrams) || billableWeightGrams < 1 || billableWeightGrams % 500 !== 0) throw new Error('Invalid billable weight');
  const matches = rates.filter((r) => billableWeightGrams >= r.minWeightGrams && (r.maxWeightGrams === null || billableWeightGrams <= r.maxWeightGrams));
  if (matches.length !== 1) throw new Error('No unique zone rate for parcel');
  const rule = matches[0];
  const extraKg = Math.ceil(Math.max(0, billableWeightGrams - rule.includedWeightGrams) / 1000);
  const carrierFeeCents = rule.baseFeeCents + extraKg * rule.extraKgFeeCents;
  const totalCents = carrierFeeCents + rule.packagingFeeCents;
  if (!Number.isSafeInteger(totalCents) || totalCents > 2147483647) throw new Error('Delivery fee exceeds supported range');
  return { billableWeightGrams, carrierFeeCents, packagingFeeCents: rule.packagingFeeCents, totalCents };
}
