import {
    Controller,
    Get,
    Param,
} from '@nestjs/common';

import { HistoryService } from '../services/history.service';

@Controller('history')
export class HistoryController {
  constructor(
    private readonly historyService:
      HistoryService,
  ) {}

  @Get(':branchId/:productId')
  async getPriceHistory(
    @Param('branchId')
    branchId: string,

    @Param('productId')
    productId: string,
  ) {
    return this.historyService.getProductPriceHistory(
      branchId,
      productId,
    );
  }
}
