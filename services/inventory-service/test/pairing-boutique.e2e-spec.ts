// Real-Postgres tests for the boutique wholesale pairing bypass (owner
// decision 2026-11-19): at boutique, wholesale orders take ANY size
// combination — the mirror pairing rule is fully disabled. Kisii/Oyugis keep
// the rule. Enforced server-side in inventory-service.
//
// Requires INVENTORY_TEST_DATABASE_URL pointing at a database whose name
// contains "test". The suite truncates tables before each test.

import { writeFileSync } from 'fs';
import { InventoryFeatureFlagsService } from '../src/features/features.service';
import { PairingService } from '../src/modules/pairing/services/pairing.service';
import { PrismaService } from '../src/prisma/prisma.service';
import {
  connectTestPrisma,
  truncateInventory,
} from './support/inventory-db';

jest.setTimeout(120_000);

const FEATURES_FILE = '/tmp/oasis-test-features.json';
process.env.FEATURES_FILE = FEATURES_FILE;

describe('Boutique wholesale pairing bypass (real Postgres)', () => {
  let prisma: PrismaService;
  let flags: InventoryFeatureFlagsService;
  let pairing: PairingService;

  beforeAll(async () => {
    writeFileSync(
      FEATURES_FILE,
      JSON.stringify({
        version: 1,
        flags: {
          'sales.boutique_wholesale_free_pairing': {
            default: false,
            branches: { boutique: true },
            description: 'e2e fixture — mirrors config/features.json',
          },
        },
      }),
    );
    prisma = connectTestPrisma();
    await prisma.$connect();
    flags = new InventoryFeatureFlagsService();
    pairing = new PairingService(prisma, flags);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await truncateInventory(prisma);
    for (const branchId of ['kisii', 'oyugis', 'boutique']) {
      await prisma.stockLocation.create({
        data: { branchId, type: 'SHELF' },
      });
    }
  });

  async function seedProductWithGroup() {
    const product = await prisma.product.create({ data: { name: `P-${Math.random()}` } });
    const sizeGroup = await prisma.productSizeGroup.create({
      data: {
        productId: product.id,
        name: '40-45',
        sizeRunMin: 40,
        sizeRunMax: 45,
        pairingRuleApplies: true, // Kisii/Oyugis enforce; boutique bypasses
        pairingLeniencyEnabled: true,
      },
    });
    const variants: Record<string, string> = {};
    for (const size of [40, 41, 42, 43, 44, 45]) {
      const v = await prisma.productVariant.create({
        data: {
          productId: product.id,
          sizeGroupId: sizeGroup.id,
          sku: `E2E-${sizeGroup.id.slice(0, 8)}-${size}`,
          size: String(size),
          wholesalePrice: 1000,
          retailPrice: 2000,
        },
      });
      variants[size] = v.id;
    }
    return { product, sizeGroup, variants };
  }

  it('boutique: a lone size 40 sails through (pairing fully off)', async () => {
    const { product, variants } = await seedProductWithGroup();
    const result = await pairing.validateWholesaleBasket({
      productId: product.id,
      branchId: 'boutique',
      basket: [{ variantId: variants[40], quantity: 3 }],
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('boutique: mixed unpaired sizes all pass', async () => {
    const { product, variants } = await seedProductWithGroup();
    const result = await pairing.validateWholesaleBasket({
      productId: product.id,
      branchId: 'boutique',
      basket: [
        { variantId: variants[40], quantity: 2 },
        { variantId: variants[43], quantity: 1 },
      ],
    });
    expect(result.valid).toBe(true);
  });

  it('kisii: a lone size 40 is rejected, 40+45 accepted', async () => {
    const { product, variants } = await seedProductWithGroup();
    const bad = await pairing.validateWholesaleBasket({
      productId: product.id,
      branchId: 'kisii',
      basket: [{ variantId: variants[40], quantity: 1 }],
    });
    expect(bad.valid).toBe(false);

    const ok = await pairing.validateWholesaleBasket({
      productId: product.id,
      branchId: 'kisii',
      basket: [
        { variantId: variants[40], quantity: 1 },
        { variantId: variants[45], quantity: 1 },
      ],
    });
    expect(ok.valid).toBe(true);
  });

  it('oyugis: bypass flag is boutique-only — enforced', async () => {
    const { product, variants } = await seedProductWithGroup();
    const result = await pairing.validateWholesaleBasket({
      productId: product.id,
      branchId: 'oyugis',
      basket: [{ variantId: variants[40], quantity: 1 }],
    });
    expect(result.valid).toBe(false);
  });
});
