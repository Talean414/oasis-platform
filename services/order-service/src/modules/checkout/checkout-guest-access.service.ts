import { Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../prisma/prisma.service';
import { CheckoutIntentsService } from './checkout-intents.service';
import { guestCapabilityHash, assertGuestAccess } from './guest-capability';

const uuid = z.string().uuid();

/** Internal foundation only; no public controller or payment/checkout route. */
@Injectable()
export class CheckoutGuestAccessService {
  constructor(private readonly prisma: PrismaService, private readonly intents: CheckoutIntentsService) {}

  async prepare(idempotencyKey: string, secret: unknown, body: unknown) {
    const hash = guestCapabilityHash(secret);
    if (!hash) throw new NotFoundException('Checkout unavailable');
    const draft = await this.intents.prepare(idempotencyKey, body, hash);
    await this.authorize(draft.id, secret);
    return draft;
  }

  /**
   * Access lasts at most until the original draft expiry, including after an
   * order is created. A future guest action must re-check authorization inside
   * its own locked transaction, not trust a prior check or a bare UUID.
   */
  async authorize(intentId: string, secret: unknown) {
    const hash = guestCapabilityHash(secret);
    if (!uuid.safeParse(intentId).success || !hash) throw new NotFoundException('Checkout unavailable');
    const rows = await this.prisma.$queryRaw<{ guestCapabilityHash: string | null; status: string; expired: boolean }[]>`
      SELECT "guestCapabilityHash", "status", ("expiresAt" <= clock_timestamp()) AS "expired" FROM "storefront_checkout_intents" WHERE "id"=${intentId.toLowerCase()}::uuid`;
    const row = rows[0];
    assertGuestAccess(row, hash, ['DRAFT', 'HELD', 'ORDERED']);
    return { intentId: intentId.toLowerCase(), status: row.status };
  }
}
