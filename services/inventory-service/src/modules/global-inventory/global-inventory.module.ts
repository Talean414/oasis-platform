import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { RealtimeClientService } from '../../common/clients/realtime-client.service';
import { PrismaModule } from '../../prisma/prisma.module';
import { GlobalInventoryController } from './controllers/global-inventory.controller';
import { GlobalInventoryService } from './services/global-inventory.service';

@Module({
  imports: [PrismaModule, HttpModule],
  providers: [GlobalInventoryService, RealtimeClientService],
  exports: [GlobalInventoryService],
  controllers: [GlobalInventoryController],
})
export class GlobalInventoryModule {}
