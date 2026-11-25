import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { PricingRecommendationService } from './pricing-recommendation.service';

@Controller('pricing')
export class PricingRecommendationController {
  constructor(private readonly pricing: PricingRecommendationService) {}

  // Suggested retail price for a wholesale price (advisory only).
  // GET /pricing/recommend?wholesalePrice=1200
  @Get('recommend')
  recommend(@Query('wholesalePrice') wholesalePrice?: string) {
    const value = Number(wholesalePrice);
    if (!wholesalePrice || !Number.isFinite(value) || value <= 0) {
      throw new BadRequestException('wholesalePrice must be a positive number');
    }
    return this.pricing.recommend(value);
  }
}
