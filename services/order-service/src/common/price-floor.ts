// Retail price override floor (owner decision D1, 2026-11-20).
// An employee may negotiate the charged retail price down to 50% of the
// listed price without approval. Anything below the floor must come through
// the admin-approved discount flow (above-threshold discounts wait for a
// manager) — never through the plain override path.
export const RETAIL_OVERRIDE_FLOOR_FRACTION = 0.5;

/** Smallest legal charged price for a listed retail price (ceil to KES). */
export function retailFloorPrice(listed: number): number {
  return Math.ceil(listed * RETAIL_OVERRIDE_FLOOR_FRACTION);
}
