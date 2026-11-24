import { calculateRewards } from './storefront-rewards';

describe('storefront reward arithmetic foundation', () => {
  it('caps redemption at 30% of product subtotal, excluding shipping', () => {
    expect(calculateRewards({ productSubtotalCents: 100000, shippingCents: 50000, availablePoints: 999, requestedPoints: 999, redemptionCapBasisPoints: 3000 })).toEqual({ earnedPoints: 35, redeemedPoints: 300, discountCents: 30000, totalCents: 120000 });
  });
  it('never spends more points than are available or requested', () => {
    expect(calculateRewards({ productSubtotalCents: 100000, shippingCents: 0, availablePoints: 20, requestedPoints: 40, redemptionCapBasisPoints: 3000 }).redeemedPoints).toBe(20);
  });
  it('rounds redemption cap and earned points down', () => {
    expect(calculateRewards({ productSubtotalCents: 10001, shippingCents: 0, availablePoints: 100, requestedPoints: 100, redemptionCapBasisPoints: 3000 })).toEqual({ redeemedPoints: 30, discountCents: 3000, earnedPoints: 3, totalCents: 7001 });
  });
  it('rejects negative, fractional, overflow and invalid caps', () => {
    const base = { productSubtotalCents: 100, shippingCents: 0, availablePoints: 0, requestedPoints: 0, redemptionCapBasisPoints: 3000 };
    expect(() => calculateRewards({ ...base, requestedPoints: -1 })).toThrow();
    expect(() => calculateRewards({ ...base, availablePoints: 1.5 })).toThrow();
    expect(() => calculateRewards({ ...base, redemptionCapBasisPoints: 10001 })).toThrow();
    expect(() => calculateRewards({ ...base, productSubtotalCents: Number.MAX_SAFE_INTEGER, shippingCents: 1 })).toThrow();
  });
});
