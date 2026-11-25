import { Module } from '@nestjs/common';

import { InventoryModule } from '../inventory/inventory.module';

import { ReservationsController } from './controllers/reservations.controller';

import { ReservationsService } from './services/reservations.service';
import { StorefrontHoldsService } from './services/storefront-holds.service';
import { StorefrontHoldsController } from './controllers/storefront-holds.controller';

@Module({
  imports: [InventoryModule],

  controllers: [ReservationsController, StorefrontHoldsController],

  providers: [ReservationsService, StorefrontHoldsService],
  exports: [StorefrontHoldsService],
})
export class ReservationsModule {}
