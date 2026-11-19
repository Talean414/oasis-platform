import { Body, Controller, Get, Param, Patch, Put, Post, Query } from '@nestjs/common';
import { DecideDiscountDto, RequestDiscountDto, ReviewDiscountDto, SetThresholdDto } from '../dto/discount.dto';
import { DiscountsService } from '../discounts.service';

@Controller()
export class DiscountsController {
  constructor(private readonly discounts: DiscountsService) {}

  @Post('orders/:orderId/discounts')
  request(@Param('orderId') orderId: string, @Body() dto: RequestDiscountDto) {
    return this.discounts.requestDiscount(orderId, dto);
  }

  @Get('orders/:orderId/discounts')
  listForOrder(
    @Param('orderId') orderId: string,
    @Query('requestingUserRole') role?: string,
    @Query('requestingUserBranchId') branch?: string,
  ) {
    return this.discounts.listForOrder(orderId, { requestingUserRole: role, requestingUserBranchId: branch });
  }

  @Get('discounts/pending')
  listPending(
    @Query('branchId') branchId?: string,
    @Query('requestingUserRole') role?: string,
    @Query('requestingUserBranchId') branch?: string,
  ) {
    return this.discounts.listPending({ branchId, requestingUserRole: role, requestingUserBranchId: branch });
  }

  @Patch('discounts/:discountId/decision')
  decide(@Param('discountId') discountId: string, @Body() dto: DecideDiscountDto) {
    return this.discounts.decideDiscount(discountId, dto);
  }

  @Get('discounts/unreviewed')
  listUnreviewed(
    @Query('branchId') branchId?: string,
    @Query('requestingUserRole') role?: string,
    @Query('requestingUserBranchId') branch?: string,
  ) {
    return this.discounts.listUnreviewed({ branchId, requestingUserRole: role, requestingUserBranchId: branch });
  }

  @Patch('discounts/:discountId/review')
  review(@Param('discountId') discountId: string, @Body() dto: ReviewDiscountDto) {
    return this.discounts.reviewDiscount(discountId, dto);
  }

  @Get('branches/:branchId/discount-threshold')
  getThreshold(
    @Param('branchId') branchId: string,
    @Query('requestingUserRole') role?: string,
    @Query('requestingUserBranchId') branch?: string,
  ) {
    return this.discounts.getThreshold(branchId, { requestingUserRole: role, requestingUserBranchId: branch });
  }

  @Put('branches/:branchId/discount-threshold')
  setThreshold(@Param('branchId') branchId: string, @Body() dto: SetThresholdDto) {
    return this.discounts.setThreshold(branchId, dto);
  }
}
