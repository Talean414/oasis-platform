import { Module } from '@nestjs/common';
import { CheckoutIntentsService } from './checkout-intents.service';
import { CheckoutHoldsService } from './checkout-holds.service';
import { ClientsModule } from '../../common/clients/client.module';
import { DeliveryModule } from '../delivery/delivery.module';
import { CheckoutPricingService } from './checkout-pricing.service';
import { CheckoutOrdersService } from './checkout-orders.service';
import { CheckoutCancellationService } from './checkout-cancellation.service';
import { CheckoutRecoveryService } from './checkout-recovery.service';
import { CheckoutIssuesController } from './checkout-issues.controller';
import { CheckoutIssuesService } from './checkout-issues.service';
import { StorefrontDispatchController } from './storefront-dispatch.controller';
import { StorefrontDispatchService } from './storefront-dispatch.service';
import { CheckoutGuestAccessService } from './checkout-guest-access.service';
import { CheckoutPaymentPreparationService } from './checkout-payment-preparation.service';
import { CheckoutSandboxPaymentService } from './checkout-sandbox-payment.service';

// No public controller: a draft alone must never create an order or payment.
@Module({ imports: [ClientsModule, DeliveryModule], controllers: [CheckoutIssuesController, StorefrontDispatchController], providers: [CheckoutIntentsService, CheckoutHoldsService, CheckoutPricingService, CheckoutOrdersService, CheckoutCancellationService, CheckoutRecoveryService, CheckoutIssuesService, StorefrontDispatchService, CheckoutGuestAccessService, CheckoutPaymentPreparationService, CheckoutSandboxPaymentService], exports: [CheckoutIntentsService, CheckoutHoldsService, CheckoutPricingService, CheckoutOrdersService, CheckoutCancellationService] })
export class CheckoutModule {}
