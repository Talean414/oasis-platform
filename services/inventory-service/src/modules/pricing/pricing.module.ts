import { Module } from '@nestjs/common';
import { PricingRecommendationController } from './pricing-recommendation.controller';
import { PricingRecommendationService } from './pricing-recommendation.service';

@Module({
  controllers: [PricingRecommendationController],
  providers: [PricingRecommendationService],
  exports: [PricingRecommendationService],
})
export class PricingModule {}
