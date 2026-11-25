import { vatFromInclusiveCents } from './vat';

describe('vatFromInclusiveCents', () => {
  it('extracts 16% from a VAT-inclusive total', () => {
    // 2200.00 × 16 / 116 = 303.448… → 303.45
    expect(vatFromInclusiveCents(220000, 16)).toBe(30345);
    // 116.00 → exactly 16.00
    expect(vatFromInclusiveCents(11600, 16)).toBe(1600);
  });

  it('rounds half-up to the cent', () => {
    // 0.58 × 16 / 116 = 0.08 exactly; 1.45 × 16 / 116 = 0.2 exactly
    expect(vatFromInclusiveCents(58, 16)).toBe(8);
    // 0.01 × 16 / 116 = 0.00138… → 0
    expect(vatFromInclusiveCents(1, 16)).toBe(0);
    // 4 cents × 16 / 116 = 0.55… cents → rounds half-up to 1 cent
    expect(vatFromInclusiveCents(4, 16)).toBe(1);
  });

  it('gives zero at 0% and refuses bad input', () => {
    expect(vatFromInclusiveCents(220000, 0)).toBe(0);
    expect(() => vatFromInclusiveCents(10.5, 16)).toThrow('whole-cent');
    expect(() => vatFromInclusiveCents(-1, 16)).toThrow('non-negative');
    expect(() => vatFromInclusiveCents(100, 101)).toThrow('between 0 and 100');
  });
});
