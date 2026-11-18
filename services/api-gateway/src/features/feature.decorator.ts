import { SetMetadata } from '@nestjs/common';

export const REQUIRE_FEATURE_KEY = 'requireFeature';

/**
 * Marks a route as available only when the feature is ON for the caller's
 * branch. Pair with @UseGuards(FeatureGuard) on the same handler. Put it
 * after the class-level JwtAuthGuard so req.user is populated.
 */
export const RequireFeature = (key: string) =>
  SetMetadata(REQUIRE_FEATURE_KEY, key);
