import { Controller, Get, Header, Param, Query } from '@nestjs/common';
import { StkObservationsService } from '../services/stk-observations.service';
import { ProviderReconciliationReportService } from '../services/provider-reconciliation-report.service';

// Internal network only; the gateway authenticates and scopes boutique admins.
@Controller('storefront/reconciliation')
export class StorefrontReconciliationController {
  constructor(private readonly report: ProviderReconciliationReportService, private readonly observations: StkObservationsService) {}

  @Get('orders/:orderId/stk-observations')
  @Header('Cache-Control', 'no-store')
  observationsForOrder(@Param('orderId') orderId: string) { return this.observations.listForBoutiqueOrder(orderId); }

  @Get('unresolved-prompts')
  @Header('Cache-Control', 'no-store')
  prompts(@Query('afterOrderId') afterOrderId?: string) {
    return this.report.listUnresolvedPrompts({ branchId: 'boutique', ...(afterOrderId === undefined ? {} : { afterOrderId }), limit: 50 });
  }

  @Get('unlinked-payments')
  @Header('Cache-Control', 'no-store')
  list(@Query('afterPaymentId') afterPaymentId?: string) {
    return this.report.listUnlinkedPayments({ branchId: 'boutique', ...(afterPaymentId === undefined ? {} : { afterPaymentId }), limit: 50 });
  }
}
