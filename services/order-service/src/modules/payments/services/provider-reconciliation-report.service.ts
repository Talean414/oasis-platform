import { BadRequestException, Injectable } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../../prisma/prisma.service';

const inputSchema = z.object({
  branchId: z.string().min(1).max(100).refine((s) => s === s.trim() && !/[\u0000-\u001f\u007f]/.test(s)),
  afterPaymentId: z.string().uuid().optional(),
  limit: z.number().int().min(1).max(100).default(50),
}).strict();

/**
 * Read-only report. Callers must authorize the branch before invoking it. It deliberately makes no match, verifies
 * no payment and discloses no phone, provider reference or callback body.
 * Results are a live scan, not a reconciliation snapshot; repeat from the
 * beginning after writes stop before relying on completeness.
 */
@Injectable()
export class ProviderReconciliationReportService {
  constructor(private readonly prisma: PrismaService) {}

  async listUnresolvedPrompts(input: unknown) {
    const parsed = inputSchema.omit({ afterPaymentId: true }).extend({ afterOrderId: z.string().uuid().optional() }).safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid reconciliation report request');
    const { branchId, limit } = parsed.data;
    const after = parsed.data.afterOrderId?.toLowerCase() ?? null;
    const rows = await this.prisma.$queryRaw<{ orderId: string; status: string; mpesaStkStatus: string; mpesaCheckoutRequestId: string | null; updatedAt: Date; total: string }[]>`
      SELECT o."id" AS "orderId", o."status"::text AS "status", o."mpesaStkStatus", o."mpesaCheckoutRequestId", o."updatedAt", o."total"::text AS "total"
      FROM "orders" o WHERE o."branchId"=${branchId} AND o."employeeId" <> 'web-checkout' AND o."mpesaStkStatus" IN ('SENDING', 'PENDING', 'UNKNOWN', 'FAILED', 'CANCELLED')
        AND (${after}::uuid IS NULL OR o."id" > ${after}::uuid) ORDER BY o."id" LIMIT ${limit + 1}`;
    const items = rows.slice(0, limit);
    return { items, nextOrderId: rows.length > limit ? items[items.length - 1].orderId : null };
  }

  async listUnlinkedPayments(input: unknown) {
    const parsed = inputSchema.safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid reconciliation report request');
    const { branchId, limit } = parsed.data;
    const after = parsed.data.afterPaymentId?.toLowerCase();
    type Row = { paymentId: string; orderId: string; recordedBy: string; amountTendered: string; amountApplied: string; createdAt: Date; stkStatus: string | null };
    const rows = after
      ? await this.prisma.$queryRaw<Row[]>`SELECT p."id" AS "paymentId", p."orderId", p."recordedBy", p."amountTendered"::text AS "amountTendered", p."amountApplied"::text AS "amountApplied", p."createdAt", o."mpesaStkStatus" AS "stkStatus" FROM "order_payments" p JOIN "orders" o ON o."id"=p."orderId" WHERE o."branchId"=${branchId} AND p."method"='MPESA' AND p."id">${after}::uuid AND NOT EXISTS (SELECT 1 FROM "mpesa_provider_allocations" a WHERE a."paymentId"=p."id") ORDER BY p."id" LIMIT ${limit + 1}`
      : await this.prisma.$queryRaw<Row[]>`SELECT p."id" AS "paymentId", p."orderId", p."recordedBy", p."amountTendered"::text AS "amountTendered", p."amountApplied"::text AS "amountApplied", p."createdAt", o."mpesaStkStatus" AS "stkStatus" FROM "order_payments" p JOIN "orders" o ON o."id"=p."orderId" WHERE o."branchId"=${branchId} AND p."method"='MPESA' AND NOT EXISTS (SELECT 1 FROM "mpesa_provider_allocations" a WHERE a."paymentId"=p."id") ORDER BY p."id" LIMIT ${limit + 1}`;
    const items = rows.slice(0, limit);
    return { items, nextPaymentId: rows.length > limit ? items[items.length - 1].paymentId : null };
  }
}
