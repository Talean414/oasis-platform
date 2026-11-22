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
import { MpesaClientService } from '../../../common/clients/mpesa-client.service';
import { OrdersService } from '../../orders/services/orders.service';
import { runSerializable } from '../../../common/serializable-transaction.util';
import { canActOnOrderBranch, paidCents } from '../../../common/order-payments';
import { normalizeKenyanPhone, parseStkCallback } from '../../../common/mpesa';
import { toCents } from '../../../common/order-totals';

export interface InitiateStkInput {
  phone: string;
  recordedBy: string;
  requestingUserRole?: string;
  requestingUserBranchId?: string;
}

/**
 * M-Pesa STK push for the till (Step 4, D9). Money is only ever recorded
 * after the callback is verified against the Daraja query endpoint — a
 * forged or stale callback cannot mark an order paid.
 */
@Injectable()
export class MpesaPaymentsService {
  constructor(
    @InjectPinoLogger(MpesaPaymentsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly mpesaClient: MpesaClientService,
    private readonly ordersService: OrdersService,
  ) {}

  async initiateStkPush(orderId: string, input: InitiateStkInput) {
    let phone: string;
    try {
      phone = normalizeKenyanPhone(input.phone);
    } catch (err) {
      throw new BadRequestException((err as Error).message);
    }

    const { configured, missing } = this.mpesaClient.isConfigured();
    if (!configured) {
      throw new ServiceUnavailableException(
        `M-Pesa is not configured on this server — missing: ${missing.join(', ')}. No prompt was sent.`,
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

    // The Daraja call is deliberately outside the transaction — never hold a
    // DB transaction open across a network call to Safaricom.
    const accountReference = `OAS-${orderId.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
    const push = await this.mpesaClient.stkPush({
      phone,
      amountKes: ctx.amountKes,
      accountReference,
      transactionDesc: 'Oasis supermarket',
    });

    // Compare-and-set: if the order already reached SUCCESS from an earlier
    // callback, do not resurrect a prompt. If anything changed under us, the
    // payment still went out — record the ids loudly for support.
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
        recordedBy: input.recordedBy,
      },
      'M-Pesa STK prompt sent',
    );

    return {
      checkoutRequestId: push.checkoutRequestId,
      customerMessage: push.customerMessage,
      amountKes: ctx.amountKes,
    };
  }

  /**
   * Daraja calls this. Always acks 200 for well-formed input — a non-200 makes
   * Safaricom retry, which we want only when we know nothing was processed.
   */
  async handleStkCallback(body: unknown): Promise<{ acknowledged: true; recorded: boolean; reason?: string }> {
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
      // Duplicate delivery — Daraja retries. Money is already recorded.
      return { acknowledged: true, recorded: false, reason: 'already_recorded' };
    }

    // Verify against the query endpoint before trusting any part of the
    // callback. Without this, anyone who can reach the callback URL could
    // forge a payment.
    let verification: { responseCode: string; resultCode: string; resultDesc: string };
    try {
      verification = await this.mpesaClient.queryStkPush(parsed.checkoutRequestId);
    } catch (err) {
      // Ack the callback but change nothing. The order stays PENDING; the
      // cashier sees the payment land or not land, and support can query the
      // checkout id by hand.
      this.logger.error(
        {
          event: 'mpesa.callback_verify_failed',
          orderId: order.id,
          checkoutRequestId: parsed.checkoutRequestId,
          error: (err as Error)?.message,
        },
        'M-Pesa callback could not be verified — leaving the sale PENDING',
      );
      return { acknowledged: true, recorded: false, reason: 'verification_unavailable' };
    }

    const verified =
      verification.responseCode === '0' && verification.resultCode !== '' ? verification : null;

    if (verified && verified.resultCode === '0' && parsed.resultCode === 0) {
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
          mpesaStkResultDesc: parsed.resultDesc || verification.resultDesc || 'Success',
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
        'M-Pesa payment verified and recorded',
      );
      return { acknowledged: true, recorded: true };
    }

    // Verified non-zero (or unresolvable) outcome — record the failure state.
    const resultCode = Number.isFinite(Number(verification.resultCode))
      ? Number(verification.resultCode)
      : parsed.resultCode;
    const cancelled = resultCode === 1032;
    await this.prisma.order.updateMany({
      where: { id: order.id, mpesaStkStatus: 'PENDING' },
      data: {
        mpesaStkStatus: cancelled ? 'CANCELLED' : 'FAILED',
        mpesaStkResultCode: resultCode,
        mpesaStkResultDesc:
          verification.resultDesc || parsed.resultDesc || 'Payment was not completed',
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
}
