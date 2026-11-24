import { calculateZoneRate } from './delivery-zone-rates';

describe('zone pricing with included allowance', () => {
  const shuttle = { minWeightGrams: 1, maxWeightGrams: 5000, includedWeightGrams: 5000, baseFeeCents: 15000, extraKgFeeCents: 2000, packagingFeeCents: 3000 };
  it('charges the same base across the whole included 0–5 kg band', () => {
    for (const weight of [500, 1000, 5000]) expect(calculateZoneRate([shuttle], weight).totalCents).toBe(18000);
    const fargo = { ...shuttle, baseFeeCents: 45000, packagingFeeCents: 5000, extraKgFeeCents: 6000 };
    expect(calculateZoneRate([fargo], 500).totalCents).toBe(50000);
  });
  it('applies extra only above an explicitly included allowance within a configured tier', () => {
    const extended = { ...shuttle, minWeightGrams: 5001, maxWeightGrams: 10000, includedWeightGrams: 5000 };
    expect(calculateZoneRate([shuttle, extended], 5500).totalCents).toBe(20000);
    expect(calculateZoneRate([shuttle, extended], 6500).totalCents).toBe(22000);
    expect(() => calculateZoneRate([shuttle], 5500)).toThrow('No unique zone rate');
  });
  it('selects distinct brackets and fails closed on overlaps and gaps', () => {
    const ena = { ...shuttle, maxWeightGrams: 7000, includedWeightGrams: 7000, baseFeeCents: 25000, extraKgFeeCents: 0, packagingFeeCents: 5000 };
    const next = { ...ena, minWeightGrams: 7001, maxWeightGrams: 10000, includedWeightGrams: 10000, baseFeeCents: 30000 };
    expect(calculateZoneRate([ena, next], 7000).totalCents).toBe(30000);
    expect(calculateZoneRate([ena, next], 7500).totalCents).toBe(35000);
    expect(() => calculateZoneRate([ena, { ...next, minWeightGrams: 7000 }], 7000)).toThrow('Overlapping');
    expect(() => calculateZoneRate([ena], 7500)).toThrow('No unique');
  });
});
