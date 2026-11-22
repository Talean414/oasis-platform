import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { InventoryClientService } from './inventory-client.service';
import { RealtimeClientService } from './realtime-client.service';
import { MpesaClientService } from './mpesa-client.service';

@Module({
  imports: [HttpModule],
  providers: [InventoryClientService, RealtimeClientService, MpesaClientService],
  exports: [InventoryClientService, RealtimeClientService, MpesaClientService],
})
export class ClientsModule {}
