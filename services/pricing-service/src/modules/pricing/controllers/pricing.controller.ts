import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CreatePriceDto } from '../dto/create-price.dto';
import { UpdatePriceDto } from '../dto/update-price.dto';
import { PricingService } from '../services/pricing.service';

@Controller('pricing')
export class PricingController {
  constructor(private readonly pricingService: PricingService) {}

  @Post()
  async createPrice(@Body() dto: CreatePriceDto) {
    return this.pricingService.createPrice(dto);
  }

  @Patch(':priceId')
  async updatePrice(
    @Param('priceId') priceId: string,
    @Body() dto: UpdatePriceDto,
  ) {
    return this.pricingService.updatePrice(priceId, dto);
  }

  // IMPORTANT: static routes MUST be declared before parameterized routes.
  // If @Get(':branchId/:productId') comes first, Express matches
  // /pricing/config/primary-branch as branchId=config, productId=primary-branch
  // and this endpoint becomes unreachable.
  @Get('config/primary-branch')
  async getPrimaryBranch() {
    return { primaryBranchId: await this.pricingService.getPrimaryBranchId() };
  }

  @Get(':branchId/:productId/effective')
  async getEffectivePrice(
    @Param('branchId') branchId: string,
    @Param('productId') productId: string,
  ) {
    return this.pricingService.getProductPriceForBranch(branchId, productId);
  }

  @Get(':branchId/:productId')
  async getBranchPrices(
    @Param('branchId') branchId: string,
    @Param('productId') productId: string,
  ) {
    return this.pricingService.getBranchProductPrices(branchId, productId);
  }
}
