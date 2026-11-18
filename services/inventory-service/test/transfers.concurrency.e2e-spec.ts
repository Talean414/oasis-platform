// Real-Postgres concurrency tests for shelf-to-shelf transfers.
//
// Covers the two races that can oversell a shelf: two transfers taking the
// same free pairs, and a transfer taking pairs a reservation is about to hold.

import { ReservationStatus } from '@oasis/prisma-inventory';
import { PrismaService } from '../src/prisma/prisma.service';
import { ReservationsService } from '../src/modules/reservations/services/reservations.service';
import { TransfersService } from '../src/modules/transfers/services/transfers.service';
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

describe('Transfers under concurrency (real Postgres)', () => {
  let prisma: PrismaService;
  let transfers: TransfersService;
  let reservations: ReservationsService;

  beforeAll(async () => {
    prisma = connectTestPrisma();
    await prisma.$connect();
    transfers = new TransfersService(prisma, {} as any, {} as any);
    reservations = new ReservationsService(silentLogger as any, prisma, {} as any);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await truncateInventory(prisma);
  });

  // Source branch shelf with `pairCount` pairs of one variant.
  async function setupSource(pairCount: number) {
    const variant = await createVariant(prisma);
    const source = await createShelfLocation(prisma, `src-${Math.random()}`);
    const shelf = await createShelfRow(prisma, source.id, variant.id, pairCount, 0);
    return { variantId: variant.id, sourceBranchId: source.branchId, shelfId: shelf.id, locationId: source.id };
  }

  async function newDestBranch(variantId: string) {
    const dest = await createShelfLocation(prisma, `dst-${Math.random()}`);
    return dest.branchId;
  }

  it(`two transfers cannot both take the last free pairs (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await truncateInventory(prisma);
      const src = await setupSource(3);
      const destA = await newDestBranch(src.variantId);
      const destB = await newDestBranch(src.variantId);

      const results = await Promise.allSettled([
        transfers.transferInventory({ variantId: src.variantId, sourceBranchId: src.sourceBranchId, destinationBranchId: destA, quantity: 2 }),
        transfers.transferInventory({ variantId: src.variantId, sourceBranchId: src.sourceBranchId, destinationBranchId: destB, quantity: 2 }),
      ]);

      expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);

      const source = await prisma.shelfStock.findUniqueOrThrow({ where: { id: src.shelfId } });
      expect(source.pairCount).toBe(1);
      expect(source.reservedPairs).toBe(0);

      // Pairs that left the source must have arrived exactly once.
      const arrived = await prisma.shelfStock.aggregate({
        where: { variantId: src.variantId, locationId: { not: src.locationId } },
        _sum: { pairCount: true },
      });
      expect(arrived._sum.pairCount).toBe(2);
    }
  });

  it(`a transfer and a reservation cannot both take the same free pairs (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await truncateInventory(prisma);
      const src = await setupSource(3);
      const dest = await newDestBranch(src.variantId);

      const results = await Promise.allSettled([
        transfers.transferInventory({ variantId: src.variantId, sourceBranchId: src.sourceBranchId, destinationBranchId: dest, quantity: 2 }),
        reservations.reserveInventory({
          branchId: src.sourceBranchId,
          variantId: src.variantId,
          quantity: 2,
          referenceId: `order-${i}`,
          createdBy: 'test',
          expiresAt: new Date(Date.now() + 3600_000).toISOString(),
        }),
      ]);

      expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);

      const source = await prisma.shelfStock.findUniqueOrThrow({ where: { id: src.shelfId } });
      // Whichever side won, free stock must never go negative.
      expect(source.pairCount - source.reservedPairs).toBeGreaterThanOrEqual(0);

      const active = await prisma.inventoryReservation.findMany({
        where: { variantId: src.variantId, status: ReservationStatus.ACTIVE },
      });
      const held = active.reduce((sum, r) => sum + r.quantity, 0);
      expect(source.reservedPairs).toBe(held);
    }
  });
});
