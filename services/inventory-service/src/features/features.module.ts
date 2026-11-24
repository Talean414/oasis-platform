import { Module } from '@nestjs/common';
import { InventoryFeatureFlagsService } from './features.service';

@Module({
  providers: [InventoryFeatureFlagsService],
  exports: [InventoryFeatureFlagsService],
})
export class InventoryFeatureFlagsModule {}
