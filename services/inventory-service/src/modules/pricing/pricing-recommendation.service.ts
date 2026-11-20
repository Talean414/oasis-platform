import { Injectable, Logger } from '@nestjs/common';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { z } from 'zod';

/**
 * AI-assisted retail-price recommendation (Step 1 of the boutique blueprint).
 *
 * Input: wholesale price. Output: suggested retail price from a configurable
 * margin curve (config/pricing.json), rounded to the nearest `roundToKes`.
 * The recommendation is ADVISORY ONLY — the admin decides the actual price,
 * and an employee may negotiate down to the 50%-of-listed floor (D1) at the
 * register without any approval.
 *
 * Curve file: PRICING_FILE env var, or <repo>/config/pricing.json relative
 * to the service directory (same pattern as config/features.json). If the
 * file is missing or invalid, built-in defaults (the proposed curve) are
 * used and a warning is logged — the recommendation stays available.
 */

const bandSchema = z.object({
  maxWholesaleExclusive: z.number().positive().nullable(),
  multiplier: z.number().positive().max(10),
});

const curveFileSchema = z.object({
  version: z.literal(1),
  roundToKes: z.number().positive().max(1000).default(50),
  bands: z.array(bandSchema).min(1),
});

export type PricingCurveFile = z.infer<typeof curveFileSchema>;

/** Proposed curve (pending owner sign-off). Used when the file can't be read. */
export const DEFAULT_CURVE: PricingCurveFile = {
  version: 1,
  roundToKes: 50,
  bands: [
    { maxWholesaleExclusive: 500, multiplier: 2.2 },
    { maxWholesaleExclusive: 1500, multiplier: 1.9 },
    { maxWholesaleExclusive: null, multiplier: 1.6 },
  ],
};

const CURVE_CACHE_TTL_MS = 30_000;

export interface PriceRecommendation {
  wholesalePrice: number;
  suggestedRetail: number;
  multiplier: number;
  bandCeiling: number | null;
  roundToKes: number;
}

@Injectable()
export class PricingRecommendationService {
  private readonly logger = new Logger(PricingRecommendationService.name);
  private cached: { curve: PricingCurveFile; loadedAt: number } | null = null;

  getCurve(now: number = Date.now()): PricingCurveFile {
    if (this.cached && now - this.cached.loadedAt < CURVE_CACHE_TTL_MS) {
      return this.cached.curve;
    }
    const curve = this.load();
    this.cached = { curve, loadedAt: now };
    return curve;
  }

  recommend(wholesalePrice: number): PriceRecommendation {
    if (!Number.isFinite(wholesalePrice) || wholesalePrice <= 0) {
      throw new Error(`wholesalePrice must be a positive finite number, got ${wholesalePrice}`);
    }
    const curve = this.getCurve();
    const band =
      curve.bands.find(
        (b) => b.maxWholesaleExclusive !== null && wholesalePrice < b.maxWholesaleExclusive,
      ) ?? curve.bands.find((b) => b.maxWholesaleExclusive === null) ??
      curve.bands[curve.bands.length - 1];

    const raw = wholesalePrice * band.multiplier;
    const suggestedRetail = Math.max(
      curve.roundToKes,
      Math.round(raw / curve.roundToKes) * curve.roundToKes,
    );

    return {
      wholesalePrice,
      suggestedRetail,
      multiplier: band.multiplier,
      bandCeiling: band.maxWholesaleExclusive,
      roundToKes: curve.roundToKes,
    };
  }

  private load(): PricingCurveFile {
    const path =
      process.env.PRICING_FILE ?? resolve(process.cwd(), '../../config/pricing.json');
    try {
      const raw = JSON.parse(readFileSync(path, 'utf8'));
      return curveFileSchema.parse(raw);
    } catch (err) {
      this.logger.warn(
        `Pricing curve not loaded from ${path}: ${(err as Error).message}. Using built-in defaults.`,
      );
      return DEFAULT_CURVE;
    }
  }
}
