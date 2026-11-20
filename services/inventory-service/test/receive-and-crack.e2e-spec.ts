// Real-Postgres tests for two receiving-flow features:
//   1. Direct-to-branch receive — a delivery that skips the global warehouse
//      and lands in the branch back store (destinationBranchId).
//   2. Per-size crack-open breakdown — the caller distributes the unpacked
//      pairs across sizes exactly, instead of the default even split.
//
// Requires INVENTORY_TEST_DATABASE_URL pointing at a database whose name
// contains "test". The suite truncates tables before each test.

import { ConfigService } from '@nestjs/config';
import { GlobalInventoryService } from '../src/modules/global-inventory/services/global-inventory.service';
import { InventoryService } from '../src/modules/inventory/services/inventory.service';
import { PrismaService } from '../src/prisma/prisma.service';
import {
  connectTestPrisma,
  silentLogger,
  truncateInventory,
} from './support/inventory-db';

jest.setTimeout(120_000);

const PAIRS_PER_SACK = 20;
const SIZES = ['36', '37', '38', '39'] as const;

describe('Direct-to-branch receive and per-size crack-open (real Postgres)', () => {
  let prisma: PrismaService;
  let globalInventory: GlobalInventoryService;
  let inventory: InventoryService;

  beforeAll(async () => {
    prisma = connectTestPrisma();
    await prisma.$connect();
    const realtime = {
      emitInventoryUpdated: jest.fn().mockResolvedValue({}),
    };
    globalInventory = new GlobalInventoryService(silentLogger as any, prisma, realtime as any);
    inventory = new InventoryService(prisma);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await truncateInventory(prisma);
    await prisma.stockLocation.create({
      data: { branchId: 'global', type: 'WAREHOUSE' },
    });
    await prisma.stockLocation.create({
      data: { branchId: 'kisii', type: 'BACK_STORE' },
    });
    await prisma.stockLocation.create({
      data: { branchId: 'kisii', type: 'SHELF' },
    });
  });

  async function seed() {
    const product = await prisma.product.create({ data: { name: `P-${Math.random()}` } });
    const sizeGroup = await prisma.productSizeGroup.create({
      data: { productId: product.id, name: '36-39', sizeRunMin: 36, sizeRunMax: 39 },
    });
    const variants = await Promise.all(
      SIZES.map((size) =>
        prisma.productVariant.create({
          data: {
            productId: product.id,
            sizeGroupId: sizeGroup.id,
            sku: `SKU-${size}-${Math.random()}`,
            size,
            wholesalePrice: 100,
            retailPrice: 150,
          },
        }),
      ),
    );
    const sack = await prisma.packagingUnit.create({
      data: {
        productId: product.id,
        sizeGroupId: sizeGroup.id,
        unitType: 'SACK',
        name: 'Sack',
        countOfChild: PAIRS_PER_SACK,
      },
    });
    return { product, sizeGroup, variants, sack };
  }

  async function backStoreStockId(branchId: string) {
    const backStore = await prisma.stockLocation.findUniqueOrThrow({
      where: { branchId_type: { branchId, type: 'BACK_STORE' } },
    });
    const row = await prisma.packagedStock.findFirstOrThrow({
      where: { locationId: backStore.id },
    });
    return row.id;
  }

  it('receives to the warehouse by default', async () => {
    const { product, sizeGroup, sack } = await seed();
    await globalInventory.receivePackagedStock({
      productId: product.id,
      sizeGroupId: sizeGroup.id,
      packagingUnitId: sack.id,
      unitCount: 3,
      performedBy: 'tester',
    });

    const warehouse = await prisma.stockLocation.findUniqueOrThrow({
      where: { branchId_type: { branchId: 'global', type: 'WAREHOUSE' } },
    });
    const rows = await prisma.packagedStock.findMany({ where: { locationId: warehouse.id } });
    expect(rows).toHaveLength(1);
    expect(rows[0].unitCount).toBe(3);

    const kisiiBackStore = await prisma.stockLocation.findUniqueOrThrow({
      where: { branchId_type: { branchId: 'kisii', type: 'BACK_STORE' } },
    });
    const kisiiRows = await prisma.packagedStock.findMany({ where: { locationId: kisiiBackStore.id } });
    expect(kisiiRows).toHaveLength(0);
  });

  it('receives direct to a branch back store when destinationBranchId is set', async () => {
    const { product, sizeGroup, sack } = await seed();
    await globalInventory.receivePackagedStock({
      productId: product.id,
      sizeGroupId: sizeGroup.id,
      packagingUnitId: sack.id,
      unitCount: 2,
      performedBy: 'tester',
      destinationBranchId: 'kisii',
    });

    const kisiiBackStore = await prisma.stockLocation.findUniqueOrThrow({
      where: { branchId_type: { branchId: 'kisii', type: 'BACK_STORE' } },
    });
    const rows = await prisma.packagedStock.findMany({ where: { locationId: kisiiBackStore.id } });
    expect(rows).toHaveLength(1);
    expect(rows[0].unitCount).toBe(2);

    const warehouse = await prisma.stockLocation.findUniqueOrThrow({
      where: { branchId_type: { branchId: 'global', type: 'WAREHOUSE' } },
    });
    const warehouseRows = await prisma.packagedStock.findMany({ where: { locationId: warehouse.id } });
    expect(warehouseRows).toHaveLength(0);

    const movement = await prisma.inventoryMovement.findFirstOrThrow({
      where: { locationId: kisiiBackStore.id, type: 'PURCHASE' },
    });
    expect(movement.performedBy).toBe('tester');
  });

  it('refuses a direct receive for a branch with no back store', async () => {
    const { product, sizeGroup, sack } = await seed();
    await expect(
      globalInventory.receivePackagedStock({
        productId: product.id,
        sizeGroupId: sizeGroup.id,
        packagingUnitId: sack.id,
        unitCount: 1,
        performedBy: 'tester',
        destinationBranchId: 'nowhere',
      }),
    ).rejects.toThrow('No BACK_STORE location');
    expect(await prisma.packagedStock.count()).toBe(0);
  });

  it('cracks open with the default even split', async () => {
    const { product, sizeGroup, sack } = await seed();
    await globalInventory.receivePackagedStock({
      productId: product.id,
      sizeGroupId: sizeGroup.id,
      packagingUnitId: sack.id,
      unitCount: 2,
      performedBy: 'tester',
      destinationBranchId: 'kisii',
    });
    const stockId = await backStoreStockId('kisii');

    const result = await inventory.crackOpenUnits({
      branchId: 'kisii',
      stockId,
      unitsToCrack: 1,
      performedBy: 'tester',
    });

    expect(result.pairsAdded).toBe(PAIRS_PER_SACK);
    expect(result.sizeBreakdown).toEqual([
      { variantId: expect.any(String), size: '36', pairs: 5 },
      { variantId: expect.any(String), size: '37', pairs: 5 },
      { variantId: expect.any(String), size: '38', pairs: 5 },
      { variantId: expect.any(String), size: '39', pairs: 5 },
    ]);

    const shelf = await prisma.shelfStock.findMany({
      where: { location: { branchId: 'kisii', type: 'SHELF' } },
    });
    expect(shelf.reduce((sum, r) => sum + r.pairCount, 0)).toBe(PAIRS_PER_SACK);
  });

  it('cracks open with an exact per-size breakdown', async () => {
    const { product, sizeGroup, variants, sack } = await seed();
    await globalInventory.receivePackagedStock({
      productId: product.id,
      sizeGroupId: sizeGroup.id,
      packagingUnitId: sack.id,
      unitCount: 1,
      performedBy: 'tester',
      destinationBranchId: 'kisii',
    });
    const stockId = await backStoreStockId('kisii');

    // Supplier packed a lopsided sack: 12 pairs of 36, 2 each of 37–39.
    const breakdown = [
      { variantId: variants[0].id, pairs: 12 },
      { variantId: variants[1].id, pairs: 2 },
      { variantId: variants[2].id, pairs: 3 },
      { variantId: variants[3].id, pairs: 3 },
    ];
    const result = await inventory.crackOpenUnits({
      branchId: 'kisii',
      stockId,
      unitsToCrack: 1,
      performedBy: 'tester',
      sizeBreakdown: breakdown,
    });

    expect(result.pairsAdded).toBe(PAIRS_PER_SACK);

    const shelf = await prisma.shelfStock.findMany({
      where: { location: { branchId: 'kisii', type: 'SHELF' } },
      include: { variant: true },
    });
    const pairsBySize = Object.fromEntries(shelf.map((r) => [r.variant.size, r.pairCount]));
    expect(pairsBySize).toEqual({ '36': 12, '37': 2, '38': 3, '39': 3 });
  });

  it('rejects a breakdown that does not sum to the unpacked pairs — nothing is written', async () => {
    const { product, sizeGroup, variants, sack } = await seed();
    await globalInventory.receivePackagedStock({
      productId: product.id,
      sizeGroupId: sizeGroup.id,
      packagingUnitId: sack.id,
      unitCount: 1,
      performedBy: 'tester',
      destinationBranchId: 'kisii',
    });
    const stockId = await backStoreStockId('kisii');

    await expect(
      inventory.crackOpenUnits({
        branchId: 'kisii',
        stockId,
        unitsToCrack: 1,
        performedBy: 'tester',
        sizeBreakdown: [
          { variantId: variants[0].id, pairs: 10 },
          { variantId: variants[1].id, pairs: 2 },
        ],
      }),
    ).rejects.toThrow('sums to 12');

    // Packaged row untouched, no shelf rows, no movements.
    const row = await prisma.packagedStock.findFirstOrThrow({ where: { id: stockId } });
    expect(row.unitCount).toBe(1);
    expect(await prisma.shelfStock.count()).toBe(0);
    expect(await prisma.inventoryMovement.count({ where: { type: 'CRACK_OPEN' } })).toBe(0);
  });

  it('rejects a breakdown referencing a variant outside the size group', async () => {
    const { product, sizeGroup, variants, sack } = await seed();
    const other = await prisma.productVariant.create({
      data: {
        productId: product.id,
        sku: `OTHER-${Math.random()}`,
        size: '45',
        wholesalePrice: 1,
        retailPrice: 1,
      },
    });
    await globalInventory.receivePackagedStock({
      productId: product.id,
      sizeGroupId: sizeGroup.id,
      packagingUnitId: sack.id,
      unitCount: 1,
      performedBy: 'tester',
      destinationBranchId: 'kisii',
    });
    const stockId = await backStoreStockId('kisii');

    await expect(
      inventory.crackOpenUnits({
        branchId: 'kisii',
        stockId,
        unitsToCrack: 1,
        performedBy: 'tester',
        sizeBreakdown: [
          { variantId: other.id, pairs: 20 },
        ],
      }),
    ).rejects.toThrow('not part of size group');
  });
});
