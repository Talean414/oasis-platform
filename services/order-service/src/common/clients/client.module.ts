import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { InventoryClientService } from './inventory-client.service';
import { RealtimeClientService } from './realtime-client.service';

@Module({
  imports: [HttpModule],
  providers: [InventoryClientService, RealtimeClientService],
  exports: [InventoryClientService, RealtimeClientService],
})
export class ClientsModule {}
