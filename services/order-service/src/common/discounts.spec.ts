import { withinCeiling } from './discounts';
import {
  amountToCents,
  computeDiscounts,
  discountCents,
  percentToBasisPoints,
  withinThreshold,
} from './discounts';

const at = (s: number) => new Date(2026, 10, 16, 10, 0, s);

describe('percent and amount parsing', () => {
  it('reads percents to basis points and refuses junk', () => {
    expect(percentToBasisPoints('10')).toBe(1000);
    expect(percentToBasisPoints('12.5')).toBe(1250);
    expect(() => percentToBasisPoints('10.555')).toThrow('up to 2 decimals');
    expect(() => percentToBasisPoints('0')).toThrow('more than 0');
    expect(() => percentToBasisPoints('101')).toThrow('at most 100');
    expect(() => percentToBasisPoints('ten')).toThrow('must be a number');
  });

  it('reads KES amounts to cents', () => {
    expect(amountToCents('150')).toBe(15000);
    expect(amountToCents('0.5')).toBe(50);
    expect(() => amountToCents('-5')).toThrow('must be a KES amount');
  });
});

describe('discountCents', () => {
  it('takes a percent of the basis, rounded half-up to the cent', () => {
    expect(discountCents('PERCENT', '10', 220000)).toBe(22000); // 2200 × 10%
    expect(discountCents('PERCENT', '12.5', 220000)).toBe(27500);
    expect(discountCents('PERCENT', '33.33', 1000)).toBe(333); // 3.333 → 3.33
  });

  it('refuses a KES discount larger than its basis', () => {
    expect(discountCents('AMOUNT', '150', 20000)).toBe(15000);
    expect(() => discountCents('AMOUNT', '300', 20000)).toThrow('larger than the price');
  });
});

describe('withinThreshold', () => {
  const t = { maxPercentBp: 1000, maxAmountCents: 50000 }; // 10% and KES 500

  it('approves without a manager when inside both limits', () => {
    expect(withinThreshold(22000, 220000, t)).toBe(true); // 10% exactly, KES 220
  });

  it('needs approval when over either limit', () => {
    expect(withinThreshold(27500, 220000, t)).toBe(false); // 12.5%
    expect(withinThreshold(60000, 2000000, t)).toBe(false); // KES 600 over the KES 500 cap
  });

  it('needs approval for everything when no threshold is set', () => {
    expect(withinThreshold(100, 220000, { maxPercentBp: 0, maxAmountCents: 0 })).toBe(false);
  });
});

describe('computeDiscounts', () => {
  const lines = [
    { id: 'a', lineCents: 220000 },
    { id: 'b', lineCents: 50000 },
  ];

  it('applies line discounts, then the whole-sale discount on what is left', () => {
    const r = computeDiscounts(lines, [
      { id: 'd1', scope: 'LINE', orderItemId: 'a', kind: 'PERCENT', value: '10', createdAt: at(1) },
      { id: 'd2', scope: 'ORDER', orderItemId: null, kind: 'PERCENT', value: '10', createdAt: at(2) },
    ]);
    expect(r.lineDiscounts.get('a')).toBe(22000); // 10% of 2200
    // After the line discount, 2200 − 220 = 1980, plus 500 on item b = 2480.
    // 10% of 2480 = 248.00.
    expect(r.orderDiscountCents).toBe(24800);
    expect(r.totalDiscountCents).toBe(22000 + 24800);
  });

  it('recomputes the same result regardless of the order the rows come back in', () => {
    const rows = [
      { id: 'd2', scope: 'ORDER' as const, orderItemId: null, kind: 'AMOUNT' as const, value: '100', createdAt: at(5) },
      { id: 'd1', scope: 'LINE' as const, orderItemId: 'b', kind: 'AMOUNT' as const, value: '50', createdAt: at(1) },
    ];
    const a = computeDiscounts(lines, rows);
    const b = computeDiscounts(lines, [...rows].reverse());
    expect(a.totalDiscountCents).toBe(b.totalDiscountCents);
    expect(a.totalDiscountCents).toBe(5000 + 10000);
  });

  it('refuses a line discount on an item that is not on the sale', () => {
    expect(() =>
      computeDiscounts(lines, [
        { id: 'x', scope: 'LINE', orderItemId: 'zzz', kind: 'PERCENT', value: '5', createdAt: at(1) },
      ]),
    ).toThrow('not on this sale');
  });
});

describe('withinCeiling (70% hard maximum)', () => {
  it('allows exactly 70% of the basis', () => {
    expect(withinCeiling(7000, 10000)).toBe(true);
  });
  it('refuses one cent over 70%', () => {
    expect(withinCeiling(7001, 10000)).toBe(false);
  });
});
