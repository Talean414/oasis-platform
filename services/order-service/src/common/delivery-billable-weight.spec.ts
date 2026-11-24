import { deliveryBillableWeight } from './delivery-billable-weight';

describe('unwired packed-parcel billable weight', () => {
  it('includes packaging tare and uses the greater of actual and volumetric weight', () => {
    expect(deliveryBillableWeight({ contentsWeightGrams: 850, packagingTareGrams: 150, lengthCm: 20, widthCm: 15, heightCm: 10 })).toEqual({ actualWeightGrams: 1000, volumetricWeightGrams: 600, billableWeightGrams: 1000 });
    expect(deliveryBillableWeight({ contentsWeightGrams: 850, packagingTareGrams: 150, lengthCm: 40, widthCm: 30, heightCm: 20 })).toEqual({ actualWeightGrams: 1000, volumetricWeightGrams: 4800, billableWeightGrams: 4800 });
  });
  it('rounds fractional volumetric grams up', () => {
    expect(deliveryBillableWeight({ contentsWeightGrams: 1, packagingTareGrams: 0, lengthCm: 3, widthCm: 3, heightCm: 2 }).billableWeightGrams).toBe(4);
  });
  it('rejects missing, invalid and unsafe values', () => {
    const p = { contentsWeightGrams: 100, packagingTareGrams: 150, lengthCm: 1, widthCm: 1, heightCm: 1 };
    for (const patch of [{ lengthCm: 0 }, { heightCm: 1.2 }, { packagingTareGrams: -1 }, { contentsWeightGrams: NaN }, { widthCm: 999999999 }, { contentsWeightGrams: 2147483647 }]) expect(() => deliveryBillableWeight({ ...p, ...patch })).toThrow();
  });
});
