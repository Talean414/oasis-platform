import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { GlobalInventoryService } from '../services/global-inventory.service';

@Controller('global-inventory')
export class GlobalInventoryController {
  constructor(
    private readonly globalInventoryService: GlobalInventoryService,
  ) {}

  @Get()
  async listGlobalInventory(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    return this.globalInventoryService.listGlobalInventory({
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });
  }

  @Get(':productId')
  async getGlobalInventory(@Param('productId') productId: string) {
    return this.globalInventoryService.findByProductId(productId);
  }

  // Add warehouse stock to a product globally
  @Post(':productId/add-stock')
  async addStock(
    @Param('productId') productId: string,
    @Body() body: { quantity: number; performedBy: string; reason?: string },
  ) {
    return this.globalInventoryService.addGlobalStock({
      productId,
      ...body,
    });
  }
}
