import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { InventoryService } from '../services/inventory.service';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  // Returns all shelf stock for a branch (loose pairs per variant).
  @Get(':branchId')
  async getBranchShelfStock(@Param('branchId') branchId: string) {
    return this.inventoryService.getAllShelfStock(branchId);
  }

  // ── Low stock alerts ──────────────────────────────────────────────────────
  // NOTE: static routes MUST be declared before parameterised ones.
  // /inventory/alerts/global must come before /inventory/:branchId
  // or Express matches 'alerts' as branchId.

  @Get('alerts/global')
  async getGlobalAlerts() {
    return this.inventoryService.getGlobalLowStockAlerts();
  }

  @Get('alerts/:branchId')
  async getBranchAlerts(@Param('branchId') branchId: string) {
    return this.inventoryService.getBranchLowStockAlerts(branchId);
  }

  // ── Threshold management ──────────────────────────────────────────────────
  // Thresholds are now per-variant, not per-product.
  // Route params updated: productId → variantId.

  @Patch('threshold/global/:variantId')
  async updateWarehouseThreshold(
    @Param('variantId') variantId: string,
    @Body() body: { threshold: number },
  ) {
    return this.inventoryService.updateWarehouseThreshold(variantId, body.threshold);
  }

  @Patch('threshold/:branchId/:variantId')
  async updateBranchThreshold(
    @Param('branchId') branchId: string,
    @Param('variantId') variantId: string,
    @Body() body: { threshold: number },
  ) {
    return this.inventoryService.updateShelfThreshold(branchId, variantId, body.threshold);
  }

  // ── Cross-branch availability (storefront use) ────────────────────────────

  @Get('availability/:variantId')
  async getCrossBranchAvailability(@Param('variantId') variantId: string) {
    return this.inventoryService.getCrossBranchAvailability(variantId);
  }

  @Get('back-store/:branchId')
  async getBackStoreStock(@Param('branchId') branchId: string) {
    return this.inventoryService.getBackStorePackagedStock(branchId);
  }

  @Post('back-store/:branchId/crack-open')
  async crackOpen(
    @Param('branchId') branchId: string,
    @Body() body: {
      stockId: string;
      unitsToCrack: number;
      performedBy?: string;
      sizeBreakdown?: { variantId: string; pairs: number }[];
    },
  ) {
    return this.inventoryService.crackOpenUnits({
      branchId,
      stockId: body.stockId,
      unitsToCrack: body.unitsToCrack,
      performedBy: body.performedBy ?? 'admin',
      sizeBreakdown: body.sizeBreakdown,
    });
  }
}
