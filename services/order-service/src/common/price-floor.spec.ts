import { retailFloorPrice, RETAIL_OVERRIDE_FLOOR_FRACTION } from './price-floor';

describe('retailFloorPrice', () => {
  it('is 50% of listed, rounded up to whole KES', () => {
    expect(retailFloorPrice(2200)).toBe(1100);
    expect(retailFloorPrice(1500)).toBe(750);
    expect(retailFloorPrice(1523)).toBe(762); // 761.5 → ceil
    expect(RETAIL_OVERRIDE_FLOOR_FRACTION).toBe(0.5);
  });
});
