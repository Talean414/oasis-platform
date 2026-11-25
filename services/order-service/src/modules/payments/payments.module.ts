import { Module } from '@nestjs/common';

import { ClientsModule } from '../../common/clients/client.module';
import { OrdersModule } from '../orders/orders.module';

import { MpesaController } from './controllers/mpesa.controller';
import { MpesaPaymentsService } from './services/mpesa-payments.service';
import { IpnInboxService } from './services/ipn-inbox.service';
import { ProviderReconciliationReportService } from './services/provider-reconciliation-report.service';
import { StkObservationsService } from './services/stk-observations.service';
import { StorefrontReconciliationController } from './controllers/storefront-reconciliation.controller';

@Module({
  imports: [ClientsModule, OrdersModule],
  providers: [MpesaPaymentsService, IpnInboxService, ProviderReconciliationReportService, StkObservationsService],
  controllers: [MpesaController, StorefrontReconciliationController],
})
export class PaymentsModule {}
