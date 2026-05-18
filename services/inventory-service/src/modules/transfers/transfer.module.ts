import { Module } from '@nestjs/common';

import { PrismaModule } from '../../prisma/prisma.module';

import { InventoryModule } from '../inventory/inventory.module';

import { MovementsModule } from '../movements/movements.module';

import { TransfersController } from './controllers/transfers.controller';

import { TransfersService } from './services/transfers.service';

@Module({
  imports: [
    PrismaModule,
    InventoryModule,
    MovementsModule,
  ],

  providers: [TransfersService],

  exports: [TransfersService],

  controllers: [TransfersController],
})
export class TransfersModule {}
