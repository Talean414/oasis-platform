import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { createHash } from 'crypto';
import { z } from 'zod';
import { PrismaService } from '../../../prisma/prisma.service';

const schema = z.object({ batchId: z.string().uuid(), items: z.array(z.object({ variantId: z.string().uuid(), quantity: z.number().int().min(1).max(99) }).strict()).min(1).max(50) }).strict();

/** Internal, whole-bag reservation primitive. Not exposed to checkout yet. */
@Injectable()
export class StorefrontHoldsService {
  constructor(private readonly prisma: PrismaService) {}
  /** Read-only verification: never creates or renews a missing hold. */
  async verify(input: unknown) {
    const parsed = schema.safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid reservation batch');
    const batchId = parsed.data.batchId.toLowerCase();
    const items = parsed.data.items.map((item) => ({ variantId: item.variantId.toLowerCase(), quantity: item.quantity })).sort((a, b) => a.variantId.localeCompare(b.variantId));
    if (new Set(items.map((item) => item.variantId)).size !== items.length) throw new BadRequestException('Duplicate variant');
    const hash = createHash('sha256').update(JSON.stringify(items)).digest('hex');
    return this.prisma.$transaction(async (tx) => {
      const batches = await tx.$queryRaw<{ requestHash: string | null; state: string; expiresAt: Date; expired: boolean }[]>`SELECT "requestHash", "state", "expiresAt", ("expiresAt" <= clock_timestamp()) AS "expired" FROM "storefront_reservation_batches" WHERE "id"=${batchId}::uuid FOR UPDATE`;
      const batch = batches[0];
      if (!batch || batch.state !== 'ACTIVE' || batch.expired || batch.requestHash !== hash) throw new ConflictException('Reservation batch is unavailable');
      const rows = await tx.$queryRaw<{ variantId: string; reservationId: string; status: string; quantity: number; expired: boolean }[]>`SELECT i."variantId", i."reservationId", r."status"::text, r."quantity", (r."expiresAt" <= clock_timestamp()) AS "expired" FROM "storefront_reservation_batch_items" i JOIN "inventory_reservations" r ON r."id"=i."reservationId" WHERE i."batchId"=${batchId}::uuid ORDER BY i."variantId" FOR UPDATE OF r`;
      if (rows.length !== items.length || rows.some((r, i) => r.status !== 'ACTIVE' || r.expired || r.variantId !== items[i].variantId || r.quantity !== items[i].quantity)) throw new ConflictException('Reservation batch is no longer active');
      return { batchId, expiresAt: batch.expiresAt, reservations: rows.map(({ variantId, reservationId }) => ({ variantId, reservationId })) };
    });
  }

  /** Complete all items or none. The caller must have independently confirmed payment. */
  async complete(input: unknown) {
    const parsed = schema.safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid reservation batch');
    const id = parsed.data.batchId.toLowerCase();
    const items = parsed.data.items.map((item) => ({ variantId: item.variantId.toLowerCase(), quantity: item.quantity })).sort((a, b) => a.variantId.localeCompare(b.variantId));
    if (new Set(items.map((item) => item.variantId)).size !== items.length) throw new BadRequestException('Duplicate variant');
    const hash = createHash('sha256').update(JSON.stringify(items)).digest('hex');
    return this.prisma.$transaction(async (tx) => {
      const batches = await tx.$queryRaw<{ state: string; requestHash: string | null }[]>`SELECT "state", "requestHash" FROM "storefront_reservation_batches" WHERE "id"=${id}::uuid FOR UPDATE`;
      const batch = batches[0];
      if (!batch || batch.requestHash !== hash || !['ACTIVE', 'COMPLETED'].includes(batch.state)) throw new ConflictException('Reservation batch cannot be settled');
      const rows = await tx.$queryRaw<{ reservationId: string; variantId: string; locationId: string; quantity: number; status: string }[]>`
        SELECT r."id" AS "reservationId", r."variantId", r."locationId", r."quantity", r."status"::text AS "status" FROM "storefront_reservation_batch_items" i JOIN "inventory_reservations" r ON r."id"=i."reservationId" WHERE i."batchId"=${id}::uuid ORDER BY r."variantId" FOR UPDATE OF r`;
      if (rows.length !== items.length || rows.some((r, i) => r.variantId !== items[i].variantId || r.quantity !== items[i].quantity)) throw new ConflictException('Reservation batch is incomplete');
      if (batch.state === 'COMPLETED') {
        if (rows.some((r) => r.status !== 'COMPLETED')) throw new ConflictException('Completed batch requires stock reconciliation');
        return { batchId: id, status: 'COMPLETED', alreadyCompleted: true };
      }
      if (rows.some((r) => !['ACTIVE', 'EXPIRED', 'RELEASED'].includes(r.status))) throw new ConflictException('Reservation batch requires stock reconciliation');
      for (const row of rows) {
        // Active holds consume their reserved pairs; lapsed holds can consume
        // only currently unreserved pairs. Every item rolls back on failure.
        const changed = row.status === 'ACTIVE'
          ? await tx.$executeRaw`UPDATE "shelf_stock" SET "pairCount"="pairCount"-${row.quantity}, "reservedPairs"="reservedPairs"-${row.quantity}, "updatedAt"=clock_timestamp() WHERE "locationId"=${row.locationId}::uuid AND "variantId"=${row.variantId}::uuid AND "pairCount">=${row.quantity} AND "reservedPairs">=${row.quantity}`
          : await tx.$executeRaw`UPDATE "shelf_stock" SET "pairCount"="pairCount"-${row.quantity}, "updatedAt"=clock_timestamp() WHERE "locationId"=${row.locationId}::uuid AND "variantId"=${row.variantId}::uuid AND "pairCount"-"reservedPairs">=${row.quantity}`;
        if (changed !== 1) throw new ConflictException('Stock unavailable; payment requires manual reconciliation');
        await tx.inventoryReservation.update({ where: { id: row.reservationId }, data: { status: 'COMPLETED', completedAt: new Date() } });
      }
      await tx.$executeRaw`UPDATE "storefront_reservation_batches" SET "state"='COMPLETED' WHERE "id"=${id}::uuid`;
      return { batchId: id, status: 'COMPLETED', alreadyCompleted: false };
    }, { maxWait: 5000, timeout: 25000 });
  }

  /** Release all still-active holds atomically; retries are harmless. */
  async release(batchId: string) {
    if (!z.string().uuid().safeParse(batchId).success) throw new BadRequestException('Invalid reservation batch');
    const id = batchId.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      await tx.$executeRaw`INSERT INTO "storefront_reservation_batches" ("id", "requestHash", "state", "expiresAt") VALUES (${id}::uuid, NULL, 'CANCELLED', clock_timestamp() + interval '15 minutes') ON CONFLICT ("id") DO NOTHING`;
      const batches = await tx.$queryRaw<{ state: string }[]>`SELECT "state" FROM "storefront_reservation_batches" WHERE "id"=${id}::uuid FOR UPDATE`;
      if (!batches.length) throw new NotFoundException('Reservation batch not found');
      const rows = await tx.$queryRaw<{ reservationId: string; variantId: string; locationId: string; quantity: number; status: string }[]>`
        SELECT r."id" AS "reservationId", r."variantId", r."locationId", r."quantity", r."status"::text AS "status"
        FROM "storefront_reservation_batch_items" i JOIN "inventory_reservations" r ON r."id"=i."reservationId"
        WHERE i."batchId"=${id}::uuid ORDER BY r."variantId" FOR UPDATE OF r`;
      if (rows.some((row) => row.status === 'COMPLETED') || (!rows.length && batches[0].state !== 'CANCELLED')) throw new ConflictException('Cannot release a completed or incomplete reservation batch');
      let released = 0;
      for (const row of rows) {
        if (row.status !== 'ACTIVE') continue;
        const changed = await tx.shelfStock.updateMany({
          where: { locationId: row.locationId, variantId: row.variantId, reservedPairs: { gte: row.quantity } },
          data: { reservedPairs: { decrement: row.quantity } },
        });
        if (changed.count !== 1) throw new ConflictException('Reservation stock requires reconciliation');
        await tx.inventoryReservation.update({ where: { id: row.reservationId }, data: { status: 'RELEASED', releasedAt: new Date() } });
        released++;
      }
      await tx.$executeRaw`UPDATE "storefront_reservation_batches" SET "state"='CANCELLED' WHERE "id"=${id}::uuid`;
      return { batchId: id, released };
    });
  }

  async reserve(input: unknown) {
    const parsed = schema.safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid reservation batch');
    const batchId = parsed.data.batchId.toLowerCase();
    const items = parsed.data.items.map((item) => ({ variantId: item.variantId.toLowerCase(), quantity: item.quantity })).sort((a, b) => a.variantId.localeCompare(b.variantId));
    if (new Set(items.map((item) => item.variantId)).size !== items.length) throw new BadRequestException('Duplicate variant');
    const hash = createHash('sha256').update(JSON.stringify(items)).digest('hex');
    return this.prisma.$transaction(async (tx) => {
      // A conflicting insert waits for the first transaction to commit or roll
      // back. A committed batch is immutable and can be safely replayed.
      const created = await tx.$executeRaw`
        INSERT INTO "storefront_reservation_batches" ("id", "requestHash", "expiresAt")
        VALUES (${batchId}::uuid, ${hash}, clock_timestamp() + interval '15 minutes') ON CONFLICT ("id") DO NOTHING`;
      const batchRows = await tx.$queryRaw<{ requestHash: string | null; state: string; expiresAt: Date; expired: boolean }[]>`
        SELECT "requestHash", "state", "expiresAt", ("expiresAt" <= clock_timestamp()) AS "expired"
        FROM "storefront_reservation_batches" WHERE "id"=${batchId}::uuid FOR UPDATE`;
      const batch = batchRows[0];
      if (!batch || batch.state !== 'ACTIVE' || batch.requestHash !== hash || batch.expired) throw new ConflictException('Reservation batch differs, was cancelled or has expired');
      if (!created) {
        const existing = await tx.$queryRaw<{ variantId: string; reservationId: string; status: string; expired: boolean }[]>`
          SELECT i."variantId", i."reservationId", r."status"::text, (r."expiresAt" <= clock_timestamp()) AS "expired"
          FROM "storefront_reservation_batch_items" i JOIN "inventory_reservations" r ON r."id"=i."reservationId"
          WHERE i."batchId"=${batchId}::uuid ORDER BY i."variantId"`;
        if (existing.length !== items.length || existing.some((row) => row.status !== 'ACTIVE' || row.expired)) throw new ConflictException('Reservation batch is no longer active');
        return { batchId, expiresAt: batch.expiresAt, reservations: existing.map(({ variantId, reservationId }) => ({ variantId, reservationId })) };
      }
      const location = await tx.stockLocation.findUnique({ where: { branchId_type: { branchId: 'boutique', type: 'SHELF' } } });
      if (!location) throw new NotFoundException('Boutique shelf unavailable');
      const reservations: { variantId: string; reservationId: string }[] = [];
      for (const item of items) {
        // Lock in canonical variant order to prevent partial overselling and
        // avoid deadlocks between carts containing the same variants.
        const stocks = await tx.$queryRaw<{ id: string; pairCount: number; reservedPairs: number; status: string }[]>`
          SELECT s."id", s."pairCount", s."reservedPairs", p."status"::text AS "status"
          FROM "shelf_stock" s JOIN "product_variants" v ON v."id"=s."variantId" JOIN "products" p ON p."id"=v."productId"
          WHERE s."locationId"=${location.id}::uuid AND s."variantId"=${item.variantId}::uuid FOR UPDATE OF s`;
        const stock = stocks[0];
        if (!stock || stock.status !== 'ACTIVE' || stock.pairCount - stock.reservedPairs < item.quantity) throw new ConflictException('Insufficient boutique stock');
        const hold = await tx.inventoryReservation.create({ data: { variantId: item.variantId, locationId: location.id, quantity: item.quantity, referenceId: `web:${batchId}`, createdBy: 'web-checkout', expiresAt: batch.expiresAt, status: 'ACTIVE' } });
        await tx.shelfStock.update({ where: { id: stock.id }, data: { reservedPairs: { increment: item.quantity } } });
        await tx.$executeRaw`INSERT INTO "storefront_reservation_batch_items" ("batchId", "variantId", "reservationId") VALUES (${batchId}::uuid, ${item.variantId}::uuid, ${hold.id}::uuid)`;
        reservations.push({ variantId: item.variantId, reservationId: hold.id });
      }
      return { batchId, expiresAt: batch.expiresAt, reservations };
    });
  }
}
