// Real-Postgres concurrency tests for shelf reservations.
//
// These run against a live database (no mocks for storage) because the bugs
// they guard against only appear when two transactions interleave:
//   - releaseReservation vs. the expiry cron (double release)
//   - completeReservation vs. a concurrent release (double decrement)
//   - two sales of a lapsed hold racing for the same pairs (oversell)
//
// Requires INVENTORY_TEST_DATABASE_URL pointing at a database whose name
// contains "test". The suite truncates inventory tables before each test.

import { ConfigService } from '@nestjs/config';
import { ReservationStatus } from '@oasis/prisma-inventory';
import { PrismaService } from '../src/prisma/prisma.service';
import { ReservationsService } from '../src/modules/reservations/services/reservations.service';

const DATABASE_URL = process.env.INVENTORY_TEST_DATABASE_URL;
const ITERATIONS = 25;

const logger = { info: () => undefined, warn: () => undefined, error: () => undefined };

function pastDate(): Date {
  return new Date(Date.now() - 60_000);
}

function futureDate(): Date {
  return new Date(Date.now() + 60 * 60_000);
}

describe('Reservations under concurrency (real Postgres)', () => {
  let prisma: PrismaService;
  let svc: ReservationsService;

  beforeAll(async () => {
    if (!DATABASE_URL) {
      throw new Error('INVENTORY_TEST_DATABASE_URL is required for concurrency tests');
    }
    if (!/test/i.test(new URL(DATABASE_URL).pathname)) {
      throw new Error('Refusing to run: INVENTORY_TEST_DATABASE_URL must point at a database whose name contains "test"');
    }
    const config = { get: (key: string) => (key === 'DATABASE_URL' ? DATABASE_URL : undefined) } as unknown as ConfigService;
    prisma = new PrismaService(config);
    await prisma.$connect();
    svc = new ReservationsService(logger as any, prisma, {} as any);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await prisma.$executeRawUnsafe(`
      TRUNCATE "inventory_reservations", "shelf_stock", "boutique_color_counts",
        "inventory_movements", "packaged_stock", "shipment_lines", "shipments",
        "product_variants", "packaging_units", "product_size_groups",
        "stock_locations", "products" RESTART IDENTITY CASCADE
    `);
  });

  // Creates one product variant with a SHELF location and a shelf_stock row.
  async function setupShelf(pairCount: number, reservedPairs: number) {
    const product = await prisma.product.create({ data: { name: `P-${Math.random()}` } });
    const sizeGroup = await prisma.productSizeGroup.create({
      data: { productId: product.id, name: 'Run', sizeRunMin: 36, sizeRunMax: 41 },
    });
    const variant = await prisma.productVariant.create({
      data: {
        productId: product.id,
        sizeGroupId: sizeGroup.id,
        sku: `SKU-${Math.random()}`,
        size: '38',
        wholesalePrice: 100,
        retailPrice: 150,
      },
    });
    const location = await prisma.stockLocation.create({
      data: { branchId: `branch-${Math.random()}`, type: 'SHELF' },
    });
    const shelf = await prisma.shelfStock.create({
      data: { locationId: location.id, variantId: variant.id, pairCount, reservedPairs },
    });
    return { variantId: variant.id, locationId: location.id, shelfId: shelf.id };
  }

  async function createReservation(
    setup: { variantId: string; locationId: string },
    opts: { quantity: number; status?: ReservationStatus; expiresAt?: Date },
  ) {
    return prisma.inventoryReservation.create({
      data: {
        variantId: setup.variantId,
        locationId: setup.locationId,
        quantity: opts.quantity,
        referenceId: `order-${Math.random()}`,
        createdBy: 'test',
        expiresAt: opts.expiresAt ?? futureDate(),
        status: opts.status ?? ReservationStatus.ACTIVE,
      },
    });
  }

  async function shelfRow(shelfId: string) {
    return prisma.shelfStock.findUniqueOrThrow({ where: { id: shelfId } });
  }

  async function statusOf(reservationId: string) {
    return (await prisma.inventoryReservation.findUniqueOrThrow({ where: { id: reservationId } })).status;
  }

  // ─── Sequential sanity ──────────────────────────────────────────────────

  it('release twice only returns the pairs once', async () => {
    const s = await setupShelf(10, 4);
    const r = await createReservation(s, { quantity: 4 });

    await svc.releaseReservation(r.id);
    await svc.releaseReservation(r.id);

    const shelf = await shelfRow(s.shelfId);
    expect(shelf.reservedPairs).toBe(0);
    expect(shelf.pairCount).toBe(10);
    expect(await statusOf(r.id)).toBe(ReservationStatus.RELEASED);
  });

  it('complete twice only consumes the pairs once', async () => {
    const s = await setupShelf(10, 4);
    const r = await createReservation(s, { quantity: 4 });

    await svc.completeReservation(r.id);
    await svc.completeReservation(r.id);

    const shelf = await shelfRow(s.shelfId);
    expect(shelf.reservedPairs).toBe(0);
    expect(shelf.pairCount).toBe(6);
    expect(await statusOf(r.id)).toBe(ReservationStatus.COMPLETED);
  });

  // ─── releaseReservation vs. expiry cron ─────────────────────────────────

  it(`release vs expiry cron never releases the same pairs twice (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await prisma.$executeRawUnsafe(`TRUNCATE "inventory_reservations", "shelf_stock", "product_variants", "product_size_groups", "stock_locations", "products" RESTART IDENTITY CASCADE`);
      const s = await setupShelf(10, 4);
      const r = await createReservation(s, { quantity: 4, expiresAt: pastDate() });

      const [release] = await Promise.allSettled([
        svc.releaseReservation(r.id),
        svc.expireReservations(),
      ]);
      expect(release.status).toBe('fulfilled');

      const shelf = await shelfRow(s.shelfId);
      expect(shelf.reservedPairs).toBe(0);
      expect(shelf.pairCount).toBe(10);
      expect([ReservationStatus.RELEASED, ReservationStatus.EXPIRED]).toContain(await statusOf(r.id));
    }
  });

  // ─── completeReservation vs. release ────────────────────────────────────

  it(`complete vs release on the same hold keeps stock consistent (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await prisma.$executeRawUnsafe(`TRUNCATE "inventory_reservations", "shelf_stock", "product_variants", "product_size_groups", "stock_locations", "products" RESTART IDENTITY CASCADE`);
      const s = await setupShelf(10, 4);
      const r = await createReservation(s, { quantity: 4 });

      await Promise.allSettled([svc.completeReservation(r.id), svc.releaseReservation(r.id)]);

      const shelf = await shelfRow(s.shelfId);
      const status = await statusOf(r.id);
      expect(shelf.reservedPairs).toBe(0);
      if (status === ReservationStatus.COMPLETED) {
        expect(shelf.pairCount).toBe(6);
      } else {
        expect(status).toBe(ReservationStatus.RELEASED);
        expect(shelf.pairCount).toBe(10);
      }
    }
  });

  // ─── completeReservation vs. expiry cron ────────────────────────────────

  it(`complete vs expiry cron never overwrites a completed sale (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await prisma.$executeRawUnsafe(`TRUNCATE "inventory_reservations", "shelf_stock", "product_variants", "product_size_groups", "stock_locations", "products" RESTART IDENTITY CASCADE`);
      const s = await setupShelf(10, 4);
      const r = await createReservation(s, { quantity: 4, expiresAt: pastDate() });

      await Promise.allSettled([svc.completeReservation(r.id), svc.expireReservations()]);

      const shelf = await shelfRow(s.shelfId);
      const status = await statusOf(r.id);
      expect(shelf.reservedPairs).toBe(0);
      if (status === ReservationStatus.COMPLETED) {
        expect(shelf.pairCount).toBe(6);
      } else {
        expect([ReservationStatus.RELEASED, ReservationStatus.EXPIRED]).toContain(status);
        expect(shelf.pairCount).toBe(10);
      }
    }
  });

  // ─── Two sales of lapsed holds racing for the same pairs ────────────────

  it(`two sales of lapsed holds cannot oversell the shelf (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await prisma.$executeRawUnsafe(`TRUNCATE "inventory_reservations", "shelf_stock", "product_variants", "product_size_groups", "stock_locations", "products" RESTART IDENTITY CASCADE`);
      // Only 3 pairs on the shelf; each lapsed hold wants 2.
      const s = await setupShelf(3, 0);
      const r1 = await createReservation(s, { quantity: 2, status: ReservationStatus.EXPIRED });
      const r2 = await createReservation(s, { quantity: 2, status: ReservationStatus.EXPIRED });

      const results = await Promise.allSettled([svc.completeReservation(r1.id), svc.completeReservation(r2.id)]);

      const fulfilled = results.filter((r) => r.status === 'fulfilled').length;
      expect(fulfilled).toBe(1);

      const shelf = await shelfRow(s.shelfId);
      expect(shelf.pairCount).toBe(1);
      expect(shelf.reservedPairs).toBe(0);
      expect(shelf.pairCount).toBeGreaterThanOrEqual(0);
    }
  });
});
