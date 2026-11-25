import { BadRequestException, ConflictException, Injectable, Logger, NotFoundException, OnModuleDestroy, OnModuleInit, ServiceUnavailableException } from '@nestjs/common';
import { z } from 'zod';
import { InventoryClientService } from '../../common/clients/inventory-client.service';
import { parseKesToCents } from '../../common/cash-tender';
import { PrismaService } from '../../prisma/prisma.service';
import { assertGuestAccess, guestCapabilityHash } from './guest-capability';

const uuid = z.string().uuid();
type OrderRow = { orderId: string; status: string; intentStatus: string; guestCapabilityHash: string | null; expired: boolean; total: string; mpesaStkStatus: string | null; mpesaCheckoutRequestId: string | null };
type Attempt = { id: string; state: string; balanceCents: bigint; promptKes: bigint };

/** Preflight and durable one-time send claim. This service itself never calls KCB or records a payment; the sandbox sender uses its claim. */
@Injectable()
export class CheckoutPaymentPreparationService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(CheckoutPaymentPreparationService.name);
  private timer?: ReturnType<typeof setInterval>;
  private scanning = false;
  constructor(private readonly prisma: PrismaService, private readonly inventory: InventoryClientService) {}

  onModuleInit() {
    const run = async () => {
      if (this.scanning) return;
      this.scanning = true;
      try { const count = await this.markStaleClaimsUnknown(); if (count) this.logger.error(`checkout.payment.unknown: ${count} stale send claim(s) require reconciliation`); }
      catch { this.logger.error('checkout.payment.unknown_scan_failed: will retry'); }
      finally { this.scanning = false; }
    };
    void run(); this.timer = setInterval(() => { void run(); }, 60_000); this.timer.unref();
  }
  onModuleDestroy() { if (this.timer) clearInterval(this.timer); }

  async prepare(intentId: string, secret: unknown, requestKey: string) {
    const hash = guestCapabilityHash(secret);
    if (!hash || !uuid.safeParse(intentId).success) throw new NotFoundException('Checkout unavailable');
    if (!uuid.safeParse(requestKey).success) throw new BadRequestException('Invalid payment request key');
    const id = intentId.toLowerCase(); const key = requestKey.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<OrderRow[]>`
        SELECT o."id" AS "orderId", o."status"::text AS "status", i."status" AS "intentStatus", i."guestCapabilityHash", (i."expiresAt" <= clock_timestamp()) AS "expired", o."total"::text AS "total", o."mpesaStkStatus", o."mpesaCheckoutRequestId"
        FROM "storefront_checkout_intents" i JOIN "storefront_orders" s ON s."intentId"=i."id" JOIN "orders" o ON o."id"=s."orderId"
        WHERE i."id"=${id}::uuid AND o."branchId"='boutique' AND o."employeeId"='web-checkout' FOR UPDATE OF o, s, i`;
      const row = rows[0];
      assertGuestAccess(row ? { guestCapabilityHash: row.guestCapabilityHash, status: row.intentStatus, expired: row.expired } : undefined, hash, ['ORDERED']);
      if (row.status !== 'PENDING' || row.mpesaStkStatus !== null || row.mpesaCheckoutRequestId !== null) throw new ConflictException('Order cannot prepare payment; reconciliation may be required');
      const existing = await tx.$queryRaw<Attempt[]>`SELECT "id", "state", "balanceCents", "promptKes" FROM "storefront_payment_preparations" WHERE "orderId"=${row.orderId}::uuid AND "requestKey"=${key}::uuid`;
      if (existing[0]) return this.project(existing[0]);
      const active = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "storefront_payment_preparations" WHERE "orderId"=${row.orderId}::uuid AND "state" IN ('PREPARED', 'SENDING', 'UNKNOWN')`;
      if (active.length) throw new ConflictException('Another payment preparation already exists');
      if (await tx.orderPayment.count({ where: { orderId: row.orderId } })) throw new ConflictException('Existing payment requires reconciliation');
      const items = await tx.orderItem.findMany({ where: { orderId: row.orderId }, select: { variantId: true, quantity: true } });
      if (!items.length || items.some((item) => !item.variantId || !uuid.safeParse(item.variantId).success)) throw new ConflictException('Stock hold cannot be verified');
      const requested = items.map((item) => ({ variantId: item.variantId!.toLowerCase(), quantity: item.quantity }));
      const held = await this.inventory.verifyStorefrontBatch(id, requested);
      const ids = new Set(requested.map((item) => item.variantId));
      const reservations = z.array(z.object({ variantId: uuid, reservationId: uuid }).strict()).safeParse(held.reservations);
      const actual = reservations.success ? new Set(reservations.data.map((r) => r.variantId.toLowerCase())) : new Set<string>();
      if (held.batchId !== id || !reservations.success || reservations.data.length !== ids.size || actual.size !== ids.size || [...ids].some((v) => !actual.has(v)) || !Number.isFinite(new Date(held.expiresAt).getTime()) || new Date(held.expiresAt).getTime() <= Date.now() + 30000) throw new ConflictException('Stock hold is not available');
      let balanceCents: number;
      try { balanceCents = parseKesToCents(row.total); } catch { throw new ServiceUnavailableException('Invalid order amount'); }
      const promptKes = Math.ceil(balanceCents / 100);
      // Cancellation uses SERIALIZABLE snapshots. Mutating the locked order
      // forces a stale cancellation snapshot to abort and retry rather than
      // miss the newly inserted preparation after waiting on the row lock.
      await tx.order.update({ where: { id: row.orderId }, data: { updatedAt: new Date() } });
      const inserted = await tx.$queryRaw<Attempt[]>`INSERT INTO "storefront_payment_preparations" ("orderId", "requestKey", "state", "balanceCents", "promptKes") VALUES (${row.orderId}::uuid, ${key}::uuid, 'PREPARED', ${BigInt(balanceCents)}, ${BigInt(promptKes)}) RETURNING "id", "state", "balanceCents", "promptKes"`;
      return this.project(inserted[0]);
    }, { maxWait: 5000, timeout: 25000 });
  }

  /**
   * Internal safety primitive only: this method does not call a provider.
   * A claim can be granted once. If its outcome is lost, replay MUST NOT send.
   * The internal sandbox sender uses this claim but still requires independent reconciliation.
   */
  async claimForPotentialSend(intentId: string, secret: unknown, requestKey: string) {
    const hash = guestCapabilityHash(secret);
    if (!hash || !uuid.safeParse(intentId).success) throw new NotFoundException('Checkout unavailable');
    if (!uuid.safeParse(requestKey).success) throw new BadRequestException('Invalid payment request key');
    const id = intentId.toLowerCase(); const key = requestKey.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<OrderRow[]>`SELECT o."id" AS "orderId", o."status"::text AS "status", i."status" AS "intentStatus", i."guestCapabilityHash", (i."expiresAt" <= clock_timestamp()) AS "expired", o."total"::text AS "total", o."mpesaStkStatus", o."mpesaCheckoutRequestId" FROM "storefront_checkout_intents" i JOIN "storefront_orders" s ON s."intentId"=i."id" JOIN "orders" o ON o."id"=s."orderId" WHERE i."id"=${id}::uuid AND o."branchId"='boutique' AND o."employeeId"='web-checkout' FOR UPDATE OF o, s, i`;
      const row = rows[0];
      assertGuestAccess(row ? { guestCapabilityHash: row.guestCapabilityHash, status: row.intentStatus, expired: row.expired } : undefined, hash, ['ORDERED']);
      const found = await tx.$queryRaw<Attempt[]>`SELECT "id", "state", "balanceCents", "promptKes" FROM "storefront_payment_preparations" WHERE "orderId"=${row.orderId}::uuid AND "requestKey"=${key}::uuid FOR UPDATE`;
      const attempt = found[0];
      if (!attempt) throw new NotFoundException('Payment preparation not found');
      if (attempt.state === 'SENDING' || attempt.state === 'UNKNOWN') return { claimed: false, state: attempt.state, mayHaveBeenSent: true };
      if (attempt.state !== 'PREPARED' || row.status !== 'PENDING' || row.mpesaStkStatus !== null || row.mpesaCheckoutRequestId !== null) throw new ConflictException('Payment preparation cannot be claimed');
      if (await tx.orderPayment.count({ where: { orderId: row.orderId } })) throw new ConflictException('Existing payment requires reconciliation');
      let cents: number;
      try { cents = parseKesToCents(row.total); } catch { throw new ServiceUnavailableException('Invalid order amount'); }
      if (BigInt(cents) !== attempt.balanceCents || BigInt(Math.ceil(cents / 100)) !== attempt.promptKes) throw new ConflictException('Order amount changed');
      const items = await tx.orderItem.findMany({ where: { orderId: row.orderId }, select: { variantId: true, quantity: true } });
      if (!items.length || items.some((item) => !item.variantId || !uuid.safeParse(item.variantId).success)) throw new ConflictException('Stock hold cannot be verified');
      const requested = items.map((item) => ({ variantId: item.variantId!.toLowerCase(), quantity: item.quantity }));
      const held = await this.inventory.verifyStorefrontBatch(id, requested);
      const expected = new Set(requested.map((item) => item.variantId));
      const reservations = z.array(z.object({ variantId: uuid, reservationId: uuid }).strict()).safeParse(held.reservations);
      const actual = reservations.success ? new Set(reservations.data.map((r) => r.variantId.toLowerCase())) : new Set<string>();
      const expires = new Date(held.expiresAt).getTime();
      if (held.batchId !== id || !reservations.success || reservations.data.length !== expected.size || actual.size !== expected.size || [...expected].some((v) => !actual.has(v)) || !Number.isFinite(expires) || expires <= Date.now() + 120000) throw new ConflictException('Stock hold is unavailable or too close to expiry');
      await tx.order.update({ where: { id: row.orderId }, data: { updatedAt: new Date() } });
      await tx.$executeRaw`UPDATE "storefront_payment_preparations" SET "state"='SENDING', "updatedAt"=clock_timestamp() WHERE "id"=${attempt.id}::uuid AND "state"='PREPARED'`;
      return { claimed: true, state: 'SENDING', mayHaveBeenSent: true, preparationId: attempt.id, promptKes: Number(attempt.promptKes) };
    }, { maxWait: 5000, timeout: 25000 });
  }

  /** Mark stale claims uncertain. This is idempotent and cannot make them resendable. */
  async markStaleClaimsUnknown() {
    return this.prisma.$executeRaw`UPDATE "storefront_payment_preparations" SET "state"='UNKNOWN', "updatedAt"=clock_timestamp() WHERE "id" IN (SELECT "id" FROM "storefront_payment_preparations" WHERE "state"='SENDING' AND "updatedAt" <= clock_timestamp() - interval '2 minutes' ORDER BY "updatedAt", "id" LIMIT 100 FOR UPDATE SKIP LOCKED) AND "state"='SENDING'`;
  }

  async abandon(intentId: string, secret: unknown, requestKey: string) {
    const hash = guestCapabilityHash(secret);
    if (!hash || !uuid.safeParse(intentId).success) throw new NotFoundException('Checkout unavailable');
    if (!uuid.safeParse(requestKey).success) throw new BadRequestException('Invalid payment request key');
    const id = intentId.toLowerCase(); const key = requestKey.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<OrderRow[]>`SELECT o."id" AS "orderId", o."status"::text AS "status", i."status" AS "intentStatus", i."guestCapabilityHash", (i."expiresAt" <= clock_timestamp()) AS "expired", o."total"::text AS "total", o."mpesaStkStatus", o."mpesaCheckoutRequestId" FROM "storefront_checkout_intents" i JOIN "storefront_orders" s ON s."intentId"=i."id" JOIN "orders" o ON o."id"=s."orderId" WHERE i."id"=${id}::uuid AND o."branchId"='boutique' AND o."employeeId"='web-checkout' FOR UPDATE OF o, s, i`;
      const row = rows[0];
      assertGuestAccess(row ? { guestCapabilityHash: row.guestCapabilityHash, status: row.intentStatus, expired: row.expired } : undefined, hash, ['ORDERED']);
      const found = await tx.$queryRaw<Attempt[]>`SELECT "id", "state", "balanceCents", "promptKes" FROM "storefront_payment_preparations" WHERE "orderId"=${row.orderId}::uuid AND "requestKey"=${key}::uuid FOR UPDATE`;
      if (!found.length) throw new NotFoundException('Payment preparation not found');
      if (!['PREPARED', 'ABANDONED'].includes(found[0].state)) throw new ConflictException('Payment may have been sent; manual reconciliation is required');
      if (found[0].state === 'PREPARED') {
        // Only PREPARED is abandonable; a sender must claim before any network call.
        await tx.$executeRaw`UPDATE "storefront_payment_preparations" SET "state"='ABANDONED', "updatedAt"=clock_timestamp() WHERE "id"=${found[0].id}::uuid AND "state"='PREPARED'`;
        found[0].state = 'ABANDONED';
      }
      return this.project(found[0]);
    });
  }

  private project(attempt: Attempt) {
    return { preparationId: attempt.id, state: attempt.state, balanceCents: Number(attempt.balanceCents), promptKes: Number(attempt.promptKes), noPromptSent: ['PREPARED', 'ABANDONED'].includes(attempt.state) ? true : null };
  }
}
