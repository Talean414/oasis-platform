import { Module } from '@nestjs/common';

import { InventoryModule } from '../inventory/inventory.module';

import { ReservationsController } from './controllers/reservations.controller';

import { ReservationsService } from './services/reservations.service';

@Module({
  imports: [InventoryModule],

  controllers: [ReservationsController],

  providers: [ReservationsService],
})
export class ReservationsModule {}
