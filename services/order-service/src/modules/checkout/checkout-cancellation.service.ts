import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { InventoryClientService } from '../../common/clients/inventory-client.service';
import { runSerializable } from '../../common/serializable-transaction.util';
import { PrismaService } from '../../prisma/prisma.service';

/** Internal-only, unpaid web orders. Does not provide a refund or public API. */
@Injectable()
export class CheckoutCancellationService {
  constructor(private readonly prisma: PrismaService, private readonly inventory: InventoryClientService) {}

  async cancel(orderId: string, reason: 'CUSTOMER' | 'HOLD_EXPIRED') {
    if (!z.string().uuid().safeParse(orderId).success || !['CUSTOMER', 'HOLD_EXPIRED'].includes(reason)) throw new BadRequestException('Invalid cancellation');
    const id = orderId.toLowerCase();
    const state = await runSerializable(this.prisma, async (tx) => {
      const rows = await tx.$queryRaw<{ intentId: string; status: string; employeeId: string; mpesaStkStatus: string | null; mpesaCheckoutRequestId: string | null; cancellationRequestedAt: Date | null; stockReleasedAt: Date | null; expired: boolean }[]>`
        SELECT s."intentId", o."status"::text AS "status", o."employeeId", o."mpesaStkStatus", o."mpesaCheckoutRequestId", s."cancellationRequestedAt", s."stockReleasedAt", (i."holdExpiresAt" <= clock_timestamp()) AS "expired"
        FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId" JOIN "storefront_checkout_intents" i ON i."id"=s."intentId"
        WHERE s."orderId"=${id}::uuid FOR UPDATE OF o, s`;
      const row = rows[0];
      if (!row) throw new NotFoundException('Storefront order not found');
      if (row.employeeId !== 'web-checkout') throw new ConflictException('Not a storefront order');
      if (row.cancellationRequestedAt && row.status === 'CANCELLED') return { intentId: row.intentId, released: !!row.stockReleasedAt };
      if (row.status !== 'PENDING' || row.mpesaStkStatus !== null || row.mpesaCheckoutRequestId !== null) throw new ConflictException('Order needs manual payment reconciliation');
      if (reason === 'HOLD_EXPIRED' && !row.expired) throw new ConflictException('Stock hold has not expired');
      if (await tx.orderPayment.count({ where: { orderId: id } })) throw new ConflictException('Paid orders cannot be cancelled');
      const prepared = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "storefront_payment_preparations" WHERE "orderId"=${id}::uuid AND "state" <> 'ABANDONED' LIMIT 1`;
      if (prepared.length) throw new ConflictException('Payment preparation must be resolved before cancellation');
      await tx.order.update({ where: { id }, data: { status: 'CANCELLED' } });
      await tx.orderApproval.create({ data: { orderId: id, approvedBy: 'web-checkout', previousStatus: 'PENDING', newStatus: 'CANCELLED', reason: reason === 'HOLD_EXPIRED' ? 'Unpaid storefront hold expired' : 'Unpaid storefront order cancelled' } });
      await tx.$executeRaw`UPDATE "storefront_orders" SET "cancellationRequestedAt"=clock_timestamp() WHERE "orderId"=${id}::uuid`;
      return { intentId: row.intentId, released: false };
    });
    if (!state.released) {
      // The cancellation has committed. A timeout or crash here must not
      // reopen the order: replaying the inventory batch release is idempotent.
      await this.inventory.cancelStorefrontBatch(state.intentId);
      await this.prisma.$executeRaw`UPDATE "storefront_orders" SET "stockReleasedAt"=COALESCE("stockReleasedAt", clock_timestamp()) WHERE "orderId"=${id}::uuid AND "cancellationRequestedAt" IS NOT NULL`;
    }
    return { orderId: id, status: 'CANCELLED', stockReleased: true };
  }

  /** Find durable work for an operator/recovery worker; no silent background action. */
  async pendingReleases() {
    return this.prisma.$queryRaw<{ orderId: string }[]>`SELECT "orderId" FROM "storefront_orders" WHERE "cancellationRequestedAt" IS NOT NULL AND "stockReleasedAt" IS NULL ORDER BY "cancellationRequestedAt" LIMIT 100`;
  }
}
