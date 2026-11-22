import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { InventoryClientService } from './inventory-client.service';
import { RealtimeClientService } from './realtime-client.service';
import { KcbMpesaClientService } from './kcb-mpesa-client.service';

@Module({
  imports: [HttpModule],
  providers: [InventoryClientService, RealtimeClientService, KcbMpesaClientService],
  exports: [InventoryClientService, RealtimeClientService, KcbMpesaClientService],
})
export class ClientsModule {}
