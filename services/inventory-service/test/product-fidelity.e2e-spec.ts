// Real-Postgres tests for product record fidelity (Step 3, owner decision
// D3, 2026-11-20): company-issued product-level art number (unique), design,
// colours and images. SKU stays the internal per-variant fcode.
//
// Requires INVENTORY_TEST_DATABASE_URL pointing at a database whose name
// contains "test". The suite truncates tables before each test.

import {
  ProductsService,
} from '../src/modules/products/services/products.service';
import { PrismaService } from '../src/prisma/prisma.service';
import {
  connectTestPrisma,
  silentLogger,
  truncateInventory,
} from './support/inventory-db';

jest.setTimeout(120_000);

describe('Product record fidelity (art number / design / colours / images)', () => {
  let prisma: PrismaService;
  let products: ProductsService;

  beforeAll(async () => {
    prisma = connectTestPrisma();
    await prisma.$connect();
    products = new ProductsService(silentLogger as never, prisma);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await truncateInventory(prisma);
  });

  const base = {
    sku: 'TN190',
    name: 'Nike TN 190',
    wholesalePrice: 1500,
    retailPrice: 3000,
  };

  it('creates a product with art number, design, colours and images', async () => {
    const created = await products.createProduct({
      ...base,
      artNumber: 'TN 190',
      design: 'TN Requin',
      colours: 'Black/White, Red',
      images: 'https://example.com/a.jpg, https://example.com/b.jpg',
    });
    expect(created).not.toBeNull();
    expect(created!.artNumber).toBe('TN 190');
    expect(created!.design).toBe('TN Requin');
    expect(created!.colours).toBe('Black/White, Red');
    expect(created!.images).toContain('b.jpg');
  });

  it('rejects a duplicate art number with a 409-class conflict', async () => {
    await products.createProduct({ ...base, artNumber: 'TN 190' });
    await expect(
      products.createProduct({ ...base, sku: 'TN190B', name: 'Nike TN 190 Bred', artNumber: 'TN 190' }),
    ).rejects.toThrow(/TN 190/);
  });

  it('normalizes empty art number to NULL so multiple art-number-less products coexist', async () => {
    await products.createProduct({ ...base, artNumber: '   ' });
    await products.createProduct({ ...base, sku: 'TN191', name: 'Nike TN 191', artNumber: '' });
    const count = await prisma.product.count();
    expect(count).toBe(2);
  });

  it('finds a product by its art number (unique lookup)', async () => {
    await products.createProduct({ ...base, artNumber: 'TN 190' });
    const found = await prisma.product.findUnique({ where: { artNumber: 'TN 190' } });
    expect(found?.name).toBe('Nike TN 190');
  });

  it('updates design/colours/images and can clear them', async () => {
    const created = await products.createProduct({ ...base, design: 'Requin', colours: 'Red' });
    expect(created).not.toBeNull();
    expect(created).not.toBeNull();
    const updated = await products.updateProduct(created!.id, {
      design: 'Air Max TN',
      colours: 'Black/White',
      images: 'https://example.com/primary.jpg',
    });
    expect(updated).not.toBeNull();
    expect(updated!.design).toBe('Air Max TN');
    expect(updated!.colours).toBe('Black/White');
    const cleared = await products.updateProduct(created!.id, { images: '', design: null });
    expect(cleared).not.toBeNull();
    expect(cleared!.images).toBeNull();
    expect(cleared!.design).toBeNull();
  });

  it('refuses to reassign an art number owned by another product', async () => {
    await products.createProduct({ ...base, artNumber: 'TN 190' });
    const other = await products.createProduct({ ...base, sku: 'TN200', name: 'Nike TN 200', artNumber: 'TN 200' });
    expect(other).not.toBeNull();
    expect(other).not.toBeNull();
    await expect(
      products.updateProduct(other!.id, { artNumber: 'TN 190' }),
    ).rejects.toThrow(/TN 190/);
    // unchanged after failed reassignment
    const reloaded = await prisma.product.findUnique({ where: { id: other!.id } });
    expect(reloaded?.artNumber).toBe('TN 200');
  });

  it('allows keeping the art number when updating an unrelated field', async () => {
    const created = await products.createProduct({ ...base, artNumber: 'TN 190' });
    expect(created).not.toBeNull();
    expect(created).not.toBeNull();
    const updated = await products.updateProduct(created!.id, { artNumber: 'TN 190', name: 'Nike TN 190 Refurbished' });
    expect(updated).not.toBeNull();
    expect(updated!.artNumber).toBe('TN 190');
    expect(updated!.name).toBe('Nike TN 190 Refurbished');
  });
});
