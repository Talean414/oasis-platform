import { Module } from '@nestjs/common';

import { ClientsModule } from '../../common/clients/client.module';
import { OrdersModule } from '../orders/orders.module';

import { MpesaController } from './controllers/mpesa.controller';
import { MpesaPaymentsService } from './services/mpesa-payments.service';

@Module({
  imports: [ClientsModule, OrdersModule],
  providers: [MpesaPaymentsService],
  controllers: [MpesaController],
})
export class PaymentsModule {}
