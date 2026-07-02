import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { GlobalInventoryModule } from '../global-inventory/global-inventory.module';
import { InventoryModule } from '../inventory/inventory.module';
import { TransfersController } from './controllers/transfers.controller';
import { TransfersService } from './services/transfers.service';

@Module({
  imports: [
    PrismaModule,
    InventoryModule,
    GlobalInventoryModule, // needed for global stock validation and deduction on transfer
  ],
  providers: [TransfersService],
  exports: [TransfersService],
  controllers: [TransfersController],
})
export class TransfersModule {}
