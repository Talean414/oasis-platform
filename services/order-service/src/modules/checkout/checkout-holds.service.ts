import { BadRequestException, ConflictException, Injectable, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { z } from 'zod';
import { InventoryClientService } from '../../common/clients/inventory-client.service';
import { PrismaService } from '../../prisma/prisma.service';
import { assertGuestAccess, guestCapabilityHash } from './guest-capability';

const idSchema = z.string().uuid();
const itemsSchema = z.array(z.object({ variantId: idSchema, quantity: z.number().int().min(1).max(99) }).strict()).min(1).max(50);

/** Internal coordinator only. It neither creates an order nor initiates payment. */
@Injectable()
export class CheckoutHoldsService {
  constructor(private readonly prisma: PrismaService, private readonly inventory: InventoryClientService) {}

  async hold(intentId: string) { return this.holdLocked(intentId); }
  async holdForGuest(intentId: string, secret: unknown) {
    const hash = guestCapabilityHash(secret);
    if (!hash || !idSchema.safeParse(intentId).success) throw new NotFoundException('Checkout unavailable');
    const result = await this.holdLocked(intentId, hash);
    return { intentId: result.intentId, status: result.status, holdExpiresAt: result.holdExpiresAt };
  }
  private async holdLocked(intentId: string, guestHash?: string) {
    if (!idSchema.safeParse(intentId).success) throw new BadRequestException('Invalid checkout intent');
    const id = intentId.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      // Keep the intent row locked across the inventory call. If the process
      // dies or the call times out, the database rolls back; retry uses the
      // same batch id and inventory returns the existing hold, not a new one.
      const rows = await tx.$queryRaw<{ status: string; guestCapabilityHash: string | null; request: any; expired: boolean; tooCloseToExpiry: boolean }[]>`
        SELECT "status", "guestCapabilityHash", "request", ("expiresAt" <= clock_timestamp()) AS "expired", ("expiresAt" <= clock_timestamp() + interval '16 minutes') AS "tooCloseToExpiry"
        FROM "storefront_checkout_intents" WHERE "id"=${id}::uuid FOR UPDATE`;
      const row = rows[0];
      if (guestHash !== undefined) assertGuestAccess(row, guestHash, ['DRAFT', 'HELD']);
      if (!row) throw new NotFoundException('Checkout intent not found');
      if (row.expired || row.tooCloseToExpiry || !['DRAFT', 'HELD'].includes(row.status)) throw new ConflictException('Checkout intent is not active or is too close to expiry');
      const parsed = itemsSchema.safeParse(row.request?.items);
      if (!parsed.success) throw new ConflictException('Checkout intent cannot be reserved');
      const result = await this.inventory.reserveStorefrontBatch({ batchId: id, items: parsed.data });
      const expiresAt = new Date(result.expiresAt);
      const reservationSchema = z.array(z.object({ variantId: idSchema, reservationId: idSchema }).strict());
      const reservations = reservationSchema.safeParse(result.reservations);
      const requested = new Set(parsed.data.map((item) => item.variantId.toLowerCase()));
      const returned = reservations.success ? new Set(reservations.data.map((item) => item.variantId.toLowerCase())) : new Set<string>();
      if (result.batchId !== id || !Number.isFinite(expiresAt.getTime()) || expiresAt.getTime() <= Date.now() || !reservations.success || reservations.data.length !== parsed.data.length || returned.size !== requested.size || [...requested].some((variant) => !returned.has(variant))) throw new ServiceUnavailableException('Invalid inventory reservation response');
      await tx.$executeRaw`UPDATE "storefront_checkout_intents" SET "status"='HELD', "holdExpiresAt"=${expiresAt} WHERE "id"=${id}::uuid`;
      return { intentId: id, status: 'HELD', holdExpiresAt: expiresAt, reservations: result.reservations };
    }, { maxWait: 5000, timeout: 15000 });
  }

  async cancel(intentId: string) { return this.cancelLocked(intentId); }
  async cancelForGuest(intentId: string, secret: unknown) {
    const hash = guestCapabilityHash(secret);
    if (!hash || !idSchema.safeParse(intentId).success) throw new NotFoundException('Checkout unavailable');
    return this.cancelLocked(intentId, hash);
  }
  private async cancelLocked(intentId: string, guestHash?: string) {
    if (!idSchema.safeParse(intentId).success) throw new BadRequestException('Invalid checkout intent');
    const id = intentId.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<{ status: string; guestCapabilityHash: string | null; expired: boolean }[]>`SELECT "status", "guestCapabilityHash", ("expiresAt" <= clock_timestamp()) AS "expired" FROM "storefront_checkout_intents" WHERE "id"=${id}::uuid FOR UPDATE`;
      if (guestHash !== undefined) assertGuestAccess(rows[0], guestHash, ['DRAFT', 'HELD', 'CANCELLED']);
      if (!rows.length) throw new NotFoundException('Checkout intent not found');
      if (!['DRAFT', 'HELD', 'CANCELLED', 'EXPIRED'].includes(rows[0].status)) throw new ConflictException('Checkout cannot be cancelled in its current state');
      // Inventory cancellation creates a tombstone even if an earlier timed-out
      // hold call has not arrived yet. Replays remain safe after a crash.
      await this.inventory.cancelStorefrontBatch(id);
      await tx.$executeRaw`UPDATE "storefront_checkout_intents" SET "status"='CANCELLED', "request"=NULL WHERE "id"=${id}::uuid AND "status" <> 'EXPIRED'`;
      return { intentId: id, status: rows[0].status === 'EXPIRED' ? 'EXPIRED' : 'CANCELLED' };
    }, { maxWait: 5000, timeout: 15000 });
  }
}
