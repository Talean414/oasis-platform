import { randomUUID } from 'crypto';
import { ConflictException } from '@nestjs/common';
import { connectTestPrisma } from './support/inventory-db';
import { PrismaService } from '../src/prisma/prisma.service';
import { StorefrontHoldsService } from '../src/modules/reservations/services/storefront-holds.service';

describe('atomic storefront holds (real Postgres)', () => {
  let prisma: PrismaService; let holds: StorefrontHoldsService;
  let locationId: string; let createdLocation = false; let productId: string;
  const variants: string[] = []; const shelfIds: string[] = []; const batches: string[] = [];
  beforeAll(async () => {
    prisma = connectTestPrisma(); await prisma.$connect(); holds = new StorefrontHoldsService(prisma);
    const existing = await prisma.stockLocation.findUnique({ where: { branchId_type: { branchId: 'boutique', type: 'SHELF' } } });
    if (existing) locationId = existing.id; else { const row = await prisma.stockLocation.create({ data: { branchId: 'boutique', type: 'SHELF' } }); locationId = row.id; createdLocation = true; }
    const product = await prisma.product.create({ data: { name: 'Hold batch test' } }); productId = product.id;
    for (const size of ['40', '41']) {
      const variant = await prisma.productVariant.create({ data: { productId, sku: `HOLD-${randomUUID()}`, size, retailPrice: 1000, wholesalePrice: 500 } }); variants.push(variant.id);
      const stock = await prisma.shelfStock.create({ data: { locationId, variantId: variant.id, pairCount: 5 } }); shelfIds.push(stock.id);
    }
  });
  beforeEach(async () => {
    // Retire this suite's earlier holds before resetting its isolated fixtures.
    for (const batchId of batches) await prisma.$executeRaw`UPDATE "inventory_reservations" SET "status"='RELEASED', "releasedAt"=now() WHERE "id" IN (SELECT "reservationId" FROM "storefront_reservation_batch_items" WHERE "batchId"=${batchId}::uuid) AND "status"='ACTIVE'`;
    for (const id of shelfIds) await prisma.shelfStock.update({ where: { id }, data: { pairCount: 5, reservedPairs: 0 } });
  });
  afterAll(async () => {
    for (const id of batches) {
      const links = await prisma.$queryRaw<{ reservationId: string }[]>`SELECT "reservationId" FROM "storefront_reservation_batch_items" WHERE "batchId"=${id}::uuid`;
      await prisma.$executeRaw`DELETE FROM "storefront_reservation_batch_items" WHERE "batchId"=${id}::uuid`;
      for (const link of links) await prisma.inventoryReservation.delete({ where: { id: link.reservationId } });
      await prisma.$executeRaw`DELETE FROM "storefront_reservation_batches" WHERE "id"=${id}::uuid`;
    }
    for (const id of shelfIds) await prisma.shelfStock.delete({ where: { id } });
    for (const id of variants) await prisma.productVariant.delete({ where: { id } });
    if (productId) await prisma.product.delete({ where: { id: productId } });
    if (createdLocation) await prisma.stockLocation.delete({ where: { id: locationId } });
    await prisma.$disconnect();
  });
  it('concurrent identical retries return one set of holds', async () => {
    const batchId = randomUUID(); batches.push(batchId);
    const input = { batchId, items: variants.map((variantId) => ({ variantId, quantity: 2 })) };
    const [a, b] = await Promise.all([holds.reserve(input), holds.reserve(input)]);
    expect(a.reservations).toEqual(b.reservations);
    expect(a.reservations).toHaveLength(2);
    for (const id of shelfIds) expect((await prisma.shelfStock.findUniqueOrThrow({ where: { id } })).reservedPairs).toBe(2);
    await expect(holds.reserve({ ...input, items: [{ variantId: variants[0], quantity: 1 }] })).rejects.toBeInstanceOf(ConflictException);
  });
  it('rolls back every item if one is unavailable', async () => {
    const batchId = randomUUID(); batches.push(batchId);
    await expect(holds.reserve({ batchId, items: [{ variantId: variants[0], quantity: 1 }, { variantId: variants[1], quantity: 6 }] })).rejects.toBeInstanceOf(ConflictException);
    for (const id of shelfIds) expect((await prisma.shelfStock.findUniqueOrThrow({ where: { id } })).reservedPairs).toBe(0);
    const rows = await prisma.$queryRaw<any[]>`SELECT "id" FROM "storefront_reservation_batches" WHERE "id"=${batchId}::uuid`;
    expect(rows).toHaveLength(0);
  });
  it('competing carts cannot both reserve the last stock', async () => {
    const ids = [randomUUID(), randomUUID()]; batches.push(...ids);
    const results = await Promise.allSettled(ids.map((batchId) => holds.reserve({ batchId, items: [{ variantId: variants[0], quantity: 4 }] })));
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect((await prisma.shelfStock.findUniqueOrThrow({ where: { id: shelfIds[0] } })).reservedPairs).toBe(4);
  });
  it('releases the whole bag exactly once, including concurrent retries', async () => {
    const batchId = randomUUID(); batches.push(batchId);
    const input = { batchId, items: variants.map((variantId) => ({ variantId, quantity: 2 })) };
    await holds.reserve(input);
    const results = await Promise.all([holds.release(batchId), holds.release(batchId)]);
    expect(results.map((r) => r.released).sort()).toEqual([0, 2]);
    for (const id of shelfIds) expect((await prisma.shelfStock.findUniqueOrThrow({ where: { id } })).reservedPairs).toBe(0);
    await expect(holds.reserve(input)).rejects.toBeInstanceOf(ConflictException);
  });
  it('rolls back release if any hold has already been completed', async () => {
    const batchId = randomUUID(); batches.push(batchId);
    const input = { batchId, items: variants.map((variantId) => ({ variantId, quantity: 1 })) };
    const result = await holds.reserve(input);
    await prisma.inventoryReservation.update({ where: { id: result.reservations[0].reservationId }, data: { status: 'COMPLETED' } });
    await expect(holds.release(batchId)).rejects.toBeInstanceOf(ConflictException);
    for (const id of shelfIds) expect((await prisma.shelfStock.findUniqueOrThrow({ where: { id } })).reservedPairs).toBe(1);
  });
  it('completes a whole bag once across concurrent retries and refuses later cancellation', async () => {
    const batchId = randomUUID(); batches.push(batchId);
    const input = { batchId, items: variants.map((variantId) => ({ variantId, quantity: 2 })) };
    await holds.reserve(input);
    const results = await Promise.all([holds.complete(input), holds.complete(input)]);
    expect(results.map((r) => r.alreadyCompleted).sort()).toEqual([false, true]);
    for (const id of shelfIds) expect(await prisma.shelfStock.findUniqueOrThrow({ where: { id } })).toMatchObject({ pairCount: 3, reservedPairs: 0 });
    await expect(holds.release(batchId)).rejects.toBeInstanceOf(ConflictException);
    await expect(holds.complete({ ...input, items: [{ variantId: variants[0], quantity: 1 }] })).rejects.toBeInstanceOf(ConflictException);
  });
  it('rolls back all items when a lapsed hold would consume someone else’s stock', async () => {
    const batchId = randomUUID(); batches.push(batchId);
    const input = { batchId, items: variants.map((variantId) => ({ variantId, quantity: 2 })) };
    const result = await holds.reserve(input);
    const second = result.reservations.find((r) => r.variantId === variants[1])!;
    await prisma.inventoryReservation.update({ where: { id: second.reservationId }, data: { status: 'EXPIRED' } });
    await prisma.shelfStock.update({ where: { id: shelfIds[1] }, data: { pairCount: 2, reservedPairs: 2 } });
    await expect(holds.complete(input)).rejects.toBeInstanceOf(ConflictException);
    expect(await prisma.shelfStock.findUniqueOrThrow({ where: { id: shelfIds[0] } })).toMatchObject({ pairCount: 5, reservedPairs: 2 });
    expect((await prisma.inventoryReservation.findUniqueOrThrow({ where: { id: second.reservationId } })).status).toBe('EXPIRED');
    await prisma.shelfStock.update({ where: { id: shelfIds[1] }, data: { reservedPairs: 0 } });
    expect((await holds.complete(input)).status).toBe('COMPLETED');
    expect(await prisma.shelfStock.findUniqueOrThrow({ where: { id: shelfIds[0] } })).toMatchObject({ pairCount: 3, reservedPairs: 0 });
    expect(await prisma.shelfStock.findUniqueOrThrow({ where: { id: shelfIds[1] } })).toMatchObject({ pairCount: 0, reservedPairs: 0 });
  });
  it('verification never creates a missing hold and rejects released holds', async () => {
    const missing = randomUUID(); batches.push(missing);
    await expect(holds.verify({ batchId: missing, items: [{ variantId: variants[0], quantity: 1 }] })).rejects.toBeInstanceOf(ConflictException);
    expect((await prisma.shelfStock.findUniqueOrThrow({ where: { id: shelfIds[0] } })).reservedPairs).toBe(0);
    const batchId = randomUUID(); batches.push(batchId); const input = { batchId, items: [{ variantId: variants[0], quantity: 1 }] };
    await holds.reserve(input);
    expect((await holds.verify(input)).reservations).toHaveLength(1);
    await holds.release(batchId);
    await expect(holds.verify(input)).rejects.toBeInstanceOf(ConflictException);
  });
  it('records cancellation before a delayed reserve arrives', async () => {
    const batchId = randomUUID(); batches.push(batchId);
    expect(await holds.release(batchId)).toEqual({ batchId, released: 0 });
    expect(await holds.release(batchId)).toEqual({ batchId, released: 0 });
    await expect(holds.reserve({ batchId, items: [{ variantId: variants[0], quantity: 1 }] })).rejects.toBeInstanceOf(ConflictException);
    expect((await prisma.shelfStock.findUniqueOrThrow({ where: { id: shelfIds[0] } })).reservedPairs).toBe(0);
  });
  it('does not silently re-reserve a settled hold on replay', async () => {
    const batchId = randomUUID(); batches.push(batchId); const input = { batchId, items: [{ variantId: variants[0], quantity: 1 }] };
    const result = await holds.reserve(input);
    await prisma.inventoryReservation.update({ where: { id: result.reservations[0].reservationId }, data: { status: 'RELEASED' } });
    await expect(holds.reserve(input)).rejects.toBeInstanceOf(ConflictException);
  });
  it('refuses replay of an expired batch', async () => {
    const batchId = randomUUID(); batches.push(batchId); const input = { batchId, items: [{ variantId: variants[0], quantity: 1 }] };
    await holds.reserve(input);
    await prisma.$executeRaw`UPDATE "storefront_reservation_batches" SET "expiresAt"=clock_timestamp()-interval '1 second' WHERE "id"=${batchId}::uuid`;
    await expect(holds.reserve(input)).rejects.toBeInstanceOf(ConflictException);
  });
});
