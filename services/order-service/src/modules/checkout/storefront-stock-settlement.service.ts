import { BadRequestException, ConflictException, Injectable, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { z } from 'zod';
import { InventoryClientService } from '../../common/clients/inventory-client.service';
import { PrismaService } from '../../prisma/prisma.service';

const uuid = z.string().uuid();
/**
 * Unwired recovery primitive. Not a public/admin route or scheduled worker.
 * Claims remain disabled until cross-channel payment dedupe is complete.
 */
@Injectable()
export class StorefrontStockSettlementService {
  constructor(private readonly prisma: PrismaService, private readonly inventory: InventoryClientService) {}
  async settle(orderId: string) {
    if (!uuid.safeParse(orderId).success) throw new BadRequestException('Invalid order');
    const id = orderId.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<{ intentId: string; status: string; state: string; fullyPaid: boolean }[]>`
        SELECT s."intentId", o."status"::text AS "status", j."state",
          (o."total">0 AND COALESCE((SELECT SUM(p."amountApplied") FROM "order_payments" p WHERE p."orderId"=o."id"),0)>=o."total") AS "fullyPaid"
        FROM "storefront_stock_settlement_jobs" j JOIN "storefront_orders" s ON s."orderId"=j."orderId"
        JOIN "orders" o ON o."id"=j."orderId" JOIN "storefront_ipn_claims" c ON c."orderId"=o."id"
        WHERE o."id"=${id}::uuid AND o."branchId"='boutique' AND o."employeeId"='web-checkout' FOR UPDATE OF o, s, j`;
      const row = rows[0];
      if (!row) throw new NotFoundException('Settlement job not found');
      if (row.state === 'DONE' && row.status === 'COMPLETED' && row.fullyPaid) return { orderId: id, status: 'COMPLETED', alreadySettled: true };
      if (row.state !== 'PENDING' || row.status !== 'APPROVED' || !row.fullyPaid) throw new ConflictException('Order requires settlement review');
      const items = await tx.orderItem.findMany({ where: { orderId: id }, select: { variantId: true, quantity: true } });
      if (!items.length || items.some((item) => !item.variantId || !uuid.safeParse(item.variantId).success)) throw new ConflictException('Order items require settlement review');
      const result = await this.inventory.completeStorefrontBatch(row.intentId, items.map((item) => ({ variantId: item.variantId!, quantity: item.quantity })));
      if (result.batchId !== row.intentId || result.status !== 'COMPLETED' || typeof result.alreadyCompleted !== 'boolean') throw new ServiceUnavailableException('Invalid inventory settlement response');
      await tx.order.update({ where: { id }, data: { status: 'COMPLETED' } });
      await tx.orderApproval.create({ data: { orderId: id, approvedBy: 'web-settlement', previousStatus: 'APPROVED', newStatus: 'COMPLETED', reason: 'Verified storefront payment; whole-bag stock settled' } });
      await tx.$executeRaw`UPDATE "storefront_stock_settlement_jobs" SET "state"='DONE', "updatedAt"=clock_timestamp() WHERE "orderId"=${id}::uuid AND "state"='PENDING'`;
      return { orderId: id, status: 'COMPLETED', alreadySettled: false };
    }, { maxWait: 5000, timeout: 25000 });
  }
}
