import { Body, Controller, Post } from '@nestjs/common';
import { StorefrontPricingService } from '../services/storefront-pricing.service';

// Internal-only price lookup. No public gateway route forwards this endpoint.
@Controller('internal/storefront-pricing')
export class StorefrontPricingController {
  constructor(private readonly pricing: StorefrontPricingService) {}
  @Post('batch') getMany(@Body() body: unknown) { return this.pricing.getMany(body); }
}
