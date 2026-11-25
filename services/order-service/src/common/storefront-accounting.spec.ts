import { storefrontAccounting } from './storefront-accounting';

const line = { quantity: 2, unitPriceCents: 100000, lineTotalCents: 200000 };
describe('storefrontAccounting', () => {
  it('keeps product and delivery fees separate and adds to the accepted total', () => {
    expect(storefrontAccounting({ lines: [line], discountCents: 0, delivery: { carrierFeeCents: 25000, handlingFeeCents: 5000, totalCents: 30000 } })).toEqual({ productSubtotalCents: 200000, discountCents: 0, carrierFeeCents: 25000, handlingFeeCents: 5000, deliveryCents: 30000, totalCents: 230000 });
    expect(storefrontAccounting({ lines: [line], discountCents: 0, delivery: null }).totalCents).toBe(200000);
  });
  it('never applies a discount against shipping', () => {
    const result = storefrontAccounting({ lines: [line], discountCents: 200000, delivery: { carrierFeeCents: 25000, handlingFeeCents: 5000, totalCents: 30000 } });
    expect(result.totalCents).toBe(30000);
    expect(() => storefrontAccounting({ lines: [line], discountCents: 200001, delivery: null })).toThrow();
  });
  it('rejects inconsistent, unsafe or invalid amounts', () => {
    expect(() => storefrontAccounting({ lines: [{ ...line, lineTotalCents: 199999 }], discountCents: 0, delivery: null })).toThrow();
    expect(() => storefrontAccounting({ lines: [line], discountCents: 0, delivery: { carrierFeeCents: 100, handlingFeeCents: 50, totalCents: 100 } })).toThrow();
    expect(() => storefrontAccounting({ lines: [line], discountCents: -1, delivery: null })).toThrow();
    expect(() => storefrontAccounting({ lines: [line], discountCents: 0, delivery: { carrierFeeCents: Number.MAX_SAFE_INTEGER, handlingFeeCents: 0, totalCents: 0 } })).toThrow();
    expect(() => storefrontAccounting({ lines: [], discountCents: 0, delivery: null })).toThrow();
  });
});
