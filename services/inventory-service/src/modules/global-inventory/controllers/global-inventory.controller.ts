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

  // Returns warehouse stock for all variants of a product.
  @Get('product/:productId')
  async getByProduct(@Param('productId') productId: string) {
    return this.globalInventoryService.findByProductId(productId);
  }

  // Returns warehouse stock for a specific variant (size).
  @Get('variant/:variantId')
  async getByVariant(@Param('variantId') variantId: string) {
    return this.globalInventoryService.findByVariantId(variantId);
  }

  // Add warehouse stock for a specific variant.
  // Route changed: :productId → :variantId — stock is per size, not per product.
  @Post(':variantId/add-stock')
  async addStock(
    @Param('variantId') variantId: string,
    @Body() body: { quantity: number; performedBy: string; reason?: string },
  ) {
    return this.globalInventoryService.addGlobalStock({
      variantId,
      ...body,
    });
  }

  // Low stock alerts for the warehouse.
  @Get('alerts')
  async getWarehouseAlerts() {
    return this.globalInventoryService.getWarehouseLowStockAlerts();
  }

  // List warehouse packaged stock grouped by product → size group.
  @Get('packaged')
  async listPackagedStock() {
    return this.globalInventoryService.listWarehousePackagedStock();
  }

  // Receive packaged stock from supplier.
  // Default: the global warehouse. Pass destinationBranchId to record a
  // direct-to-branch delivery (lands in the branch back store).
  // e.g. "received 50 sacks of TN 370 (36-41)"
  @Post('receive')
  async receiveStock(
    @Body() body: {
      productId: string;
      sizeGroupId: string;
      packagingUnitId: string;
      unitCount: number;
      supplierRef?: string;
      notes?: string;
      performedBy?: string;
      destinationBranchId?: string;
    },
  ) {
    return this.globalInventoryService.receivePackagedStock({
      ...body,
      performedBy: body.performedBy ?? 'admin',
    });
  }
}
