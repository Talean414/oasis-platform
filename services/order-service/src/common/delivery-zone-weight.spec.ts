import { deliveryZoneBillableWeight } from './delivery-zone-weight';

describe('zone delivery billable weight (unwired)', () => {
  const item = { weightGrams: 650, lengthCm: 20, widthCm: 15, heightCm: 10, quantity: 1 };
  it('adds 150g once and rounds up to half a kilogram', () => {
    expect(deliveryZoneBillableWeight([item])).toEqual({ actualWeightGrams: 800, volumetricWeightGrams: 600, billableWeightGrams: 1000 });
    expect(deliveryZoneBillableWeight([{ ...item, weightGrams: 850 }]).billableWeightGrams).toBe(1000);
    expect(deliveryZoneBillableWeight([{ ...item, weightGrams: 851 }]).billableWeightGrams).toBe(1500);
  });
  it('sums dimensions and quantity before rounding', () => {
    expect(deliveryZoneBillableWeight([{ ...item, quantity: 2 }, { ...item, weightGrams: 200, lengthCm: 10, widthCm: 10, heightCm: 10 }])).toEqual({ actualWeightGrams: 1650, volumetricWeightGrams: 1400, billableWeightGrams: 2000 });
    expect(deliveryZoneBillableWeight([{ ...item, lengthCm: 40, widthCm: 30, heightCm: 20 }])).toEqual({ actualWeightGrams: 800, volumetricWeightGrams: 4800, billableWeightGrams: 5000 });
  });
  it('fails closed for missing or invalid item dimensions and unsafe values', () => {
    expect(() => deliveryZoneBillableWeight([])).toThrow();
    for (const patch of [{ lengthCm: 0 }, { widthCm: NaN }, { heightCm: 1.5 }, { quantity: 0 }, { quantity: 100 }, { weightGrams: -1 }]) expect(() => deliveryZoneBillableWeight([{ ...item, ...patch }])).toThrow();
  });
});
