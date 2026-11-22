// Real-Postgres tests for the exchange restock endpoint (Step 8):
// POST /movements/restock as invoked internally by order-service. Branch
// resolution and variant validation happen server-side.
//
// Requires INVENTORY_TEST_DATABASE_URL pointing at a database whose name
// contains "test". The suite truncates tables before each test.

import { MovementsService } from '../src/modules/movements/services/movements.service';
import { InventoryService } from '../src/modules/inventory/services/inventory.service';
import { PrismaService } from '../src/prisma/prisma.service';
import {
  connectTestPrisma,
  createShelfLocation,
  createVariant,
  silentLogger,
  truncateInventory,
} from './support/inventory-db';

jest.setTimeout(120_000);

describe('restockForBranch (real Postgres)', () => {
  let prisma: PrismaService;
  let movements: MovementsService;

  beforeAll(async () => {
    prisma = connectTestPrisma();
    await prisma.$connect();
    const inventory = new InventoryService(prisma);
    movements = new MovementsService(silentLogger as any, prisma, inventory);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await truncateInventory(prisma);
    await createShelfLocation(prisma, 'kisii');
  });

  it('restocks the SHELF for the branch, creating the shelf row if needed', async () => {
    const variant = await createVariant(prisma);

    const movement = await movements.restockForBranch({
      branchId: 'kisii',
      variantId: variant.id,
      quantity: 3,
      performedBy: 'user-1',
      reason: 'Exchange: size does not fit',
      referenceId: '11111111-1111-1111-1111-111111111111',
    });

    expect(movement.type).toBe('RETURN');
    expect(movement.quantity).toBe(3);

    const shelf = await prisma.shelfStock.findFirst({ where: { variantId: variant.id } });
    expect(shelf?.pairCount).toBe(3);

    const shelfLocation = await prisma.stockLocation.findUniqueOrThrow({
      where: { branchId_type: { branchId: 'kisii', type: 'SHELF' } },
    });
    expect(movement.locationId).toBe(shelfLocation.id);
    expect(movement.performedBy).toBe('user-1');
    expect(movement.referenceId).toBe('11111111-1111-1111-1111-111111111111');
  });

  it('increments an existing shelf row rather than duplicating it', async () => {
    const variant = await createVariant(prisma);
    const first = await movements.restockForBranch({
      branchId: 'kisii',
      variantId: variant.id,
      quantity: 2,
      performedBy: 'user-1',
    });
    const second = await movements.restockForBranch({
      branchId: 'kisii',
      variantId: variant.id,
      quantity: 1,
      performedBy: 'user-2',
    });

    expect(second.locationId).toBe(first.locationId);
    const shelf = await prisma.shelfStock.findFirst({ where: { variantId: variant.id } });
    expect(shelf?.pairCount).toBe(3);
    expect(await prisma.shelfStock.count()).toBe(1);
  });

  it('refuses a variant that does not exist', async () => {
    await expect(
      movements.restockForBranch({
        branchId: 'kisii',
        variantId: '22222222-2222-2222-2222-222222222222',
        quantity: 1,
        performedBy: 'user-1',
      }),
    ).rejects.toThrow('Variant');
  });

  it('refuses when the branch has no SHELF location', async () => {
    const variant = await createVariant(prisma);
    await expect(
      movements.restockForBranch({
        branchId: 'nowhere-branch',
        variantId: variant.id,
        quantity: 1,
        performedBy: 'user-1',
      }),
    ).rejects.toThrow('SHELF');
  });
});
