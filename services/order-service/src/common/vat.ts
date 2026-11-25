// VAT for prices that already include it. Kenyan retail shelf prices are
// VAT-inclusive, so the sale total does not change. VAT is extracted from it:
//   vat = total × rate / (100 + rate)      e.g. 2200.00 at 16% → 303.45
// All arithmetic is in integer cents and rounds half-up, so a receipt always
// adds up to the cent.

/** Standard Kenyan VAT rate, in percent. Stored on each order as a snapshot. */
export const DEFAULT_VAT_RATE_PERCENT = 16;

/** VAT contained in an inclusive total, in cents. */
export function vatFromInclusiveCents(totalCents: number, ratePercent: number): number {
  if (!Number.isInteger(totalCents) || totalCents < 0) {
    throw new Error(`VAT needs a non-negative whole-cent total, got ${totalCents}`);
  }
  if (!(ratePercent >= 0) || ratePercent > 100) {
    throw new Error(`VAT rate must be between 0 and 100, got ${ratePercent}`);
  }
  // Exact integer arithmetic: round(total × rate / (100 + rate)), half-up.
  const numerator = totalCents * ratePercent;
  const denominator = 100 + ratePercent;
  return Math.floor((numerator + Math.floor(denominator / 2)) / denominator);
}
