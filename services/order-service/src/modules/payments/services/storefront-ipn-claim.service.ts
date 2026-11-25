import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../../prisma/prisma.service';
import { runSerializable } from '../../../common/serializable-transaction.util';
import { parseKesToCents } from '../../../common/cash-tender';
import { centsToDecimal } from '../../../common/order-totals';
import { ProviderLedgerService } from './provider-ledger.service';

const uuid = z.string().uuid();
const actorSchema = z.string().trim().min(1).max(200);

/**
 * UNWIRED transaction primitive, for testing only. Do not expose or register
 * until all STK and IPN channels share a provider-transaction dedupe ledger,
 * verified identity/branch authorization, and stock-settlement recovery.
 * STK payments recorded by the legacy till currently have no unique provider
 * receipt reference; this service alone cannot prevent cross-channel credit.
 */
@Injectable()
export class StorefrontIpnClaimService {
  constructor(private readonly prisma: PrismaService, private readonly ledger: ProviderLedgerService) {}

  async claim(inboxId: string, orderId: string, actor: string) {
    const actorResult = actorSchema.safeParse(actor);
    if (!uuid.safeParse(inboxId).success || !uuid.safeParse(orderId).success || !actorResult.success) throw new BadRequestException('Invalid payment claim');
    const iid = inboxId.toLowerCase(); const oid = orderId.toLowerCase();
    return runSerializable(this.prisma, async (tx) => {
      // Always lock order before inbox; cancellation and payment preparation
      // serialize on this same row. Unknown or in-flight prompts are refused.
      const orders = await tx.$queryRaw<{ status: string; total: string; mpesaStkStatus: string | null; mpesaCheckoutRequestId: string | null }[]>`
        SELECT o."status"::text AS "status", o."total"::text AS "total", o."mpesaStkStatus", o."mpesaCheckoutRequestId" FROM "orders" o JOIN "storefront_orders" s ON s."orderId"=o."id"
        WHERE o."id"=${oid}::uuid AND o."branchId"='boutique' AND o."employeeId"='web-checkout' FOR UPDATE OF o, s`;
      if (!orders.length) throw new NotFoundException('Order not found');
      const inbox = await tx.$queryRaw<{ id: string; amountCents: bigint; transactionReference: string }[]>`SELECT "id", "amountCents", "transactionReference" FROM "mpesa_ipn_inbox" WHERE "id"=${iid}::uuid FOR UPDATE`;
      if (!inbox.length) throw new NotFoundException('Verified payment not found');
      const prior = await tx.$queryRaw<{ orderId: string; paymentId: string }[]>`SELECT "orderId", "paymentId" FROM "storefront_ipn_claims" WHERE "inboxId"=${iid}::uuid`;
      if (prior.length) {
        if (prior[0].orderId !== oid) throw new ConflictException('Payment already claimed');
        // Never silently accept or backfill an old claim with missing linkage.
        const links = await tx.$queryRaw<{ paymentId: string }[]>`SELECT a."paymentId" FROM "mpesa_provider_allocations" a JOIN "mpesa_provider_transactions" t ON t."id"=a."transactionId" JOIN "mpesa_provider_observations" v ON v."transactionId"=t."id" WHERE a."paymentId"=${prior[0].paymentId}::uuid AND t."providerReference"=${inbox[0].transactionReference} AND t."amountCents"=${inbox[0].amountCents}::bigint AND v."channel"='SIGNED_IPN' AND v."eventKey"=${iid}`;
        if (links.length !== 1) throw new ConflictException('Existing claim requires provider reconciliation');
        return { orderId: oid, paymentId: prior[0].paymentId, alreadyClaimed: true, stockSettlement: 'PENDING_OR_DONE' };
      }
      const order = orders[0];
      if (order.status !== 'PENDING' || order.mpesaStkStatus !== null || order.mpesaCheckoutRequestId !== null) throw new ConflictException('Order requires manual payment reconciliation');
      if (await tx.orderPayment.count({ where: { orderId: oid } })) throw new ConflictException('Order has existing payments');
      const attempts = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "storefront_payment_preparations" WHERE "orderId"=${oid}::uuid AND "state" <> 'ABANDONED' LIMIT 1`;
      if (attempts.length) throw new ConflictException('Order has an unresolved payment preparation');
      const discount = await tx.orderDiscount.count({ where: { orderId: oid } });
      if (discount) throw new ConflictException('Order discounts require reconciliation');
      let totalCents: number;
      try { totalCents = parseKesToCents(order.total); } catch { throw new ConflictException('Order total is invalid'); }
      // Only exact direct payments are supported. Do not issue change/refunds,
      // silently consume partial payments, or credit an excess.
      if (inbox[0].amountCents !== BigInt(totalCents)) throw new ConflictException('Payment amount does not exactly match the order');
      // The inbox is populated only by verified IPN intake. The caller must
      // still establish attribution and all-channel dedupe before exposure.
      const observed = await this.ledger.observe(tx, { providerReference: inbox[0].transactionReference, eventKey: iid, channel: 'SIGNED_IPN', amountCents: totalCents });
      const payment = await tx.orderPayment.create({ data: { orderId: oid, method: 'MPESA', amountTendered: centsToDecimal(totalCents), amountApplied: centsToDecimal(totalCents), changeGiven: '0.00', recordedBy: actorResult.data } });
      await this.ledger.allocate(tx, observed.transactionId, payment.id);
      await tx.order.update({ where: { id: oid }, data: { status: 'APPROVED' } });
      await tx.orderApproval.create({ data: { orderId: oid, approvedBy: actorResult.data, previousStatus: 'PENDING', newStatus: 'APPROVED', reason: 'Verified direct payment claimed; stock settlement pending' } });
      await tx.$executeRaw`INSERT INTO "storefront_ipn_claims" ("inboxId", "orderId", "paymentId", "claimedBy") VALUES (${iid}::uuid, ${oid}::uuid, ${payment.id}::uuid, ${actorResult.data})`;
      await tx.$executeRaw`INSERT INTO "storefront_stock_settlement_jobs" ("orderId") VALUES (${oid}::uuid)`;
      return { orderId: oid, paymentId: payment.id, alreadyClaimed: false, stockSettlement: 'PENDING' };
    });
  }
}
