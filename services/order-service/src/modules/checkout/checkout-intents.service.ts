import { BadRequestException, ConflictException, Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { createHash, timingSafeEqual } from 'crypto';
import { z } from 'zod';
import { normalizeKenyanPhone } from '../../common/mpesa';
import { PrismaService } from '../../prisma/prisma.service';

const uuid = z.string().uuid();
const requestSchema = z.object({
  items: z.array(z.object({ variantId: uuid, quantity: z.number().int().min(1).max(99) }).strict()).min(1).max(50),
  recipient: z.object({ fullName: z.string().trim().min(2).max(120), phone: z.string().trim().min(1).max(25), addressNote: z.string().trim().max(300).optional() }).strict(),
  fulfilment: z.union([
    z.object({ method: z.literal('PICKUP') }).strict(),
    z.object({ method: z.literal('DELIVERY'), destinationId: uuid }).strict(),
    z.object({ method: z.literal('DELIVERY'), routeId: uuid, stationId: uuid }).strict(),
  ]),
}).strict();

/** Internal preparation only. No public route, order, stock hold or payment. */
@Injectable()
export class CheckoutIntentsService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(CheckoutIntentsService.name);
  private timer?: ReturnType<typeof setInterval>;
  constructor(private readonly prisma: PrismaService) {}

  onModuleInit() {
    // Redaction is retryable and safe on multiple instances; no personal data
    // is included in failure logs. Idempotency tombstones remain after expiry.
    const run = () => { void this.redactExpired().catch(() => this.logger.error('Expired checkout draft redaction failed; will retry.')); };
    run();
    this.timer = setInterval(run, 60 * 60 * 1000);
    this.timer.unref();
  }
  onModuleDestroy() { if (this.timer) clearInterval(this.timer); }

  async redactExpired(): Promise<number> {
    return this.prisma.$executeRaw`UPDATE "storefront_checkout_intents" SET "status"='EXPIRED', "request"=NULL WHERE "status" IN ('DRAFT', 'HELD') AND "expiresAt" <= clock_timestamp()`;
  }

  async prepare(idempotencyKey: string, body: unknown, guestCapabilityHash?: string) {
    if (guestCapabilityHash !== undefined && !/^[0-9a-f]{64}$/.test(guestCapabilityHash)) throw new BadRequestException('Invalid checkout credential');
    const key = uuid.safeParse(idempotencyKey);
    const parsed = requestSchema.safeParse(body);
    if (!key.success || !parsed.success) throw new BadRequestException('Invalid checkout details');
    let phone: string;
    try { phone = normalizeKenyanPhone(parsed.data.recipient.phone); }
    catch { throw new BadRequestException('Invalid Kenyan mobile number'); }
    const items = parsed.data.items.map((item) => ({ variantId: item.variantId.toLowerCase(), quantity: item.quantity })).sort((a, b) => a.variantId.localeCompare(b.variantId));
    if (new Set(items.map((item) => item.variantId)).size !== items.length) throw new BadRequestException('Duplicate variant in cart');
    const f = parsed.data.fulfilment;
    const fulfilment = f.method === 'PICKUP'
      ? { method: 'PICKUP' as const }
      : 'destinationId' in f
        ? { method: 'DELIVERY' as const, destinationId: f.destinationId.toLowerCase() }
        : { method: 'DELIVERY' as const, routeId: f.routeId.toLowerCase(), stationId: f.stationId.toLowerCase() };
    const payload = { items, recipient: { fullName: parsed.data.recipient.fullName, phone, addressNote: parsed.data.recipient.addressNote ?? '' }, fulfilment };
    const serialized = JSON.stringify(payload);
    const hash = createHash('sha256').update(serialized).digest('hex');
    const id = key.data.toLowerCase();
    // INSERT ... DO NOTHING lets concurrent requests with the same key settle
    // before reading the committed row; no retry creates a second intent.
    await this.prisma.$executeRaw`
      INSERT INTO "storefront_checkout_intents" ("idempotencyKey", "requestHash", "request", "expiresAt", "guestCapabilityHash")
      VALUES (${id}::uuid, ${hash}, ${serialized}::jsonb, now() + interval '24 hours', ${guestCapabilityHash ?? null})
      ON CONFLICT ("idempotencyKey") DO NOTHING`;
    const rows = await this.prisma.$queryRaw<{ id: string; requestHash: string; guestCapabilityHash: string | null; status: string; expiresAt: Date; expired: boolean }[]>`
      SELECT "id", "requestHash", "guestCapabilityHash", "status", "expiresAt", ("expiresAt" <= now()) AS "expired"
      FROM "storefront_checkout_intents" WHERE "idempotencyKey"=${id}::uuid`;
    if (!rows.length || rows[0].requestHash !== hash || !['DRAFT', 'HELD', 'ORDERED'].includes(rows[0].status) || (rows[0].expired && rows[0].status !== 'ORDERED')) throw new ConflictException('Checkout key already used or expired');
    const stored = rows[0].guestCapabilityHash;
    if (guestCapabilityHash !== undefined && (!stored || !timingSafeEqual(Buffer.from(stored, 'hex'), Buffer.from(guestCapabilityHash, 'hex')))) throw new ConflictException('Checkout key already used or expired');
    if (guestCapabilityHash === undefined && stored !== null) throw new ConflictException('Checkout key already used or expired');
    return { id: rows[0].id, status: rows[0].status, expiresAt: rows[0].expiresAt };
  }
}
