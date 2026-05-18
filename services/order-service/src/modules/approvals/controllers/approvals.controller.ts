import {
    Body,
    Controller,
    Param,
    Patch,
} from '@nestjs/common';

import { UpdateOrderStatusDto } from '../dto/update-order-status.dto';

import { ApprovalsService } from '../services/approvals.service';

@Controller('approvals')
export class ApprovalsController {
  constructor(
    private readonly approvalsService:
      ApprovalsService,
  ) {}

  @Patch(':orderId')
  async updateOrderStatus(
    @Param('orderId')
    orderId: string,

    @Body()
    dto: UpdateOrderStatusDto,
  ) {
    return this.approvalsService.updateOrderStatus(
      orderId,
      dto,
    );
  }
}
