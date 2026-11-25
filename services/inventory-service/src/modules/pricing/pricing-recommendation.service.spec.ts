import { PricingRecommendationService, DEFAULT_CURVE } from './pricing-recommendation.service';

describe('PricingRecommendationService', () => {
  const svc = new PricingRecommendationService();

  it('low band: ×2.2 below 500, rounded to nearest 50', () => {
    // 300 × 2.2 = 660 → 650
    expect(svc.recommend(300).suggestedRetail).toBe(650);
    expect(svc.recommend(300).multiplier).toBe(2.2);
  });

  it('mid band: ×1.9 from 500 up to 1500', () => {
    // 1000 × 1.9 = 1900 → 1900
    expect(svc.recommend(1000).suggestedRetail).toBe(1900);
    // 825 × 1.9 = 1567.5 → nearest 50 = 1550 (1567.5/50=31.35 → 31 → 1550)
    expect(svc.recommend(825).suggestedRetail).toBe(1550);
  });

  it('high band: ×1.6 at 1500 and above', () => {
    // 1500 × 1.6 = 2400
    expect(svc.recommend(1500).suggestedRetail).toBe(2400);
    expect(svc.recommend(2200).suggestedRetail).toBe(3500); // 3520 → 3500
  });

  it('boundary: exactly 500 is mid band, exactly 1500 is high band', () => {
    expect(svc.recommend(500).multiplier).toBe(1.9);
    expect(svc.recommend(1500).multiplier).toBe(1.6);
  });

  it('never suggests less than one rounding step', () => {
    expect(svc.recommend(10).suggestedRetail).toBeGreaterThanOrEqual(50);
  });

  it('rejects non-positive / non-finite wholesale prices', () => {
    expect(() => svc.recommend(0)).toThrow();
    expect(() => svc.recommend(-100)).toThrow();
    expect(() => svc.recommend(Number.NaN)).toThrow();
  });

  it('built-in default curve matches the proposed bands', () => {
    expect(DEFAULT_CURVE.bands.map((b) => b.multiplier)).toEqual([2.2, 1.9, 1.6]);
    expect(DEFAULT_CURVE.roundToKes).toBe(50);
  });
});
