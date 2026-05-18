import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { PricingModule } from '../pricing/pricing.module';
import { RecommendationsController } from './controllers/recommendations.controller';
import { AiService } from './services/ai.service';
import { RecommendationsService } from './services/recommendations.service';

@Module({
  imports: [PrismaModule, PricingModule],
  controllers: [RecommendationsController],
  providers: [RecommendationsService, AiService],
})
export class RecommendationsModule {}
