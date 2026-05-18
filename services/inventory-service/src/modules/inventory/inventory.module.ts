import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { InventoryController } from './controllers/inventory.controller';
import { InventoryService } from './services/inventory.service';

@Module({
  imports: [PrismaModule],
  controllers: [InventoryController],  // ← add
  providers: [InventoryService],
  exports: [InventoryService],
})
export class InventoryModule {}
