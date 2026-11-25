import { BadRequestException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import { KcbMpesaClientService } from '../../common/clients/kcb-mpesa-client.service';
import { normalizeKenyanPhone } from '../../common/mpesa';
import { PrismaService } from '../../prisma/prisma.service';
import { CheckoutPaymentPreparationService } from './checkout-payment-preparation.service';

/**
 * Internal sandbox-only sender, not a public endpoint and not a payment
 * settlement. A claimed send is never retried, even when KCB or persistence
 * fails. Unsigned callbacks and IPNs are not assumed to identify one payment.
 */
@Injectable()
export class CheckoutSandboxPaymentService {
  constructor(private readonly prisma: PrismaService, private readonly preparations: CheckoutPaymentPreparationService, private readonly kcb: KcbMpesaClientService) {}

  async send(intentId: string, secret: unknown, requestKey: string, phoneInput: unknown) {
    if (typeof phoneInput !== 'string' || phoneInput.length > 25) throw new BadRequestException('Invalid phone');
    let phone: string;
    try { phone = normalizeKenyanPhone(phoneInput); } catch { throw new BadRequestException('Invalid phone'); }
    this.kcb.assertCheckoutSandboxConfigured();
    const claim = await this.preparations.claimForPotentialSend(intentId, secret, requestKey);
    if (!claim.claimed) return { state: claim.state, sentNow: false, reconciliationRequired: true };
    const preparationId = claim.preparationId!;
    const reference = `OAS-${preparationId.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
    try {
      // Persist reference and phone before touching the network. A uniqueness
      // collision fails closed rather than creating ambiguous routing evidence.
      const reserved = await this.prisma.$queryRaw<{ id: string }[]>`UPDATE "storefront_payment_preparations" SET "providerOrderReference"=${reference}, "providerPhone"=${phone}, "updatedAt"=clock_timestamp() WHERE "id"=${preparationId}::uuid AND "state"='SENDING' AND "providerOrderReference" IS NULL RETURNING "id"`;
      if (reserved.length !== 1) throw new Error('Claim no longer available');
      const result = await this.kcb.sandboxCheckoutStkPush({ phoneNumber: phone, amountKes: claim.promptKes!, orderReference: reference, description: reference });
      if (!result.checkoutRequestId || result.checkoutRequestId.length > 200 || (result.merchantRequestId !== null && result.merchantRequestId.length > 200)) throw new Error('Invalid provider response');
      const saved = await this.prisma.$queryRaw<{ id: string }[]>`UPDATE "storefront_payment_preparations" SET "state"='UNKNOWN', "providerCheckoutRequestId"=${result.checkoutRequestId}, "providerMerchantRequestId"=${result.merchantRequestId}, "updatedAt"=clock_timestamp() WHERE "id"=${preparationId}::uuid AND "state" IN ('SENDING','UNKNOWN') RETURNING "id"`;
      if (saved.length !== 1) throw new Error('Attempt could not be saved');
      return { state: 'UNKNOWN', sentNow: true, reconciliationRequired: true };
    } catch {
      // A network timeout or database error can occur after KCB accepted the
      // prompt. Never clear the claim, resend, cancel or credit automatically.
      try { await this.prisma.$executeRaw`UPDATE "storefront_payment_preparations" SET "state"='UNKNOWN', "updatedAt"=clock_timestamp() WHERE "id"=${preparationId}::uuid AND "state"='SENDING'`; } catch { /* stale-claim worker retries */ }
      throw new ServiceUnavailableException('Sandbox payment outcome is uncertain; do not retry or take another payment until reconciled');
    }
  }
}
