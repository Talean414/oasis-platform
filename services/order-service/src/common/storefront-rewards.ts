// Rewards arithmetic foundation, not connected to checkout or wallets yet.
// Values are integer cents; cap is basis points (3000 = 30%).
function integer(value: number): boolean { return Number.isSafeInteger(value) && value >= 0; }

export function calculateRewards(input: {
  productSubtotalCents: number;
  shippingCents: number;
  availablePoints: number;
  requestedPoints: number;
  redemptionCapBasisPoints: number;
}): { earnedPoints: number; redeemedPoints: number; discountCents: number; totalCents: number } {
  const { productSubtotalCents, shippingCents, availablePoints, requestedPoints, redemptionCapBasisPoints } = input;
  if (![productSubtotalCents, shippingCents, availablePoints, requestedPoints, redemptionCapBasisPoints].every(integer) || redemptionCapBasisPoints > 10000) {
    throw new Error('Invalid rewards calculation input');
  }
  // One point = KES 1 (100 cents). Never let points reduce shipping.
  const capCents = Number(BigInt(productSubtotalCents) * BigInt(redemptionCapBasisPoints) / 10000n);
  const redeemedPoints = Math.min(availablePoints, requestedPoints, Math.floor(capCents / 100));
  const discountCents = redeemedPoints * 100;
  const totalCents = productSubtotalCents - discountCents + shippingCents;
  if (!Number.isSafeInteger(totalCents)) throw new Error('Invalid order total');
  // Tentative calculation: earn on paid product value, never shipping or
  // redeemed points. Actual issuance requires owner sign-off and a ledger.
  const earnedPoints = Math.floor((productSubtotalCents - discountCents) / 2000);
  return { earnedPoints, redeemedPoints, discountCents, totalCents };
}
