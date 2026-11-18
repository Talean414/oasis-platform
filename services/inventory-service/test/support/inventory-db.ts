// Shared helpers for real-Postgres inventory tests.
//
// Requires INVENTORY_TEST_DATABASE_URL pointing at a database whose name
// contains "test". Helpers truncate inventory tables, so never point this at
// a real database.

import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../src/prisma/prisma.service';

export function connectTestPrisma(): PrismaService {
  const url = process.env.INVENTORY_TEST_DATABASE_URL;
  if (!url) {
    throw new Error('INVENTORY_TEST_DATABASE_URL is required for concurrency tests');
  }
  if (!/test/i.test(new URL(url).pathname)) {
    throw new Error(
      'Refusing to run: INVENTORY_TEST_DATABASE_URL must point at a database whose name contains "test"',
    );
  }
  const config = { get: (key: string) => (key === 'DATABASE_URL' ? url : undefined) } as unknown as ConfigService;
  return new PrismaService(config);
}

export const silentLogger = { info: () => undefined, warn: () => undefined, error: () => undefined };

export async function truncateInventory(prisma: PrismaService) {
  await prisma.$executeRawUnsafe(`
    TRUNCATE "inventory_reservations", "shelf_stock", "boutique_color_counts",
      "inventory_movements", "packaged_stock", "shipment_lines", "shipments",
      "product_variants", "packaging_units", "product_size_groups",
      "stock_locations", "products" RESTART IDENTITY CASCADE
  `);
}

export async function createShelfLocation(prisma: PrismaService, branchId: string) {
  return prisma.stockLocation.create({ data: { branchId, type: 'SHELF' } });
}

export async function createVariant(prisma: PrismaService) {
  const product = await prisma.product.create({ data: { name: `P-${Math.random()}` } });
  const sizeGroup = await prisma.productSizeGroup.create({
    data: { productId: product.id, name: 'Run', sizeRunMin: 36, sizeRunMax: 41 },
  });
  return prisma.productVariant.create({
    data: {
      productId: product.id,
      sizeGroupId: sizeGroup.id,
      sku: `SKU-${Math.random()}`,
      size: '38',
      wholesalePrice: 100,
      retailPrice: 150,
    },
  });
}

export async function createShelfRow(
  prisma: PrismaService,
  locationId: string,
  variantId: string,
  pairCount: number,
  reservedPairs: number,
) {
  return prisma.shelfStock.create({
    data: { locationId, variantId, pairCount, reservedPairs },
  });
}
