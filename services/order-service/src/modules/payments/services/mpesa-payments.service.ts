import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';

import { PrismaService } from '../../../prisma/prisma.service';
import { KcbMpesaClientService } from '../../../common/clients/kcb-mpesa-client.service';
import { OrdersService } from '../../orders/services/orders.service';
import { runSerializable } from '../../../common/serializable-transaction.util';
import { canActOnOrderBranch, paidCents } from '../../../common/order-payments';
import { normalizeKenyanPhone, parseIpn, parseStkCallback } from '../../../common/mpesa';
import {
  accountAcknowledgement,
  detectIpnKind,
  ipnTransactionReference,
  tillAcknowledgement,
  verifyKcbSignature,
} from '../../../common/kcb-ipn';
import { toCents } from '../../../common/order-totals';
import { IpnInboxService } from './ipn-inbox.service';
import { StkObservationsService } from './stk-observations.service';

export interface InitiateStkInput {
  phone: string;
  recordedBy: string;
  requestingUserRole?: string;
  requestingUserBranchId?: string;
}

/**
 * M-Pesa via KCB Buni (Step 4, D9: KCB Paybill 522522 + Oasis's KCB account).
 *
 * Confirmation model: Buni gives us no documented status-query endpoint for
 * STK push, so the async callback is the only signal. In tolerant mode
 * (default) the callback records the payment and we log
 * `mpesa.callback_unverified` loudly for statement reconciliation. In strict
 * mode (KCB_CALLBACK_STRICT=true) nothing is recorded from the callback and
 * the sale stays PENDING until an admin reconciles — use strict mode until
 * the pilot proves the callback path end to end.
 *
 * Idempotency: an order only ever records ONE MPESA payment per checkout
 * request id, and a duplicate callback for a completed prompt is a no-op.
 */
@Injectable()
export class MpesaPaymentsService {
  constructor(
    @InjectPinoLogger(MpesaPaymentsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly kcbClient: KcbMpesaClientService,
    private readonly ordersService: OrdersService,
    private readonly ipnInbox: IpnInboxService,
  ) {}

  async initiateStkPush(orderId: string, input: InitiateStkInput) {
    let phone: string;
    try {
      phone = normalizeKenyanPhone(input.phone);
    } catch (err) {
      throw new BadRequestException((err as Error).message);
    }

    const { configured, missing } = this.kcbClient.isConfigured();
    if (!configured) {
      throw new ServiceUnavailableException(
        `KCB M-Pesa is not configured on this server — missing: ${missing.join(', ')}. No prompt was sent.`,
      );
    }

    const ctx = await runSerializable(this.prisma, async (tx) => {
      const order = await tx.order.findUnique({ where: { id: orderId } });
      if (!order) {
        throw new NotFoundException(`Order ${orderId} not found`);
      }
      // The storefront has no payment/expiry coordination yet. Do not send a
      // real prompt through the generic till flow for an internal web order.
      if (order.employeeId === 'web-checkout') throw new ConflictException('Storefront payment is not available yet');
      if (
        !canActOnOrderBranch(order.branchId, input.requestingUserRole, input.requestingUserBranchId)
      ) {
        throw new ForbiddenException('Cannot take payment on an order belonging to another branch');
      }
      if (order.status !== 'PENDING' && order.status !== 'ON_HOLD') {
        throw new ConflictException(
          `M-Pesa payments can only be taken on pending or on-hold orders. This order is ${order.status}.`,
        );
      }

      // Same rule as cash: a discount waiting for approval would change the
      // total, so payment waits for the decision.
      const waiting = await tx.orderDiscount.findFirst({
        where: { orderId: order.id, status: 'PENDING' },
      });
      if (waiting) {
        throw new ConflictException(
          'A discount on this sale is waiting for manager approval. Payment can be taken once it is decided.',
        );
      }

      const totalCents = toCents(order.total.toString());
      const alreadyPaidCents = await paidCents(tx, order.id);
      const balanceCents = totalCents - alreadyPaidCents;
      if (balanceCents <= 0) {
        throw new ConflictException('This order is already fully paid.');
      }
      if (order.mpesaStkStatus !== null || order.mpesaCheckoutRequestId !== null) {
        throw new ConflictException('An M-Pesa attempt already exists; reconcile it before taking another payment or sending another prompt.');
      }

      const amountKes = Math.ceil(balanceCents / 100);
      if (balanceCents % 100 !== 0) {
        this.logger.warn(
          { event: 'mpesa.round_up', orderId: order.id, balanceCents, amountKes },
          'Order balance has cents — M-Pesa prompt was rounded up to whole KES',
        );
      }
      // Durable claim before the network call. Concurrent requests serialize
      // on the order, and a crash leaves a visible, non-retryable state.
      await tx.order.update({ where: { id: order.id }, data: { mpesaPhone: phone, mpesaStkStatus: 'SENDING', mpesaStkResultCode: null, mpesaStkResultDesc: null } });
      return { amountKes, branchId: order.branchId };
    });

    // The Buni call is deliberately outside the transaction — never hold a
    // DB transaction open across a network call.
    const orderReference = `OAS-${orderId.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
    let push: Awaited<ReturnType<KcbMpesaClientService['stkPush']>>;
    try {
      push = await this.kcbClient.stkPush({ phoneNumber: phone, amountKes: ctx.amountKes, orderReference, description: orderReference });
      const updated = await this.prisma.order.updateMany({
        where: { id: orderId, mpesaStkStatus: 'SENDING', mpesaCheckoutRequestId: null },
        data: { mpesaMerchantRequestId: push.merchantRequestId, mpesaCheckoutRequestId: push.checkoutRequestId, mpesaStkStatus: 'PENDING' },
      });
      if (updated.count !== 1) throw new Error('Could not link prompt');
    } catch {
      // A network or persistence error may occur after provider acceptance.
      try { await this.prisma.order.updateMany({ where: { id: orderId, mpesaStkStatus: 'SENDING' }, data: { mpesaStkStatus: 'UNKNOWN' } }); } catch { /* SENDING remains non-retryable */ }
      this.logger.error({ event: 'mpesa.send_unknown', orderId }, 'Prompt outcome uncertain; reconcile before any further payment');
      throw new ServiceUnavailableException('M-Pesa outcome is uncertain. Do not retry or take another payment; ask an admin to reconcile.');
    }

    this.logger.info(
      {
        event: 'mpesa.stk_initiated',
        orderId,
        branchId: ctx.branchId,
        amountKes: ctx.amountKes,
        phone,
        checkoutRequestId: push.checkoutRequestId,
        invoiceNumber: push.invoiceNumber,
        recordedBy: input.recordedBy,
      },
      'M-Pesa STK prompt sent (KCB Buni)',
    );

    return {
      checkoutRequestId: push.checkoutRequestId,
      customerMessage: push.customerMessage,
      amountKes: ctx.amountKes,
    };
  }

  /**
   * Buni calls this with no auth. We never trust the body: in strict mode we
   * record nothing without independent verification; in tolerant mode we
   * record (money capped at the balance, idempotent) but log
   * `mpesa.callback_unverified` at error level with every identifier so the
   * till team can reconcile against the KCB statement.
   */
  async handleStkCallback(
    body: unknown,
    token?: string,
  ): Promise<{ acknowledged: true; recorded: boolean; reason?: string }> {
    // This route is UNSIGNED by design (Daraja-shaped result). The capability
    // token — appended to the callbackUrl at initiation when configured — is
    // the only thing standing between the internet and the till's payment
    // flow. Anyone who knows the URL but not the token is ignored, loudly.
    const expectedToken = this.kcbClient.getStkCallbackToken();
    if (expectedToken && token !== expectedToken) {
      this.logger.error(
        { event: 'mpesa.callback_bad_token' },
        'STK callback rejected — capability token missing or wrong (or replay of an old URL)',
      );
      return { acknowledged: true, recorded: false, reason: 'bad_token' };
    }

    const parsed = parseStkCallback(body);
    if (!parsed) {
      this.logger.warn({ event: 'mpesa.callback_malformed' }, 'Ignoring malformed M-Pesa callback body');
      return { acknowledged: true, recorded: false, reason: 'malformed' };
    }

    // Save before lookup: a callback may arrive while the initiating request
    // is still waiting for KCB's response. A token gates intake but does NOT
    // authenticate the payment. Storage errors fail the request for retry.
    if (expectedToken) await new StkObservationsService(this.prisma).record(parsed);
    const order = await this.prisma.order.findUnique({
      where: { mpesaCheckoutRequestId: parsed.checkoutRequestId },
    });
    if (!order) {
      this.logger.warn(
        { event: 'mpesa.callback_unknown_order', checkoutRequestId: parsed.checkoutRequestId },
        'M-Pesa callback has no linked till order; token-gated observations may be available for reconciliation',
      );
      return { acknowledged: true, recorded: false, reason: 'unknown_checkout' };
    }
    if (order.mpesaStkStatus === 'SUCCESS') {
      // Duplicate delivery. Money is already recorded; stay idempotent.
      return { acknowledged: true, recorded: false, reason: 'already_recorded' };
    }

    const strict = this.kcbClient.callbackMode() === 'strict';
    const failureCallback = parsed.resultCode !== 0;

    if (strict || failureCallback) {
      // Strict mode: a bare callback proves nothing. Leave the sale PENDING;
      // an admin reconciles against the KCB statement, then completes the
      // payment by hand (or flips KCB_CALLBACK_STRICT off for the pilot).
      this.logger.error(
        {
          event: 'mpesa.callback_strict_ignored',
          orderId: order.id,
          checkoutRequestId: parsed.checkoutRequestId,
          amountKes: parsed.metadata.amountKes,
          receiptNumber: parsed.metadata.receiptNumber,
        },
        'Unsigned callback requires reconciliation against the KCB statement before completing this sale.',
      );
      await this.prisma.order.update({
        where: { id: order.id },
        data: {
          mpesaStkResultCode: parsed.resultCode,
          mpesaStkResultDesc: `UNVERIFIED: ${parsed.resultDesc}`,
        },
      });
      return { acknowledged: true, recorded: false, reason: 'verification_required' };
    }

    if (!failureCallback) {
      this.logger.error(
        {
          event: 'mpesa.callback_unverified',
          orderId: order.id,
          checkoutRequestId: parsed.checkoutRequestId,
          amountKes: parsed.metadata.amountKes,
          receiptNumber: parsed.metadata.receiptNumber,
          phone: parsed.metadata.phoneNumber,
        },
        'TOLERANT mode — recording an unverified callback. Reconcile against the KCB statement.',
      );

      const tenderedCents =
        parsed.metadata.amountKes !== undefined && Number.isFinite(parsed.metadata.amountKes)
          ? Math.round(parsed.metadata.amountKes * 100)
          : toCents(order.total.toString());

      await this.ordersService.recordTender(order.id, {
        method: 'MPESA',
        tenderedCents,
        recordedBy: 'mpesa-stk',
        allowChange: false,
        systemAction: true,
      });

      await this.prisma.order.update({
        where: { id: order.id },
        data: {
          mpesaStkStatus: 'SUCCESS',
          mpesaStkResultCode: 0,
          mpesaStkResultDesc: parsed.resultDesc || 'Success',
        },
      });
      this.logger.info(
        {
          event: 'mpesa.payment_recorded',
          orderId: order.id,
          checkoutRequestId: parsed.checkoutRequestId,
          receiptNumber: parsed.metadata.receiptNumber,
          amountKes: tenderedCents / 100,
        },
        'M-Pesa payment recorded (KCB Buni callback)',
      );
      return { acknowledged: true, recorded: true };
    }

    return { acknowledged: true, recorded: false, reason: 'verification_required' };
  }

  /**
   * IPN — customer pays the Paybill directly (no STK prompt). SIGNED by KCB:
   * RSA-SHA256 over the raw body, base64, in the `Signature` header — verified
   * against the PEM KCB issued (KCB_IPN_PUBLIC_KEY) when configured.
   *
   * Log-only for now: auto-crediting an order from an IPN needs a dedupe
   * store and an owner decision on the account-reference convention. See
   * docs/BLUEPRINT-boutique-vision.md D9.
   *
   * Kind handling (Buni sends one of three envelopes):
   *  - validation: unsigned route that asks us to APPROVE a direct debit.
   *    We refuse — responding zero would let arbitrary debits through.
   *  - till:       ack echoes header.messageID/originatorConversationID.
   *  - account:    ack { transactionID, statusCode, statusMessage }.
   */
  async handleIpn(input: {
    rawBody?: Buffer;
    signature?: string;
    body: unknown;
  }): Promise<Record<string, unknown>> {
    const body = input.body as any;
    const kind = detectIpnKind(body);
    const transactionId = ipnTransactionReference(kind, body) ?? '';

    const publicKey = this.kcbClient.getIpnPublicKey();
    let signatureValid = false;
    if (publicKey && input.rawBody) {
      signatureValid = verifyKcbSignature(input.rawBody, input.signature, publicKey);
    }

    if (publicKey && !signatureValid) {
      // A bad signature means someone other than KCB sent this (or the wrong
      // PEM is configured). Ack non-zero so KCB retries; record nothing.
      this.logger.error(
        { event: 'mpesa.ipn_bad_signature', kind, transactionReference: transactionId },
        'IPN rejected — signature did not verify against KCB_IPN_PUBLIC_KEY',
      );
      return kind === 'till'
        ? tillAcknowledgement(body, transactionId, '1', 'Invalid signature')
        : accountAcknowledgement(transactionId, 1, 'Invalid signature');
    }
    if (!publicKey) {
      // No key configured: we cannot authenticate the sender. Still log
      // everything (the pilot needs the visibility), but say so at error
      // level — and never let this mode move money.
      this.logger.error(
        { event: 'mpesa.ipn_unverified', kind, transactionReference: transactionId },
        'KCB_IPN_PUBLIC_KEY is not set — IPN accepted WITHOUT verification. Set it from the Buni integration pack.',
      );
    }

    const ipn = parseIpn(body);

    if (kind === 'validation') {
      // The one unsigned route. Refusing is deliberate: a zero here would
      // let anyone pull arbitrary debits against the account.
      this.logger.warn(
        { event: 'mpesa.ipn_validation_refused', customerReference: ipn.customerReference },
        'IPN validation request refused — this integration does not approve direct debits',
      );
      return accountAcknowledgement(transactionId, 1, 'Validation not supported');
    }

    // Only a signature-verified account notification enters the intake ledger.
    // This is not yet claimable: cross-channel reconciliation and atomic
    // claim/tender still need to be implemented before money can move.
    if (kind === 'account' && signatureValid && input.rawBody) {
      try {
        await this.ipnInbox.recordVerifiedAccount(input.rawBody);
      } catch (err) {
        this.logger.error({ event: 'mpesa.ipn_intake_failed', transactionReference: transactionId, error: (err as Error).message }, 'Verified IPN could not be safely stored');
        return accountAcknowledgement(transactionId, 1, 'Notification could not be recorded');
      }
    }

    this.logger.info(
      {
        event: 'mpesa.ipn_received',
        kind,
        signatureVerified: publicKey ? signatureValid : false,
        transactionReference: ipn.transactionReference ?? transactionId,
        transactionAmount: ipn.transactionAmount,
        customerReference: ipn.customerReference,
        customerName: ipn.customerName,
        customerMobileNumber: ipn.customerMobileNumber,
        timestamp: ipn.timestamp,
      },
      'KCB IPN received — never auto-credited; verified account notifications are stored for reconciliation',
    );

    return kind === 'till'
      ? tillAcknowledgement(body, transactionId, '0', 'Success')
      : accountAcknowledgement(transactionId, 0, 'Notification received');
  }
}
