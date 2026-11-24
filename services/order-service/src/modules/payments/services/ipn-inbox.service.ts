import { Injectable } from '@nestjs/common';
import { parseKesToCents } from '../../../common/cash-tender';
import { PrismaService } from '../../../prisma/prisma.service';

/** Verified account-IPN intake only. This ledger cannot credit an order. */
@Injectable()
export class IpnInboxService {
  constructor(private readonly prisma: PrismaService) {}

  async recordVerifiedAccount(rawBody: Buffer): Promise<void> {
    let body: any;
    try { body = JSON.parse(rawBody.toString('utf8')); } catch { throw new Error('Invalid IPN JSON'); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Invalid IPN body');
    const reference = body.transactionReference;
    if (typeof reference !== 'string' || !reference.trim() || reference.length > 128 || reference !== reference.trim()) throw new Error('Invalid transaction reference');
    if (typeof body.transactionAmount !== 'string' && typeof body.transactionAmount !== 'number') throw new Error('Invalid transaction amount');
    const amountCents = parseKesToCents(String(body.transactionAmount));
    if (amountCents > 999999999999) throw new Error('Invalid transaction amount');
    const optional = (v: unknown): string | null => {
      if (v === undefined || v === null) return null;
      if (typeof v !== 'string' || v.length > 256) throw new Error('Invalid IPN field');
      return v;
    };
    const customerReference = optional(body.customerReference);
    const customerName = optional(body.customerName);
    const customerMobileNumber = optional(body.customerMobileNumber == null ? null : String(body.customerMobileNumber));
    const timestamp = optional(body.timestamp);
    // Existing reference with the same amount is an idempotent replay. A
    // conflicting amount is rejected rather than silently overwriting money.
    const rows = await this.prisma.$queryRaw<{ id: string }[]>`
      INSERT INTO "mpesa_ipn_inbox" ("transactionReference", "amountCents", "customerReference", "customerName", "customerMobileNumber", "providerTimestamp")
      VALUES (${reference}, ${amountCents}::bigint, ${customerReference}, ${customerName}, ${customerMobileNumber}, ${timestamp})
      ON CONFLICT ("transactionReference") DO UPDATE SET "transactionReference" = EXCLUDED."transactionReference"
      WHERE "mpesa_ipn_inbox"."amountCents" = EXCLUDED."amountCents"
      RETURNING "id"
    `;
    if (rows.length !== 1) throw new Error('Conflicting IPN transaction reference');
  }
}
