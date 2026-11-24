import { calculateDeliveryQuote, DeliveryRoute, validateDeliveryRateTiers } from './delivery-quote';

const route: DeliveryRoute = {
  channelEnabled: true,
  destinationEnabled: true,
  handlingFeeCents: 5000,
  tiers: [
    { minWeightGrams: 1, maxWeightGrams: 7000, bulky: false, feeCents: 25000 },
    { minWeightGrams: 7001, maxWeightGrams: null, bulky: false, feeCents: 40000 },
    { minWeightGrams: 1, maxWeightGrams: null, bulky: true, feeCents: 60000 },
  ],
};

describe('delivery quote foundation', () => {
  it('quotes a matching tier with separately displayed handling', () => {
    expect(calculateDeliveryQuote(route, { weightGrams: 7000, bulky: false })).toEqual({
      carrierFeeCents: 25000, handlingFeeCents: 5000, totalCents: 30000,
    });
    expect(calculateDeliveryQuote(route, { weightGrams: 7001, bulky: false }).totalCents).toBe(45000);
    expect(calculateDeliveryQuote(route, { weightGrams: 1000, bulky: true }).totalCents).toBe(65000);
  });
  it('fails closed on disabled channels and destinations', () => {
    expect(() => calculateDeliveryQuote({ ...route, channelEnabled: false }, { weightGrams: 1, bulky: false })).toThrow();
    expect(() => calculateDeliveryQuote({ ...route, destinationEnabled: false }, { weightGrams: 1, bulky: false })).toThrow();
  });
  it('rejects missing or ambiguous rates and unknown weight', () => {
    expect(() => calculateDeliveryQuote({ ...route, tiers: [] }, { weightGrams: 1, bulky: false })).toThrow();
    expect(() => calculateDeliveryQuote({ ...route, tiers: [...route.tiers, route.tiers[0]] }, { weightGrams: 1, bulky: false })).toThrow();
    expect(() => calculateDeliveryQuote(route, { weightGrams: 0, bulky: false })).toThrow();
  });
  it('validates the whole rate card, even when the overlap is outside the requested weight', () => {
    const overlapping = [...route.tiers, { minWeightGrams: 8000, maxWeightGrams: 9000, bulky: false, feeCents: 1 }];
    expect(() => validateDeliveryRateTiers(overlapping)).toThrow('Overlapping');
    expect(() => calculateDeliveryQuote({ ...route, tiers: overlapping }, { weightGrams: 1, bulky: false })).toThrow('Overlapping');
    expect(() => validateDeliveryRateTiers(route.tiers)).not.toThrow();
  });
  it('rejects invalid money, weight and tier bounds', () => {
    expect(() => calculateDeliveryQuote({ ...route, handlingFeeCents: -1 }, { weightGrams: 1, bulky: false })).toThrow();
    expect(() => calculateDeliveryQuote({ ...route, tiers: [{ ...route.tiers[0], feeCents: 1.5 }] }, { weightGrams: 1, bulky: false })).toThrow();
    expect(() => calculateDeliveryQuote({ ...route, tiers: [{ ...route.tiers[0], minWeightGrams: 8, maxWeightGrams: 7 }] }, { weightGrams: 1, bulky: false })).toThrow();
    expect(() => calculateDeliveryQuote(route, { weightGrams: NaN, bulky: false })).toThrow();
  });
});
