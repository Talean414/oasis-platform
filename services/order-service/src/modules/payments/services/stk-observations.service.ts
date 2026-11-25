import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { createHash } from 'crypto';
import { z } from 'zod';
import { ParsedStkCallback } from '../../../common/mpesa';
import { parseKesToCents } from '../../../common/cash-tender';
import { PrismaService } from '../../../prisma/prisma.service';

const identifier = z.string().min(1).max(200).regex(/^[\x21-\x7e]+$/);
const receiptSchema = z.string().min(1).max(128).regex(/^[\x21-\x7e]+$/);

/** Token-gated observations remain unverified; never use these to credit an order. */
@Injectable()
export class StkObservationsService {
  constructor(private readonly prisma: PrismaService) {}

  async record(parsed: ParsedStkCallback) {
    const checkout = identifier.safeParse(parsed.checkoutRequestId);
    const merchant = parsed.merchantRequestId === null ? null : identifier.safeParse(parsed.merchantRequestId);
    if (!checkout.success || (merchant && !merchant.success) || !Number.isInteger(parsed.resultCode) || parsed.resultCode < -2147483648 || parsed.resultCode > 2147483647) throw new BadRequestException('Invalid callback identifiers');
    const receipt = receiptSchema.safeParse(parsed.metadata.receiptNumber);
    let amountCents: number | null = null;
    if (parsed.metadata.amountKes !== undefined) {
      try { const cents = parseKesToCents(String(parsed.metadata.amountKes)); if (cents <= 999999999999) amountCents = cents; } catch { /* untrusted optional data */ }
    }
    const fields = { checkoutRequestId: checkout.data, merchantRequestId: merchant?.success ? merchant.data : null, resultCode: parsed.resultCode, amountCents, receiptNumber: receipt.success ? receipt.data : null };
    const hash = createHash('sha256').update(JSON.stringify(fields)).digest('hex');
    await this.prisma.$executeRaw`INSERT INTO "mpesa_stk_observations" ("eventHash", "checkoutRequestId", "merchantRequestId", "resultCode", "amountCents", "receiptNumber") VALUES (${hash}, ${fields.checkoutRequestId}, ${fields.merchantRequestId}, ${fields.resultCode}, ${amountCents === null ? null : BigInt(amountCents)}, ${fields.receiptNumber}) ON CONFLICT ("eventHash") DO NOTHING`;
  }

  /** Read only: association by checkout ID is suggestive, not provider verification. */
  async listForBoutiqueOrder(orderId: string) {
    if (!z.string().uuid().safeParse(orderId).success) throw new BadRequestException('Invalid order');
    const id = orderId.toLowerCase();
    const order = await this.prisma.$queryRaw<{ id: string }[]>`SELECT "id" FROM "orders" WHERE "id"=${id}::uuid AND "branchId"='boutique'`;
    if (!order.length) throw new NotFoundException('Order not found');
    const rows = await this.prisma.$queryRaw<{ checkoutRequestId: string; merchantRequestId: string | null; resultCode: number; amountCents: bigint | null; receiptNumber: string | null; receivedAt: Date }[]>`
      SELECT e."checkoutRequestId", e."merchantRequestId", e."resultCode", e."amountCents", e."receiptNumber", e."receivedAt" FROM "mpesa_stk_observations" e
      WHERE e."checkoutRequestId" IN (
        SELECT o."mpesaCheckoutRequestId" FROM "orders" o WHERE o."id"=${id}::uuid
        UNION SELECT p."providerCheckoutRequestId" FROM "storefront_payment_preparations" p WHERE p."orderId"=${id}::uuid
      ) ORDER BY e."receivedAt" DESC, e."id" DESC LIMIT 51`;
    return { verified: false, items: rows.slice(0, 50).map((r) => ({ ...r, amountCents: r.amountCents === null ? null : r.amountCents.toString() })), hasMore: rows.length > 50 };
  }
}
