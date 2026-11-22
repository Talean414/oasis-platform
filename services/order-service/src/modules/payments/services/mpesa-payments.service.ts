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
import { toCents } from '../../../common/order-totals';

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
      if (order.mpesaStkStatus === 'PENDING') {
        throw new ConflictException(
          'An M-Pesa prompt is already in flight for this sale. Ask the customer to enter their PIN, or wait a minute and try again.',
        );
      }

      const amountKes = Math.ceil(balanceCents / 100);
      if (balanceCents % 100 !== 0) {
        this.logger.warn(
          { event: 'mpesa.round_up', orderId: order.id, balanceCents, amountKes },
          'Order balance has cents — M-Pesa prompt was rounded up to whole KES',
        );
      }
      return { amountKes, branchId: order.branchId };
    });

    // The Buni call is deliberately outside the transaction — never hold a
    // DB transaction open across a network call.
    const orderReference = `OAS-${orderId.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
    const push = await this.kcbClient.stkPush({
      phoneNumber: phone,
      amountKes: ctx.amountKes,
      orderReference,
      description: `Oasis ${orderReference}`,
    });

    // Compare-and-set: never resurrect an order that already reached SUCCESS
    // from an earlier callback. If anything moved under us, the payment still
    // went out — record loudly for support.
    const updated = await this.prisma.order.updateMany({
      where: {
        id: orderId,
        OR: [{ mpesaStkStatus: null }, { mpesaStkStatus: { in: ['FAILED', 'CANCELLED'] } }],
      },
      data: {
        mpesaPhone: phone,
        mpesaMerchantRequestId: push.merchantRequestId,
        mpesaCheckoutRequestId: push.checkoutRequestId,
        mpesaStkStatus: 'PENDING',
        mpesaStkResultCode: null,
        mpesaStkResultDesc: null,
      },
    });

    if (updated.count !== 1) {
      this.logger.error(
        {
          event: 'mpesa.persist_race',
          orderId,
          checkoutRequestId: push.checkoutRequestId,
          invoiceNumber: push.invoiceNumber,
        },
        'M-Pesa prompt was sent but the order had already changed — checkout id recorded nowhere. ' +
          'The money will land on the paybill; reconcile manually. Do NOT take another payment for this sale.',
      );
      throw new ServiceUnavailableException(
        'The prompt was sent but could not be linked to this sale. Ask an admin to check the order logs ' +
          `before taking any other payment. Checkout request id: ${push.checkoutRequestId}.`,
      );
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
  ): Promise<{ acknowledged: true; recorded: boolean; reason?: string }> {
    const parsed = parseStkCallback(body);
    if (!parsed) {
      this.logger.warn({ event: 'mpesa.callback_malformed' }, 'Ignoring malformed M-Pesa callback body');
      return { acknowledged: true, recorded: false, reason: 'malformed' };
    }

    const order = await this.prisma.order.findUnique({
      where: { mpesaCheckoutRequestId: parsed.checkoutRequestId },
    });
    if (!order) {
      this.logger.warn(
        { event: 'mpesa.callback_unknown_order', checkoutRequestId: parsed.checkoutRequestId },
        'M-Pesa callback for an unknown checkout request id — ignoring',
      );
      return { acknowledged: true, recorded: false, reason: 'unknown_checkout' };
    }
    if (order.mpesaStkStatus === 'SUCCESS') {
      // Duplicate delivery. Money is already recorded; stay idempotent.
      return { acknowledged: true, recorded: false, reason: 'already_recorded' };
    }

    const strict = this.kcbClient.callbackMode() === 'strict';
    const failureCallback = parsed.resultCode !== 0;

    if (!failureCallback && strict) {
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
        'STRICT mode — callback not recorded. Reconcile against the KCB statement before completing this sale.',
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

    // Verified-shape failure callback (1032 = cancelled by user). No money
    // moved — record the outcome against the order.
    const resultCode = parsed.resultCode;
    const cancelled = resultCode === 1032;
    await this.prisma.order.updateMany({
      where: { id: order.id, mpesaStkStatus: 'PENDING' },
      data: {
        mpesaStkStatus: cancelled ? 'CANCELLED' : 'FAILED',
        mpesaStkResultCode: resultCode,
        mpesaStkResultDesc: parsed.resultDesc || 'Payment was not completed',
      },
    });
    this.logger.info(
      {
        event: 'mpesa.payment_not_completed',
        orderId: order.id,
        checkoutRequestId: parsed.checkoutRequestId,
        resultCode,
        cancelled,
      },
      'M-Pesa prompt ended without payment',
    );
    return { acknowledged: true, recorded: false, reason: cancelled ? 'cancelled' : 'not_completed' };
  }

  /**
   * IPN — customer pays the Paybill directly (no STK prompt). Buni expects a
   * specific ack shape. Log-only for now: auto-crediting an order from an
   * unverifiable IPN needs a dedupe store and an owner decision on the
   * account-reference convention. See docs/BLUEPRINT-boutique-vision.md D9.
   */
  async handleIpn(body: unknown): Promise<{ transactionID: string; statusCode: number; statusMessage: string }> {
    const ipn = parseIpn(body);
    this.logger.info(
      {
        event: 'mpesa.ipn_received',
        transactionReference: ipn.transactionReference,
        transactionAmount: ipn.transactionAmount,
        customerReference: ipn.customerReference,
        customerName: ipn.customerName,
        customerMobileNumber: ipn.customerMobileNumber,
        timestamp: ipn.timestamp,
      },
      'KCB IPN received — not auto-credited (log-only until D9 IPN semantics are decided)',
    );
    return {
      transactionID: ipn.transactionReference ?? '',
      statusCode: 0,
      statusMessage: 'Notification received',
    };
  }
}
