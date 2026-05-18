import {
    Body,
    Controller,
    Get,
    Param,
    Post,
} from '@nestjs/common';

import { CreateRecommendedPriceDto } from '../dto/create-recommended-price.dto';

import { RecommendationsService } from '../services/recommendations.service';

@Controller('recommendations')
export class RecommendationsController {
  constructor(
    private readonly recommendationsService:
      RecommendationsService,
  ) {}

  @Post()
  async createRecommendation(
    @Body()
    dto: CreateRecommendedPriceDto,
  ) {
    return this.recommendationsService.createRecommendation(
      dto,
    );
  }

  @Get(':branchId/:productId')
  async getRecommendation(
    @Param('branchId')
    branchId: string,

    @Param('productId')
    productId: string,
  ) {
    return this.recommendationsService.getLatestRecommendation(
      branchId,
      productId,
    );
  }
}
