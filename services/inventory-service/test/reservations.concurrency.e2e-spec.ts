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

import { ReservationStatus } from '@oasis/prisma-inventory';
import { PrismaService } from '../src/prisma/prisma.service';
import { ReservationsService } from '../src/modules/reservations/services/reservations.service';
import {
  connectTestPrisma,
  createShelfLocation,
  createShelfRow,
  createVariant,
  silentLogger,
  truncateInventory,
} from './support/inventory-db';

const ITERATIONS = 25;

// Each race runs ITERATIONS times against a real database.
jest.setTimeout(120_000);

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
    prisma = connectTestPrisma();
    await prisma.$connect();
    svc = new ReservationsService(silentLogger as any, prisma, {} as any);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await truncateInventory(prisma);
  });

  // Creates one product variant with a SHELF location and a shelf_stock row.
  async function setupShelf(pairCount: number, reservedPairs: number) {
    const variant = await createVariant(prisma);
    const location = await createShelfLocation(prisma, `branch-${Math.random()}`);
    const shelf = await createShelfRow(prisma, location.id, variant.id, pairCount, reservedPairs);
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
      await truncateInventory(prisma);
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
      await truncateInventory(prisma);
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
      await truncateInventory(prisma);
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

  it('a lapsed sale cannot consume stock reserved for another order', async () => {
    const s = await setupShelf(3, 2);
    const lapsed = await createReservation(s, { quantity: 2, status: ReservationStatus.EXPIRED });
    const active = await createReservation(s, { quantity: 2, status: ReservationStatus.ACTIVE });
    await expect(svc.completeReservation(lapsed.id)).rejects.toThrow();
    expect(await statusOf(lapsed.id)).toBe(ReservationStatus.EXPIRED);
    expect(await shelfRow(s.shelfId)).toMatchObject({ pairCount: 3, reservedPairs: 2 });
    await svc.completeReservation(active.id);
    expect(await shelfRow(s.shelfId)).toMatchObject({ pairCount: 1, reservedPairs: 0 });
    await expect(svc.completeReservation(lapsed.id)).rejects.toThrow();
  });

  // ─── Two sales of lapsed holds racing for the same pairs ────────────────

  it(`two sales of lapsed holds cannot oversell the shelf (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await truncateInventory(prisma);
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
