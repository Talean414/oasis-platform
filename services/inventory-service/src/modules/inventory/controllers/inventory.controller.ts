import { Controller, Get, Param } from '@nestjs/common';
import { InventoryService } from '../services/inventory.service';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get(':branchId')
  async getBranchInventory(@Param('branchId') branchId: string) {
    return this.inventoryService.getAllBranchInventory(branchId);
  }
}
