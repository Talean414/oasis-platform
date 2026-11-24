// Exercises actual HTTP relays and controllers backed by isolated real test
// databases. Never use production/development databases or truncate them.
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import request from 'supertest';
import { randomUUID } from 'crypto';
import { PrismaService as InventoryPrisma } from '../../inventory-service/src/prisma/prisma.service';
import { InventoryController } from '../../inventory-service/src/modules/inventory/controllers/inventory.controller';
import { InventoryService } from '../../inventory-service/src/modules/inventory/services/inventory.service';
import { DeliveryPackingController } from '../../inventory-service/src/modules/products/controllers/delivery-packing.controller';
import { DeliveryPackingService } from '../../inventory-service/src/modules/products/services/delivery-packing.service';
import { PrismaService as OrderPrisma } from '../../order-service/src/prisma/prisma.service';
import { DeliveryController } from '../../order-service/src/modules/delivery/delivery.controller';
import { DeliveryService } from '../../order-service/src/modules/delivery/delivery.service';
import { StorefrontSettingsController } from '../../order-service/src/modules/delivery/storefront-settings.controller';
import { StorefrontSettingsService, StorefrontSettings } from '../../order-service/src/modules/delivery/storefront-settings.service';
import { StorefrontController } from '../src/modules/gateway/storefront.controller';
import { FeatureFlagsService } from '../src/features/features.service';
import { InventoryProxyService } from '../src/proxies/inventory-proxy.service';
import { OrdersProxyService } from '../src/proxies/orders-proxy.service';

jest.setTimeout(120000);
function testUrl(name: string): string {
  const url = process.env[name];
  if (!url || !/test/i.test(new URL(url).pathname)) throw new Error(`${name} must point to a test database`);
  return url;
}
function config(url: string): ConfigService { return { get: (key: string) => key === 'DATABASE_URL' ? url : undefined } as ConfigService; }
async function start(app: INestApplication) { app.setGlobalPrefix('api'); await app.listen(0, '127.0.0.1'); return `http://127.0.0.1:${app.getHttpServer().address().port}`; }

describe('storefront delivery HTTP integration', () => {
  let inventoryDb: InventoryPrisma; let orderDb: OrderPrisma;
  let inventoryApp: INestApplication; let orderApp: INestApplication; let gatewayApp: INestApplication;
  let service: DeliveryService; let settings: StorefrontSettingsService; let original: StorefrontSettings;
  let productId: string; let variantId: string; let shelfId: string; let locationId: string; let createdLocation = false;
  let channelId: string; let destinationId: string;
  beforeAll(async () => {
    inventoryDb = new InventoryPrisma(config(testUrl('INVENTORY_TEST_DATABASE_URL')));
    orderDb = new OrderPrisma(config(testUrl('ORDER_TEST_DATABASE_URL')));
    await inventoryDb.$connect(); await orderDb.$connect();
    const location = await inventoryDb.stockLocation.findUnique({ where: { branchId_type: { branchId: 'boutique', type: 'SHELF' } } });
    if (location) locationId = location.id;
    else { const created = await inventoryDb.stockLocation.create({ data: { branchId: 'boutique', type: 'SHELF' } }); locationId = created.id; createdLocation = true; }
    const product = await inventoryDb.product.create({ data: { name: 'HTTP estimate test' } }); productId = product.id;
    const variant = await inventoryDb.productVariant.create({ data: { productId, sku: `HTTP-${randomUUID()}`, size: '40', retailPrice: 1200, wholesalePrice: 500 } }); variantId = variant.id;
    const shelf = await inventoryDb.shelfStock.create({ data: { locationId, variantId, pairCount: 5, reservedPairs: 0 } }); shelfId = shelf.id;
    const packing = new DeliveryPackingService(inventoryDb); await packing.set(variantId, { weightGrams: 1200, bulky: false, updatedBy: 'integration-test' });
    service = new DeliveryService(orderDb); settings = new StorefrontSettingsService(orderDb); original = await settings.get();
    await settings.update({ catalogueEnabled: true, pickupEnabled: false, deliveryEnabled: true, version: original.version, updatedBy: 'integration-test' });
    const channel = await service.createChannel({ name: `Test carrier ${randomUUID()}`, method: 'BUS', enabled: true, handlingFeeCents: 5000 }); channelId = channel.id;
    const destination = await service.createBranch(channelId, { name: 'Office', town: 'Test town', enabled: true }); destinationId = destination.id;
    await service.replaceTiers(destinationId, [{ minWeightGrams: 1, maxWeightGrams: 7000, bulky: false, feeCents: 25000 }]);

    const inventoryModule = await Test.createTestingModule({ controllers: [InventoryController, DeliveryPackingController], providers: [InventoryService, DeliveryPackingService, { provide: InventoryPrisma, useValue: inventoryDb }] }).compile();
    inventoryApp = inventoryModule.createNestApplication(); const inventoryUrl = await start(inventoryApp);
    const orderModule = await Test.createTestingModule({ controllers: [DeliveryController, StorefrontSettingsController], providers: [DeliveryService, StorefrontSettingsService, { provide: OrderPrisma, useValue: orderDb }] }).compile();
    orderApp = orderModule.createNestApplication(); const orderUrl = await start(orderApp);
    const gatewayModule = await Test.createTestingModule({ imports: [HttpModule], controllers: [StorefrontController], providers: [InventoryProxyService, OrdersProxyService, { provide: FeatureFlagsService, useValue: { isEnabled: () => true } }, { provide: ConfigService, useValue: { getOrThrow: (key: string) => key === 'services.inventory' ? inventoryUrl : orderUrl } }] }).compile();
    gatewayApp = gatewayModule.createNestApplication(); await start(gatewayApp);
  });
  afterAll(async () => {
    await gatewayApp?.close(); await inventoryApp?.close(); await orderApp?.close();
    // Nest app close invokes Prisma lifecycle hooks; reconnect for cleanup.
    if (orderDb) {
      await orderDb.$connect();
      if (destinationId) { await orderDb.$executeRaw`DELETE FROM "delivery_channel_rate_tiers" WHERE "branchId"=${destinationId}::uuid`; await orderDb.$executeRaw`DELETE FROM "delivery_channel_branches" WHERE "id"=${destinationId}::uuid`; }
      if (channelId) await orderDb.$executeRaw`DELETE FROM "delivery_channels" WHERE "id"=${channelId}::uuid`;
      if (original) await orderDb.$executeRaw`UPDATE "storefront_settings" SET "catalogueEnabled"=${original.catalogueEnabled}, "pickupEnabled"=${original.pickupEnabled}, "deliveryEnabled"=${original.deliveryEnabled}, "version"=${original.version}, "updatedBy"=${original.updatedBy}, "updatedAt"=${original.updatedAt} WHERE "branchId"='boutique'`;
      await orderDb.$disconnect();
    }
    if (inventoryDb) {
      await inventoryDb.$connect();
      if (variantId) await inventoryDb.$executeRaw`DELETE FROM "delivery_packing_profiles" WHERE "variantId"=${variantId}::uuid`;
      if (shelfId) await inventoryDb.shelfStock.delete({ where: { id: shelfId } });
      if (variantId) await inventoryDb.productVariant.delete({ where: { id: variantId } });
      if (productId) await inventoryDb.product.delete({ where: { id: productId } });
      if (createdLocation) await inventoryDb.stockLocation.delete({ where: { id: locationId } });
      await inventoryDb.$disconnect();
    }
  });
  it('relays live inventory and rate data and returns an itemised estimate', async () => {
    const result = await request(gatewayApp.getHttpServer()).post('/api/public/storefront/delivery-estimate').send({ items: [{ variantId, quantity: 2 }], destinationId }).expect(201);
    expect(result.body).toMatchObject({ subtotalCents: 240000, delivery: { carrierFeeCents: 25000, handlingFeeCents: 5000, totalCents: 30000 }, totalCents: 270000, reservesStock: false });
    expect((await inventoryDb.shelfStock.findUnique({ where: { id: shelfId } }))?.reservedPairs).toBe(0);
  });
  it('lists enabled routes and fails closed when delivery is disabled', async () => {
    const options = await request(gatewayApp.getHttpServer()).get('/api/public/storefront/delivery-options').expect(200);
    const channel = options.body.channels.find((c: any) => c.id === channelId);
    expect(channel.destinations).toContainEqual({ id: destinationId, name: 'Office', town: 'Test town' });
    const current = await settings.get();
    await settings.update({ catalogueEnabled: true, pickupEnabled: false, deliveryEnabled: false, version: current.version, updatedBy: 'integration-test' });
    await request(gatewayApp.getHttpServer()).get('/api/public/storefront/delivery-options').expect(404);
    await request(gatewayApp.getHttpServer()).post('/api/public/storefront/delivery-estimate').send({ items: [{ variantId, quantity: 1 }], destinationId }).expect(404);
    const disabled = await settings.get();
    await settings.update({ catalogueEnabled: true, pickupEnabled: false, deliveryEnabled: true, version: disabled.version, updatedBy: 'integration-test' });
  });
  it('rejects quantities exceeding boutique shelf stock', async () => {
    await request(gatewayApp.getHttpServer()).post('/api/public/storefront/delivery-estimate').send({ items: [{ variantId, quantity: 6 }], destinationId }).expect(409);
  });
  it('refuses missing weight, disabled destination and browser-supplied weight', async () => {
    await request(gatewayApp.getHttpServer()).post('/api/public/storefront/delivery-estimate').send({ items: [{ variantId, quantity: 1 }], destinationId, weightGrams: 1 }).expect(400);
    await inventoryDb.$executeRaw`DELETE FROM "delivery_packing_profiles" WHERE "variantId"=${variantId}::uuid`;
    await request(gatewayApp.getHttpServer()).post('/api/public/storefront/delivery-estimate').send({ items: [{ variantId, quantity: 1 }], destinationId }).expect(409);
    await new DeliveryPackingService(inventoryDb).set(variantId, { weightGrams: 1200, bulky: false, updatedBy: 'integration-test' });
    await service.updateBranch(destinationId, { name: 'Office', town: 'Test town', enabled: false });
    await request(gatewayApp.getHttpServer()).post('/api/public/storefront/delivery-estimate').send({ items: [{ variantId, quantity: 1 }], destinationId }).expect(409);
  });
});
