import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { InventoryService } from '../services/inventory.service';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get(':branchId')
  async getBranchInventory(@Param('branchId') branchId: string) {
    return this.inventoryService.getAllBranchInventory(branchId);
  }

  // ── Low Stock Alerts ──────────────────────────────────────────────────────

  // NOTE: static routes MUST be declared before parameterized ones.
  // /inventory/alerts/global must come before /inventory/:branchId
  // or Express matches 'alerts' as branchId and 'global' as productId.

  @Get('alerts/global')
  async getGlobalAlerts() {
    return this.inventoryService.getGlobalLowStockAlerts();
  }

  @Get('alerts/:branchId')
  async getBranchAlerts(@Param('branchId') branchId: string) {
    return this.inventoryService.getBranchLowStockAlerts(branchId);
  }

  // ── Threshold Management ──────────────────────────────────────────────────

  @Patch('threshold/global/:productId')
  async updateGlobalThreshold(
    @Param('productId') productId: string,
    @Body() body: { threshold: number },
  ) {
    return this.inventoryService.updateGlobalThreshold(productId, body.threshold);
  }

  @Patch('threshold/:branchId/:productId')
  async updateBranchThreshold(
    @Param('branchId') branchId: string,
    @Param('productId') productId: string,
    @Body() body: { threshold: number },
  ) {
    return this.inventoryService.updateBranchThreshold(branchId, productId, body.threshold);
  }
}
