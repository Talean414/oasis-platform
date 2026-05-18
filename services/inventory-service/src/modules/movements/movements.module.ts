import { Module } from '@nestjs/common';

import { InventoryModule } from '../inventory/inventory.module';

import { MovementsController } from './controllers/movements.controller';

import { GlobalInventoryModule } from '../global-inventory/global-inventory.module';
import { MovementsService } from './services/movements.service';

@Module({
  imports: [InventoryModule, GlobalInventoryModule],

  controllers: [MovementsController],

  providers: [MovementsService],

  exports: [MovementsService],
})
export class MovementsModule {}
