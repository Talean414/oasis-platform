import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { StorefrontStockSettlementService } from './storefront-stock-settlement.service';

const BATCH_SIZE = 50;
const INTERVAL_MS = 60_000;
type Cursor = { createdAt: Date; orderId: string };

/**
 * UNREGISTERED recovery worker. Do not enable until every payment channel is
 * reconciled, claims are authorized, and operations can resolve stock errors.
 * Settlement itself serializes on the job/order and is inventory-idempotent.
 */
@Injectable()
export class StorefrontSettlementRecoveryService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(StorefrontSettlementRecoveryService.name);
  private timer?: ReturnType<typeof setInterval>;
  private active = false;
  private cursor?: Cursor;
  constructor(private readonly prisma: PrismaService, private readonly settlement: StorefrontStockSettlementService) {}

  onModuleInit() {
    const tick = () => { void this.runOnce().catch(() => this.logger.error('checkout.settlement.scan_failed: will retry')); };
    tick();
    this.timer = setInterval(tick, INTERVAL_MS);
    this.timer.unref();
  }
  onModuleDestroy() { if (this.timer) clearInterval(this.timer); }

  async runOnce() {
    if (this.active) return { skipped: true, attempts: 0, errors: 0 };
    this.active = true;
    try {
      const jobs = this.cursor
        ? await this.prisma.$queryRaw<Cursor[]>`SELECT "createdAt", "orderId" FROM "storefront_stock_settlement_jobs" WHERE "state"='PENDING' AND ("createdAt", "orderId") > (${this.cursor.createdAt}, ${this.cursor.orderId}::uuid) ORDER BY "createdAt", "orderId" LIMIT ${BATCH_SIZE}`
        : await this.prisma.$queryRaw<Cursor[]>`SELECT "createdAt", "orderId" FROM "storefront_stock_settlement_jobs" WHERE "state"='PENDING' ORDER BY "createdAt", "orderId" LIMIT ${BATCH_SIZE}`;
      let errors = 0;
      for (const job of jobs) {
        try { await this.settlement.settle(job.orderId); }
        catch {
          errors++;
          // No provider response, customer information, or exception body in logs.
          this.logger.error(`checkout.settlement.failed: orderId=${job.orderId}; payment and stock require investigation`);
        }
        // Advance even after failure: one broken order must not starve others.
        this.cursor = job;
      }
      if (jobs.length < BATCH_SIZE) this.cursor = undefined;
      if (jobs.length || errors) this.logger.log(`checkout.settlement.completed: attempts=${jobs.length} errors=${errors}`);
      return { skipped: false, attempts: jobs.length, errors };
    } finally { this.active = false; }
  }
}
