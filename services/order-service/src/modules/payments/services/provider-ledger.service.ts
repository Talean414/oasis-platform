import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@oasis/prisma-order';
import { z } from 'zod';

const uuid = z.string().uuid();
const reference = z.string().min(1).max(128).refine((v) => v.trim() === v && !/[\u0000-\u001f\u007f]/.test(v));
const inputSchema = z.object({ providerReference: reference, eventKey: reference, channel: z.enum(['SIGNED_IPN', 'UNSIGNED_STK']), amountCents: z.number().int().positive().max(999999999999) }).strict();
type Tx = Prisma.TransactionClient;

/**
 * UNWIRED transaction primitive: never trust a caller's channel without its
 * own cryptographic verification. STK callbacks are unsigned. Do not wire
 * until KCB confirms that the selected STK and IPN fields identify the same
 * transaction, and all payment paths use this ledger atomically.
 */
@Injectable()
export class ProviderLedgerService {
  /** Caller must hold a database transaction; this does not issue payment. */
  async observe(tx: Tx, input: unknown) {
    const v = inputSchema.safeParse(input);
    if (!v.success || !Number.isSafeInteger(v.data?.amountCents)) throw new BadRequestException('Invalid provider transaction');
    const x = v.data;
    const rows = await tx.$queryRaw<{ id: string }[]>`
      INSERT INTO "mpesa_provider_transactions" ("providerReference", "amountCents") VALUES (${x.providerReference}, ${BigInt(x.amountCents)})
      ON CONFLICT ("providerReference") DO UPDATE SET "providerReference"=EXCLUDED."providerReference"
      WHERE "mpesa_provider_transactions"."amountCents"=EXCLUDED."amountCents" RETURNING "id"`;
    if (!rows.length) throw new ConflictException('Conflicting provider transaction amount; reconciliation required');
    const transactionId = rows[0].id;
    const observations = await tx.$queryRaw<{ id: string }[]>`
      INSERT INTO "mpesa_provider_observations" ("transactionId", "channel", "eventKey") VALUES (${transactionId}::uuid, ${x.channel}, ${x.eventKey})
      ON CONFLICT ("channel", "eventKey") DO UPDATE SET "eventKey"=EXCLUDED."eventKey"
      WHERE "mpesa_provider_observations"."transactionId"=EXCLUDED."transactionId" RETURNING "id"`;
    if (!observations.length) throw new ConflictException('Conflicting provider event; reconciliation required');
    return { transactionId };
  }

  /**
   * Allocation must share the SAME database transaction as payment creation.
   * Presence of SIGNED_IPN is a necessary ledger invariant, not signature
   * verification; only a verified intake may ever write that observation.
   */
  async allocate(tx: Tx, transactionId: string, paymentId: string) {
    if (!uuid.safeParse(transactionId).success || !uuid.safeParse(paymentId).success) throw new BadRequestException('Invalid provider allocation');
    const id = transactionId.toLowerCase(); const pid = paymentId.toLowerCase();
    const transactions = await tx.$queryRaw<{ amountCents: bigint; verified: boolean }[]>`
      SELECT t."amountCents", EXISTS(SELECT 1 FROM "mpesa_provider_observations" v WHERE v."transactionId"=t."id" AND v."channel"='SIGNED_IPN') AS "verified"
      FROM "mpesa_provider_transactions" t WHERE t."id"=${id}::uuid FOR UPDATE OF t`;
    if (!transactions.length) throw new NotFoundException('Provider transaction not found');
    if (!transactions[0].verified) throw new ConflictException('Independent verification required');
    const prior = await tx.$queryRaw<{ paymentId: string }[]>`SELECT "paymentId" FROM "mpesa_provider_allocations" WHERE "transactionId"=${id}::uuid`;
    if (prior.length) {
      if (prior[0].paymentId !== pid) throw new ConflictException('Provider transaction is already allocated');
      return { transactionId: id, paymentId: pid, alreadyAllocated: true };
    }
    const payments = await tx.$queryRaw<{ eligible: boolean }[]>`
      SELECT ("method"='MPESA' AND "changeGiven"=0 AND "amountTendered"*100=${transactions[0].amountCents}::bigint AND "amountApplied">0 AND "amountApplied"<= "amountTendered") AS "eligible" FROM "order_payments" WHERE "id"=${pid}::uuid FOR UPDATE`;
    if (!payments.length || !payments[0].eligible) throw new ConflictException('Payment amount or method does not match provider transaction');
    const existingPayment = await tx.$queryRaw<{ transactionId: string }[]>`SELECT "transactionId" FROM "mpesa_provider_allocations" WHERE "paymentId"=${pid}::uuid`;
    if (existingPayment.length) throw new ConflictException('Payment already has a provider transaction');
    await tx.$executeRaw`INSERT INTO "mpesa_provider_allocations" ("transactionId", "paymentId") VALUES (${id}::uuid, ${pid}::uuid)`;
    return { transactionId: id, paymentId: pid, alreadyAllocated: false };
  }
}
