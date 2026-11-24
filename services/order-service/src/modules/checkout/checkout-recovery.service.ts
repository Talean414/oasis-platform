import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CheckoutCancellationService } from './checkout-cancellation.service';

const BATCH_SIZE = 50;
const INTERVAL_MS = 60_000;
type Cursor = { at: Date; id: string };

/** Retry internal unpaid checkout cleanup. Never handles money or refunds. */
@Injectable()
export class CheckoutRecoveryService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(CheckoutRecoveryService.name);
  private timer?: ReturnType<typeof setInterval>;
  private active = false;
  private releaseCursor?: Cursor;
  private expiryCursor?: Cursor;

  constructor(private readonly prisma: PrismaService, private readonly cancellations: CheckoutCancellationService) {}

  onModuleInit() {
    const tick = () => { void this.runOnce().catch(() => this.logger.error('checkout.recovery.scan_failed: scan failed; will retry')); };
    tick();
    this.timer = setInterval(tick, INTERVAL_MS);
    this.timer.unref();
  }
  onModuleDestroy() { if (this.timer) clearInterval(this.timer); }

  async runOnce() {
    if (this.active) return { skipped: true, releaseAttempts: 0, expiryAttempts: 0, errors: 0 };
    this.active = true;
    let errors = 0;
    try {
      // Cursor advances even on failures so a permanently broken batch cannot
      // starve later work. It resets after reaching the end and survives only
      // in memory; restarting simply retries from the beginning.
      const releases = this.releaseCursor
        ? await this.prisma.$queryRaw<{ orderId: string; at: Date }[]>`SELECT "orderId", "cancellationRequestedAt" AS "at" FROM "storefront_orders" WHERE "cancellationRequestedAt" IS NOT NULL AND "stockReleasedAt" IS NULL AND ("cancellationRequestedAt", "orderId") > (${this.releaseCursor.at}, ${this.releaseCursor.id}::uuid) ORDER BY "cancellationRequestedAt", "orderId" LIMIT ${BATCH_SIZE}`
        : await this.prisma.$queryRaw<{ orderId: string; at: Date }[]>`SELECT "orderId", "cancellationRequestedAt" AS "at" FROM "storefront_orders" WHERE "cancellationRequestedAt" IS NOT NULL AND "stockReleasedAt" IS NULL ORDER BY "cancellationRequestedAt", "orderId" LIMIT ${BATCH_SIZE}`;
      for (const row of releases) {
        try { await this.cancellations.cancel(row.orderId, 'CUSTOMER'); }
        catch { errors++; this.logger.error(`checkout.recovery.release_failed: orderId=${row.orderId}; retry and investigate`); }
        this.releaseCursor = { at: row.at, id: row.orderId };
      }
      if (releases.length < BATCH_SIZE) this.releaseCursor = undefined;

      // Include payment-affected orders so they emit an operational warning,
      // but let the locked cancellation check decide whether they are safe.
      const expired = this.expiryCursor
        ? await this.prisma.$queryRaw<{ orderId: string; at: Date }[]>`SELECT s."orderId", i."holdExpiresAt" AS "at" FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId" JOIN "storefront_checkout_intents" i ON i."id"=s."intentId" WHERE o."status"='PENDING' AND i."status"='ORDERED' AND i."holdExpiresAt" <= clock_timestamp() AND (i."holdExpiresAt", s."orderId") > (${this.expiryCursor.at}, ${this.expiryCursor.id}::uuid) ORDER BY i."holdExpiresAt", s."orderId" LIMIT ${BATCH_SIZE}`
        : await this.prisma.$queryRaw<{ orderId: string; at: Date }[]>`SELECT s."orderId", i."holdExpiresAt" AS "at" FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId" JOIN "storefront_checkout_intents" i ON i."id"=s."intentId" WHERE o."status"='PENDING' AND i."status"='ORDERED' AND i."holdExpiresAt" <= clock_timestamp() ORDER BY i."holdExpiresAt", s."orderId" LIMIT ${BATCH_SIZE}`;
      for (const row of expired) {
        try { await this.cancellations.cancel(row.orderId, 'HOLD_EXPIRED'); }
        catch { errors++; this.logger.error(`checkout.recovery.expired_order_unresolved: orderId=${row.orderId}; investigate payment and stock before acting`); }
        this.expiryCursor = { at: row.at, id: row.orderId };
      }
      if (expired.length < BATCH_SIZE) this.expiryCursor = undefined;
      if (releases.length || expired.length || errors) this.logger.log(`checkout.recovery.completed: releases=${releases.length} expired=${expired.length} errors=${errors}`);
      return { skipped: false, releaseAttempts: releases.length, expiryAttempts: expired.length, errors };
    } finally { this.active = false; }
  }
}
