// Internal order-to-inventory HTTP integration, using real test databases only.
import { randomBytes, randomUUID } from 'crypto';
import sharp from 'sharp';
import { ConfigService } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService as OrderPrisma } from '../src/prisma/prisma.service';
import { PrismaService as InventoryPrisma } from '../../inventory-service/src/prisma/prisma.service';
import { StorefrontHoldsService } from '../../inventory-service/src/modules/reservations/services/storefront-holds.service';
import { StorefrontHoldsController } from '../../inventory-service/src/modules/reservations/controllers/storefront-holds.controller';
import { InventoryClientService } from '../src/common/clients/inventory-client.service';
import { CheckoutIntentsService } from '../src/modules/checkout/checkout-intents.service';
import { CheckoutGuestAccessService } from '../src/modules/checkout/checkout-guest-access.service';
import { CheckoutHoldsService } from '../src/modules/checkout/checkout-holds.service';
import { CheckoutPricingService } from '../src/modules/checkout/checkout-pricing.service';
import { CheckoutOrdersService } from '../src/modules/checkout/checkout-orders.service';
import { CheckoutCancellationService } from '../src/modules/checkout/checkout-cancellation.service';
import { CheckoutRecoveryService } from '../src/modules/checkout/checkout-recovery.service';
import { CheckoutIssuesService } from '../src/modules/checkout/checkout-issues.service';
import { StorefrontDispatchService } from '../src/modules/checkout/storefront-dispatch.service';
import { CheckoutPaymentPreparationService } from '../src/modules/checkout/checkout-payment-preparation.service';
import { CheckoutSandboxPaymentService } from '../src/modules/checkout/checkout-sandbox-payment.service';
import { IpnInboxService } from '../src/modules/payments/services/ipn-inbox.service';
import { StkObservationsService } from '../src/modules/payments/services/stk-observations.service';
import { StorefrontIpnClaimService } from '../src/modules/payments/services/storefront-ipn-claim.service';
import { ProviderLedgerService } from '../src/modules/payments/services/provider-ledger.service';
import { StorefrontStockSettlementService } from '../src/modules/checkout/storefront-stock-settlement.service';
import { DeliveryService } from '../src/modules/delivery/delivery.service';
import { DeliveryZoneCardsService } from '../src/modules/delivery/delivery-zone-cards.service';
import { StorefrontSettings, StorefrontSettingsService } from '../src/modules/delivery/storefront-settings.service';
import { StorefrontPricingController } from '../../inventory-service/src/modules/products/controllers/storefront-pricing.controller';
import { StorefrontPricingService } from '../../inventory-service/src/modules/products/services/storefront-pricing.service';
import { DeliveryPackingController } from '../../inventory-service/src/modules/products/controllers/delivery-packing.controller';
import { DeliveryPackingService } from '../../inventory-service/src/modules/products/services/delivery-packing.service';

jest.setTimeout(120000);
function testUrl(name: string) { const url = process.env[name]; if (!url || !/test/i.test(new URL(url).pathname)) throw new Error(`${name} must target a test database`); return url; }
function config(url: string) { return { get: (key: string) => key === 'DATABASE_URL' ? url : undefined } as ConfigService; }

describe('internal checkout holds over HTTP', () => {
  let orderDb: OrderPrisma; let inventoryDb: InventoryPrisma; let app: INestApplication;
  let intents: CheckoutIntentsService; let coordinator: CheckoutHoldsService; let inventoryHolds: StorefrontHoldsService;
  let pricing: CheckoutPricingService; let checkoutOrders: CheckoutOrdersService; let cancellation: CheckoutCancellationService; let inventoryClient: InventoryClientService; let settings: StorefrontSettingsService; let originalSettings: StorefrontSettings; let delivery: DeliveryService; let channelId: string; let destinationId: string;
  let productId: string; let variantId: string; let shelfId: string; let locationId: string; let createdLocation = false;
  const intentIds: string[] = []; const inboxIds: string[] = [];
  beforeAll(async () => {
    orderDb = new OrderPrisma(config(testUrl('ORDER_TEST_DATABASE_URL'))); inventoryDb = new InventoryPrisma(config(testUrl('INVENTORY_TEST_DATABASE_URL')));
    await orderDb.$connect(); await inventoryDb.$connect();
    const existing = await inventoryDb.stockLocation.findUnique({ where: { branchId_type: { branchId: 'boutique', type: 'SHELF' } } });
    if (existing) locationId = existing.id; else { locationId = (await inventoryDb.stockLocation.create({ data: { branchId: 'boutique', type: 'SHELF' } })).id; createdLocation = true; }
    productId = (await inventoryDb.product.create({ data: { name: 'Checkout HTTP hold test' } })).id;
    variantId = (await inventoryDb.productVariant.create({ data: { productId, sku: `WEB-${randomUUID()}`, size: '40', retailPrice: 1000, wholesalePrice: 500 } })).id;
    shelfId = (await inventoryDb.shelfStock.create({ data: { locationId, variantId, pairCount: 5 } })).id;
    await new DeliveryPackingService(inventoryDb).set(variantId, { weightGrams: 1200, bulky: false, updatedBy: 'integration-test' });
    settings = new StorefrontSettingsService(orderDb); originalSettings = await settings.get();
    await settings.update({ catalogueEnabled: true, pickupEnabled: true, deliveryEnabled: true, version: originalSettings.version, updatedBy: 'integration-test' });
    delivery = new DeliveryService(orderDb);
    channelId = (await delivery.createChannel({ name: `Test ${randomUUID()}`, method: 'BUS', enabled: true, handlingFeeCents: 5000 })).id;
    destinationId = (await delivery.createBranch(channelId, { name: 'Desk', town: 'Town', enabled: true })).id;
    await delivery.replaceTiers(destinationId, [{ minWeightGrams: 1, maxWeightGrams: 7000, bulky: false, feeCents: 25000 }]);
    const module = await Test.createTestingModule({ controllers: [StorefrontHoldsController, StorefrontPricingController, DeliveryPackingController], providers: [StorefrontHoldsService, StorefrontPricingService, DeliveryPackingService, { provide: InventoryPrisma, useValue: inventoryDb }] }).compile();
    app = module.createNestApplication(); app.setGlobalPrefix('api'); await app.listen(0, '127.0.0.1');
    const base = `http://127.0.0.1:${app.getHttpServer().address().port}/api`;
    const clients = await Test.createTestingModule({ imports: [HttpModule], providers: [InventoryClientService, { provide: ConfigService, useValue: { getOrThrow: () => base } }] }).compile();
    intents = new CheckoutIntentsService(orderDb); coordinator = new CheckoutHoldsService(orderDb, clients.get(InventoryClientService)); inventoryHolds = new StorefrontHoldsService(inventoryDb);
    pricing = new CheckoutPricingService(orderDb, clients.get(InventoryClientService), delivery, settings, new DeliveryZoneCardsService(orderDb));
    inventoryClient = clients.get(InventoryClientService);
    checkoutOrders = new CheckoutOrdersService(orderDb, pricing, inventoryClient);
    cancellation = new CheckoutCancellationService(orderDb, inventoryClient);
  });
  afterAll(async () => {
    await app?.close();
    await inventoryDb?.$connect();
    for (const id of intentIds) {
      const rows = await inventoryDb.$queryRaw<{ reservationId: string }[]>`SELECT "reservationId" FROM "storefront_reservation_batch_items" WHERE "batchId"=${id}::uuid`;
      await inventoryDb.$executeRaw`DELETE FROM "storefront_reservation_batch_items" WHERE "batchId"=${id}::uuid`;
      for (const row of rows) await inventoryDb.inventoryReservation.delete({ where: { id: row.reservationId } });
      await inventoryDb.$executeRaw`DELETE FROM "storefront_reservation_batches" WHERE "id"=${id}::uuid`;
      const orders = await orderDb.$queryRaw<{ orderId: string }[]>`SELECT "orderId" FROM "storefront_orders" WHERE "intentId"=${id}::uuid`;
      for (const order of orders) { await orderDb.$executeRaw`DELETE FROM "storefront_dispatch_proof" WHERE "orderId"=${order.orderId}::uuid`; await orderDb.$executeRaw`DELETE FROM "mpesa_provider_allocations" WHERE "paymentId" IN (SELECT "id" FROM "order_payments" WHERE "orderId"=${order.orderId}::uuid)`; await orderDb.$executeRaw`DELETE FROM "storefront_ipn_claims" WHERE "orderId"=${order.orderId}::uuid`; await orderDb.$executeRaw`DELETE FROM "storefront_stock_settlement_jobs" WHERE "orderId"=${order.orderId}::uuid`; await orderDb.$executeRaw`DELETE FROM "storefront_payment_preparations" WHERE "orderId"=${order.orderId}::uuid`; await orderDb.$executeRaw`DELETE FROM "storefront_dispatch_audit" WHERE "orderId"=${order.orderId}::uuid`; await orderDb.$executeRaw`DELETE FROM "storefront_dispatch" WHERE "orderId"=${order.orderId}::uuid`; }
      await orderDb.$executeRaw`DELETE FROM "storefront_orders" WHERE "intentId"=${id}::uuid`;
      for (const order of orders) { await orderDb.orderApproval.deleteMany({ where: { orderId: order.orderId } }); await orderDb.orderPayment.deleteMany({ where: { orderId: order.orderId } }); await orderDb.orderItem.deleteMany({ where: { orderId: order.orderId } }); await orderDb.order.delete({ where: { id: order.orderId } }); }
      await orderDb.$executeRaw`DELETE FROM "storefront_checkout_intents" WHERE "id"=${id}::uuid`;
    }
    for (const id of inboxIds) {
      await orderDb.$executeRaw`DELETE FROM "mpesa_provider_observations" WHERE "transactionId" IN (SELECT t."id" FROM "mpesa_provider_transactions" t JOIN "mpesa_ipn_inbox" i ON i."transactionReference"=t."providerReference" WHERE i."id"=${id}::uuid)`;
      await orderDb.$executeRaw`DELETE FROM "mpesa_provider_transactions" WHERE "providerReference" IN (SELECT "transactionReference" FROM "mpesa_ipn_inbox" WHERE "id"=${id}::uuid)`;
      await orderDb.$executeRaw`DELETE FROM "mpesa_ipn_inbox" WHERE "id"=${id}::uuid`;
    }
    if (variantId) await inventoryDb.$executeRaw`DELETE FROM "delivery_packing_profiles" WHERE "variantId"=${variantId}::uuid`;
    if (destinationId) { await orderDb.$executeRaw`DELETE FROM "delivery_channel_rate_tiers" WHERE "branchId"=${destinationId}::uuid`; await orderDb.$executeRaw`DELETE FROM "delivery_channel_branches" WHERE "id"=${destinationId}::uuid`; }
    if (channelId) await orderDb.$executeRaw`DELETE FROM "delivery_channels" WHERE "id"=${channelId}::uuid`;
    if (originalSettings) await orderDb.$executeRaw`UPDATE "storefront_settings" SET "catalogueEnabled"=${originalSettings.catalogueEnabled}, "pickupEnabled"=${originalSettings.pickupEnabled}, "deliveryEnabled"=${originalSettings.deliveryEnabled}, "version"=${originalSettings.version}, "updatedBy"=${originalSettings.updatedBy}, "updatedAt"=${originalSettings.updatedAt} WHERE "branchId"='boutique'`;
    if (shelfId) await inventoryDb.shelfStock.delete({ where: { id: shelfId } });
    if (variantId) await inventoryDb.productVariant.delete({ where: { id: variantId } });
    if (productId) await inventoryDb.product.delete({ where: { id: productId } });
    if (createdLocation) await inventoryDb.stockLocation.delete({ where: { id: locationId } });
    await inventoryDb.$disconnect(); await orderDb.$disconnect();
  });
  async function draft() {
    const result = await intents.prepare(randomUUID(), { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
    intentIds.push(result.id); return result.id;
  }
  it('checks guest capability inside estimate, hold and order locks and strips private pricing data', async () => {
    const secret = randomBytes(32).toString('base64url'); const wrong = randomBytes(32).toString('base64url');
    const guest = new CheckoutGuestAccessService(orderDb, intents);
    const draft = await guest.prepare(randomUUID(), secret, { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
    intentIds.push(draft.id);
    await expect(pricing.estimateForGuest(draft.id, wrong)).rejects.toThrow('Checkout unavailable');
    await expect(coordinator.holdForGuest(draft.id, wrong)).rejects.toThrow('Checkout unavailable');
    const quote = await pricing.estimateForGuest(draft.id, secret);
    expect(JSON.stringify(quote)).not.toContain('wholesalePrice');
    const held = await coordinator.holdForGuest(draft.id, secret);
    expect(held).toMatchObject({ status: 'HELD' });
    expect(held).not.toHaveProperty('reservations');
    await expect(checkoutOrders.createForGuest(draft.id, wrong, quote.quoteHash, 'PICKUP')).rejects.toThrow('Checkout unavailable');
    const [a, b] = await Promise.all([checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP'), checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP')]);
    expect(a.orderId).toBe(b.orderId);
    await expect(coordinator.cancelForGuest(draft.id, secret)).rejects.toThrow('Checkout unavailable');
    await orderDb.$executeRaw`UPDATE "storefront_checkout_intents" SET "createdAt"=now()-interval '2 days', "expiresAt"=now()-interval '1 day' WHERE "id"=${draft.id}::uuid`;
    await expect(checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP')).rejects.toThrow('Checkout unavailable');
    await inventoryHolds.release(draft.id);
  });
  it('allows an authorized cancellation replay but never lets a wrong capability release stock', async () => {
    const secret = randomBytes(32).toString('base64url'); const guest = new CheckoutGuestAccessService(orderDb, intents);
    const draft = await guest.prepare(randomUUID(), secret, { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
    intentIds.push(draft.id); await coordinator.holdForGuest(draft.id, secret);
    await expect(coordinator.cancelForGuest(draft.id, randomBytes(32).toString('base64url'))).rejects.toThrow('Checkout unavailable');
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(2);
    expect((await coordinator.cancelForGuest(draft.id, secret)).status).toBe('CANCELLED');
    expect((await coordinator.cancelForGuest(draft.id, secret)).status).toBe('CANCELLED');
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(0);
    await expect(coordinator.holdForGuest(draft.id, secret)).rejects.toThrow('Checkout unavailable');
  });
  it('serializes guest cancellation against order creation', async () => {
    const secret = randomBytes(32).toString('base64url'); const guest = new CheckoutGuestAccessService(orderDb, intents);
    const draft = await guest.prepare(randomUUID(), secret, { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
    intentIds.push(draft.id); const quote = await pricing.estimateForGuest(draft.id, secret); await coordinator.holdForGuest(draft.id, secret);
    const [orderResult, cancelResult] = await Promise.allSettled([checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP'), coordinator.cancelForGuest(draft.id, secret)]);
    expect([orderResult, cancelResult].filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    if (orderResult.status === 'fulfilled') {
      expect(cancelResult.status).toBe('rejected');
      expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(2);
      await inventoryHolds.release(draft.id);
    } else {
      expect(cancelResult.status).toBe('fulfilled');
      expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(0);
      const orders = await orderDb.$queryRaw<any[]>`SELECT "orderId" FROM "storefront_orders" WHERE "intentId"=${draft.id}::uuid`;
      expect(orders).toHaveLength(0);
    }
  });
  it('prepares exactly one guest payment without sending a prompt, and blocks cancellation until abandoned', async () => {
    const secret = randomBytes(32).toString('base64url'); const guest = new CheckoutGuestAccessService(orderDb, intents);
    await inventoryDb.productVariant.update({ where: { id: variantId }, data: { retailPrice: '1000.01' } });
    try {
      const draft = await guest.prepare(randomUUID(), secret, { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
      intentIds.push(draft.id); const quote = await pricing.estimateForGuest(draft.id, secret); await coordinator.holdForGuest(draft.id, secret);
      const order = await checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP');
      const preparations = new CheckoutPaymentPreparationService(orderDb, inventoryClient); const key = randomUUID();
      await expect(preparations.prepare(draft.id, randomBytes(32).toString('base64url'), key)).rejects.toThrow('Checkout unavailable');
      const [first, second] = await Promise.all([preparations.prepare(draft.id, secret, key), preparations.prepare(draft.id, secret, key)]);
      expect(first).toEqual(second);
      expect(first).toMatchObject({ state: 'PREPARED', balanceCents: 200002, promptKes: 2001, noPromptSent: true });
      const issues = new CheckoutIssuesService(orderDb);
      expect((await issues.list()).paymentPreparations.items).toContainEqual(expect.objectContaining({ orderId: order.orderId, preparationId: first.preparationId, state: 'PREPARED', promptKes: '2001' }));
      await expect(preparations.prepare(draft.id, secret, randomUUID())).rejects.toThrow();
      await expect(cancellation.cancel(order.orderId, 'CUSTOMER')).rejects.toThrow();
      expect(await orderDb.orderPayment.count({ where: { orderId: order.orderId } })).toBe(0);
      const abandoned = await preparations.abandon(draft.id, secret, key);
      expect(abandoned).toMatchObject({ state: 'ABANDONED', noPromptSent: true });
      expect((await issues.list()).paymentPreparations.items).not.toContainEqual(expect.objectContaining({ orderId: order.orderId }));
      expect(await preparations.abandon(draft.id, secret, key)).toEqual(abandoned);
      expect(await preparations.prepare(draft.id, secret, key)).toEqual(abandoned);
      expect((await cancellation.cancel(order.orderId, 'CUSTOMER')).stockReleased).toBe(true);
    } finally { await inventoryDb.productVariant.update({ where: { id: variantId }, data: { retailPrice: 1000 } }); }
  });
  it('grants a send claim once and keeps a lost outcome uncertain without a retry or cancellation', async () => {
    const secret = randomBytes(32).toString('base64url'); const guest = new CheckoutGuestAccessService(orderDb, intents);
    const draft = await guest.prepare(randomUUID(), secret, { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
    intentIds.push(draft.id); const quote = await pricing.estimateForGuest(draft.id, secret); await coordinator.holdForGuest(draft.id, secret);
    const order = await checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP');
    const preparations = new CheckoutPaymentPreparationService(orderDb, inventoryClient); const key = randomUUID();
    const prep = await preparations.prepare(draft.id, secret, key);
    await expect(preparations.claimForPotentialSend(draft.id, randomBytes(32).toString('base64url'), key)).rejects.toThrow('Checkout unavailable');
    const [a, b] = await Promise.all([preparations.claimForPotentialSend(draft.id, secret, key), preparations.claimForPotentialSend(draft.id, secret, key)]);
    expect([a, b].filter((x) => x.claimed)).toHaveLength(1);
    expect([a, b].filter((x) => !x.claimed)).toEqual([expect.objectContaining({ state: 'SENDING', mayHaveBeenSent: true })]);
    await expect(preparations.abandon(draft.id, secret, key)).rejects.toThrow();
    await expect(cancellation.cancel(order.orderId, 'CUSTOMER')).rejects.toThrow();
    await expect(preparations.prepare(draft.id, secret, randomUUID())).rejects.toThrow();
    await orderDb.$executeRaw`UPDATE "storefront_payment_preparations" SET "updatedAt"=clock_timestamp()-interval '3 minutes' WHERE "id"=${prep.preparationId}::uuid`;
    expect(await preparations.markStaleClaimsUnknown()).toBeGreaterThanOrEqual(1);
    expect(await preparations.claimForPotentialSend(draft.id, secret, key)).toEqual({ claimed: false, state: 'UNKNOWN', mayHaveBeenSent: true });
    expect(await preparations.prepare(draft.id, secret, key)).toMatchObject({ state: 'UNKNOWN', noPromptSent: null });
    const issues = await new CheckoutIssuesService(orderDb).list();
    expect(issues.paymentPreparations.items).toContainEqual(expect.objectContaining({ orderId: order.orderId, preparationId: prep.preparationId, state: 'UNKNOWN', promptKes: '2000' }));
    expect(JSON.stringify(issues.paymentPreparations)).not.toContain('254712345678');
    expect(JSON.stringify(issues.paymentPreparations)).not.toContain(secret);
    await expect(preparations.abandon(draft.id, secret, key)).rejects.toThrow();
    expect(await orderDb.orderPayment.count({ where: { orderId: order.orderId } })).toBe(0);
    await inventoryHolds.release(draft.id); // test fixture only; no actual KCB call occurred
  });
  it.each(['accepted', 'timeout'] as const)('sandbox send %s is claimed once and never auto-credits or retries', async (outcome) => {
    const secret = randomBytes(32).toString('base64url'); const guest = new CheckoutGuestAccessService(orderDb, intents);
    const draft = await guest.prepare(randomUUID(), secret, { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
    intentIds.push(draft.id); const quote = await pricing.estimateForGuest(draft.id, secret); await coordinator.holdForGuest(draft.id, secret);
    const order = await checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP');
    const preparations = new CheckoutPaymentPreparationService(orderDb, inventoryClient); const key = randomUUID();
    const prep = await preparations.prepare(draft.id, secret, key);
    const checkoutId = `CO-${randomUUID()}`; const observations = new StkObservationsService(orderDb);
    const push = jest.fn(async () => {
      if (outcome === 'timeout') throw new Error('simulated lost response');
      // Simulates intake arriving before the sender persists the response ID.
      await observations.record({ checkoutRequestId: checkoutId, merchantRequestId: 'merchant', resultCode: 0, resultDesc: 'ok', metadata: { amountKes: 2000, receiptNumber: 'TEST-RECEIPT' } });
      return { checkoutRequestId: checkoutId, merchantRequestId: 'merchant', invoiceNumber: 'fixture', customerMessage: 'ok' };
    });
    const client = { assertCheckoutSandboxConfigured: jest.fn(), sandboxCheckoutStkPush: push };
    const sender = new CheckoutSandboxPaymentService(orderDb, preparations, client as any);
    await expect(sender.send(draft.id, randomBytes(32).toString('base64url'), key, '0712345678')).rejects.toThrow('Checkout unavailable');
    const results = await Promise.allSettled([sender.send(draft.id, secret, key, '0712345678'), sender.send(draft.id, secret, key, '0712345678')]);
    expect(push).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledWith(expect.objectContaining({ amountKes: 2000, phoneNumber: '254712345678', orderReference: expect.stringMatching(/^OAS-[A-F0-9]{8}$/) }));
    expect(results.filter((r) => r.status === 'rejected')).toHaveLength(outcome === 'timeout' ? 1 : 0);
    const attempts = await orderDb.$queryRaw<{ state: string; providerOrderReference: string; providerCheckoutRequestId: string | null }[]>`SELECT "state", "providerOrderReference", "providerCheckoutRequestId" FROM "storefront_payment_preparations" WHERE "id"=${prep.preparationId}::uuid`;
    expect(attempts[0]).toMatchObject({ state: 'UNKNOWN', providerOrderReference: expect.stringMatching(/^OAS-/), providerCheckoutRequestId: outcome === 'accepted' ? expect.stringMatching(/^CO-/) : null });
    expect(await sender.send(draft.id, secret, key, '0712345678')).toMatchObject({ sentNow: false, reconciliationRequired: true });
    expect(push).toHaveBeenCalledTimes(1);
    expect(await orderDb.orderPayment.count({ where: { orderId: order.orderId } })).toBe(0);
    expect((await observations.listForBoutiqueOrder(order.orderId)).items).toHaveLength(outcome === 'accepted' ? 1 : 0);
    if (outcome === 'accepted') await orderDb.$executeRaw`DELETE FROM "mpesa_stk_observations" WHERE "checkoutRequestId"=${checkoutId}`;
    await expect(cancellation.cancel(order.orderId, 'CUSTOMER')).rejects.toThrow();
    await inventoryHolds.release(draft.id); // fixture only: no real provider call
  });
  it('refuses a send claim if the verified inventory hold has expired after preparation', async () => {
    const secret = randomBytes(32).toString('base64url'); const guest = new CheckoutGuestAccessService(orderDb, intents);
    const draft = await guest.prepare(randomUUID(), secret, { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
    intentIds.push(draft.id); const quote = await pricing.estimateForGuest(draft.id, secret); await coordinator.holdForGuest(draft.id, secret);
    const order = await checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP');
    const preparations = new CheckoutPaymentPreparationService(orderDb, inventoryClient); const key = randomUUID();
    await preparations.prepare(draft.id, secret, key);
    await inventoryDb.$executeRaw`UPDATE "storefront_reservation_batches" SET "expiresAt"=clock_timestamp()-interval '1 second' WHERE "id"=${draft.id}::uuid`;
    await expect(preparations.claimForPotentialSend(draft.id, secret, key)).rejects.toThrow();
    expect(await preparations.prepare(draft.id, secret, key)).toMatchObject({ state: 'PREPARED', noPromptSent: true });
    await preparations.abandon(draft.id, secret, key); await cancellation.cancel(order.orderId, 'CUSTOMER');
  });
  it('serializes payment preparation against unpaid-order cancellation', async () => {
    const secret = randomBytes(32).toString('base64url'); const guest = new CheckoutGuestAccessService(orderDb, intents);
    const draft = await guest.prepare(randomUUID(), secret, { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'PICKUP' } });
    intentIds.push(draft.id); const quote = await pricing.estimateForGuest(draft.id, secret); await coordinator.holdForGuest(draft.id, secret);
    const order = await checkoutOrders.createForGuest(draft.id, secret, quote.quoteHash, 'PICKUP');
    const preparations = new CheckoutPaymentPreparationService(orderDb, inventoryClient); const key = randomUUID();
    const [prepareResult, cancelResult] = await Promise.allSettled([preparations.prepare(draft.id, secret, key), cancellation.cancel(order.orderId, 'CUSTOMER')]);
    expect([prepareResult, cancelResult].filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    if (prepareResult.status === 'fulfilled') {
      expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('PENDING');
      await preparations.abandon(draft.id, secret, key);
      await cancellation.cancel(order.orderId, 'CUSTOMER');
    } else {
      expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('CANCELLED');
      const rows = await orderDb.$queryRaw<any[]>`SELECT "id" FROM "storefront_payment_preparations" WHERE "orderId"=${order.orderId}::uuid`;
      expect(rows).toHaveLength(0);
    }
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(0);
  });
  it('atomically records an exact direct-IPN claim once and persists unfinished stock work', async () => {
    const id = await draft(); const quote = await pricing.estimate(id); await coordinator.hold(id);
    const order = await checkoutOrders.createPickup(id, quote.quoteHash);
    const inbox = new IpnInboxService(orderDb); const claims = new StorefrontIpnClaimService(orderDb, new ProviderLedgerService());
    async function payment(amount: string) {
      const ref = `TEST-${randomUUID()}`;
      // This seeds the verified-intake primitive as a fixture; signature checks are tested separately.
      await inbox.recordVerifiedAccount(Buffer.from(JSON.stringify({ transactionReference: ref, transactionAmount: amount })));
      const rows = await orderDb.$queryRaw<{ id: string }[]>`SELECT "id" FROM "mpesa_ipn_inbox" WHERE "transactionReference"=${ref}`;
      inboxIds.push(rows[0].id); return rows[0].id;
    }
    const wrong = await payment('1999'); const first = await payment('2000'); const another = await payment('2000');
    await expect(claims.claim(wrong, order.orderId, 'admin-test')).rejects.toThrow();
    expect(await orderDb.orderPayment.count({ where: { orderId: order.orderId } })).toBe(0);
    const [a, b] = await Promise.all([claims.claim(first, order.orderId, 'admin-test'), claims.claim(first, order.orderId, 'admin-test')]);
    expect(a.paymentId).toBe(b.paymentId);
    expect([a.alreadyClaimed, b.alreadyClaimed].sort()).toEqual([false, true]);
    expect(await orderDb.orderPayment.count({ where: { orderId: order.orderId } })).toBe(1);
    const links = await orderDb.$queryRaw<{ paymentId: string }[]>`SELECT a."paymentId" FROM "mpesa_provider_allocations" a JOIN "mpesa_provider_transactions" t ON t."id"=a."transactionId" JOIN "mpesa_ipn_inbox" i ON i."transactionReference"=t."providerReference" WHERE i."id"=${first}::uuid`;
    expect(links).toEqual([{ paymentId: a.paymentId }]);
    expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('APPROVED');
    const jobs = await orderDb.$queryRaw<{ state: string }[]>`SELECT "state" FROM "storefront_stock_settlement_jobs" WHERE "orderId"=${order.orderId}::uuid`;
    expect(jobs).toEqual([{ state: 'PENDING' }]);
    await expect(claims.claim(another, order.orderId, 'admin-test')).rejects.toThrow();
    const settlement = new StorefrontStockSettlementService(orderDb, inventoryClient);
    const complete = inventoryClient.completeStorefrontBatch.bind(inventoryClient);
    const lost = jest.spyOn(inventoryClient, 'completeStorefrontBatch').mockImplementationOnce(async (...args) => { await complete(...args); throw new Error('response lost'); });
    try {
      await expect(settlement.settle(order.orderId)).rejects.toThrow('response lost');
      expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('APPROVED');
      expect(await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).toMatchObject({ pairCount: 3, reservedPairs: 0 });
      const results = await Promise.all([settlement.settle(order.orderId), settlement.settle(order.orderId)]);
      expect(results.map((r) => r.alreadySettled).sort()).toEqual([false, true]);
      expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('COMPLETED');
      expect(await orderDb.orderPayment.count({ where: { orderId: order.orderId } })).toBe(1);
      expect(await orderDb.orderApproval.count({ where: { orderId: order.orderId, newStatus: 'COMPLETED' } })).toBe(1);
      expect(await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).toMatchObject({ pairCount: 3, reservedPairs: 0 });
      const done = await orderDb.$queryRaw<{ state: string }[]>`SELECT "state" FROM "storefront_stock_settlement_jobs" WHERE "orderId"=${order.orderId}::uuid`;
      expect(done[0].state).toBe('DONE');
    } finally {
      lost.mockRestore();
      await inventoryDb.shelfStock.update({ where: { id: shelfId }, data: { pairCount: 5, reservedPairs: 0 } }); // fixture reset only
    }
  });
  it('rolls back the entire claim when the provider ledger conflicts', async () => {
    const id = await draft(); const quote = await pricing.estimate(id); await coordinator.hold(id);
    const order = await checkoutOrders.createPickup(id, quote.quoteHash);
    const ref = `TEST-${randomUUID()}`;
    await new IpnInboxService(orderDb).recordVerifiedAccount(Buffer.from(JSON.stringify({ transactionReference: ref, transactionAmount: '2000' })));
    const rows = await orderDb.$queryRaw<{ id: string }[]>`SELECT "id" FROM "mpesa_ipn_inbox" WHERE "transactionReference"=${ref}`;
    inboxIds.push(rows[0].id);
    const ledger = new ProviderLedgerService();
    await orderDb.$transaction((tx) => ledger.observe(tx, { providerReference: ref, eventKey: `stk-${randomUUID()}`, channel: 'UNSIGNED_STK', amountCents: 199900 }));
    await expect(new StorefrontIpnClaimService(orderDb, ledger).claim(rows[0].id, order.orderId, 'admin-test')).rejects.toThrow('Conflicting provider transaction amount');
    expect(await orderDb.orderPayment.count({ where: { orderId: order.orderId } })).toBe(0);
    expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('PENDING');
    expect(await orderDb.$queryRaw<any[]>`SELECT "orderId" FROM "storefront_stock_settlement_jobs" WHERE "orderId"=${order.orderId}::uuid`).toHaveLength(0);
    expect(await orderDb.$queryRaw<any[]>`SELECT "inboxId" FROM "storefront_ipn_claims" WHERE "inboxId"=${rows[0].id}::uuid`).toHaveLength(0);
    await inventoryHolds.release(id);
  });
  it('does not claim one verified inbox entry against two orders concurrently', async () => {
    const id1 = await draft(); const q1 = await pricing.estimate(id1); await coordinator.hold(id1); const first = await checkoutOrders.createPickup(id1, q1.quoteHash);
    const id2 = await draft(); const q2 = await pricing.estimate(id2); await coordinator.hold(id2); const second = await checkoutOrders.createPickup(id2, q2.quoteHash);
    const ref = `TEST-${randomUUID()}`;
    await new IpnInboxService(orderDb).recordVerifiedAccount(Buffer.from(JSON.stringify({ transactionReference: ref, transactionAmount: '2000' })));
    const rows = await orderDb.$queryRaw<{ id: string }[]>`SELECT "id" FROM "mpesa_ipn_inbox" WHERE "transactionReference"=${ref}`;
    inboxIds.push(rows[0].id);
    const claims = new StorefrontIpnClaimService(orderDb, new ProviderLedgerService());
    const outcomes = await Promise.allSettled([claims.claim(rows[0].id, first.orderId, 'admin-test'), claims.claim(rows[0].id, second.orderId, 'admin-test')]);
    expect(outcomes.filter((outcome) => outcome.status === 'fulfilled')).toHaveLength(1);
    const payments = await orderDb.orderPayment.findMany({ where: { orderId: { in: [first.orderId, second.orderId] } } });
    expect(payments).toHaveLength(1);
    await inventoryHolds.release(id1); await inventoryHolds.release(id2);
  });
  it('holds once across concurrent retries and cancels once', async () => {
    const id = await draft();
    const [a, b] = await Promise.all([coordinator.hold(id), coordinator.hold(id)]);
    expect(a.reservations).toEqual(b.reservations);
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(2);
    expect(await coordinator.cancel(id)).toMatchObject({ status: 'CANCELLED' });
    expect(await coordinator.cancel(id)).toMatchObject({ status: 'CANCELLED' });
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(0);
    await expect(coordinator.hold(id)).rejects.toThrow();
    const rows = await orderDb.$queryRaw<{ request: unknown }[]>`SELECT "request" FROM "storefront_checkout_intents" WHERE "id"=${id}::uuid`;
    expect(rows[0].request).toBeNull();
  });
  it('recovers when inventory committed but the order-side response was lost', async () => {
    const id = await draft();
    const original = await inventoryHolds.reserve({ batchId: id, items: [{ variantId, quantity: 2 }] });
    const recovered = await coordinator.hold(id);
    expect(recovered.reservations).toEqual(original.reservations);
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(2);
    await coordinator.cancel(id);
  });
  it('creates one pending pickup order after a valid hold and accepted quote, even on concurrent retries', async () => {
    const id = await draft();
    const quote = await pricing.estimate(id);
    await coordinator.hold(id);
    const [first, second] = await Promise.all([checkoutOrders.createPickup(id, quote.quoteHash), checkoutOrders.createPickup(id, quote.quoteHash)]);
    expect(first.orderId).toBe(second.orderId);
    expect([first.alreadyCreated, second.alreadyCreated].sort()).toEqual([false, true]);
    const order = await orderDb.order.findUniqueOrThrow({ where: { id: first.orderId }, include: { items: true, payments: true } });
    expect(order.status).toBe('PENDING');
    expect(order.total.toString()).toBe('2000');
    expect(order.items).toHaveLength(1);
    expect(order.payments).toHaveLength(0);
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(2);
    const web = await orderDb.$queryRaw<{ recipientPhone: string }[]>`SELECT "recipientPhone" FROM "storefront_orders" WHERE "orderId"=${first.orderId}::uuid`;
    expect(web[0].recipientPhone).toBe('254712345678');
    await expect(checkoutOrders.createPickup(id, '0'.repeat(64))).rejects.toThrow();
    await expect(coordinator.cancel(id)).rejects.toThrow();
    await inventoryHolds.release(id); // fixture cleanup only; production order cancellation is not wired.
  });
  it('recovers a cancellation after inventory release fails and retries exactly once', async () => {
    const id = await draft(); const quote = await pricing.estimate(id); await coordinator.hold(id);
    const order = await checkoutOrders.createPickup(id, quote.quoteHash);
    const failure = jest.spyOn(inventoryClient, 'cancelStorefrontBatch').mockRejectedValueOnce(new Error('network failed'));
    try {
      await expect(cancellation.cancel(order.orderId, 'CUSTOMER')).rejects.toThrow('network failed');
      expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('CANCELLED');
      expect(await cancellation.pendingReleases()).toContainEqual({ orderId: order.orderId });
      expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(2);
      const results = await Promise.all([cancellation.cancel(order.orderId, 'CUSTOMER'), cancellation.cancel(order.orderId, 'CUSTOMER')]);
      expect(results.every((result) => result.stockReleased)).toBe(true);
      expect(await cancellation.pendingReleases()).not.toContainEqual({ orderId: order.orderId });
      expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(0);
      expect(await orderDb.orderApproval.count({ where: { orderId: order.orderId, newStatus: 'CANCELLED' } })).toBe(1);
    } finally { failure.mockRestore(); }
  });
  it('refuses cancellation of paid and payment-attempted orders', async () => {
    const id = await draft(); const quote = await pricing.estimate(id); await coordinator.hold(id);
    const order = await checkoutOrders.createPickup(id, quote.quoteHash);
    await expect(cancellation.cancel(order.orderId, 'HOLD_EXPIRED')).rejects.toThrow();
    await orderDb.order.update({ where: { id: order.orderId }, data: { mpesaStkStatus: 'FAILED' } });
    await expect(cancellation.cancel(order.orderId, 'CUSTOMER')).rejects.toThrow();
    await orderDb.order.update({ where: { id: order.orderId }, data: { mpesaStkStatus: null } });
    await orderDb.orderPayment.create({ data: { orderId: order.orderId, method: 'CASH', amountTendered: 1, amountApplied: 1, changeGiven: 0, recordedBy: 'test' } });
    await expect(cancellation.cancel(order.orderId, 'CUSTOMER')).rejects.toThrow();
    expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('PENDING');
    await inventoryHolds.release(id);
  });
  it('recovery retries failed release but leaves payment-affected expired orders untouched', async () => {
    const first = await draft(); const q1 = await pricing.estimate(first); await coordinator.hold(first); const o1 = await checkoutOrders.createPickup(first, q1.quoteHash);
    const second = await draft(); const q2 = await pricing.estimate(second); await coordinator.hold(second); const o2 = await checkoutOrders.createPickup(second, q2.quoteHash);
    await orderDb.orderPayment.create({ data: { orderId: o2.orderId, method: 'CASH', amountTendered: 1, amountApplied: 1, changeGiven: 0, recordedBy: 'test' } });
    await orderDb.$executeRaw`UPDATE "storefront_checkout_intents" SET "holdExpiresAt"=clock_timestamp()-interval '1 second' WHERE "id" IN (${first}::uuid, ${second}::uuid)`;
    const worker = new CheckoutRecoveryService(orderDb, cancellation);
    const network = jest.spyOn(inventoryClient, 'cancelStorefrontBatch').mockRejectedValueOnce(new Error('network failure'));
    try {
      const initial = await worker.runOnce();
      expect(initial.expiryAttempts).toBeGreaterThanOrEqual(2);
      expect(initial.errors).toBeGreaterThanOrEqual(2);
      expect((await orderDb.order.findUniqueOrThrow({ where: { id: o1.orderId } })).status).toBe('CANCELLED');
      expect((await orderDb.order.findUniqueOrThrow({ where: { id: o2.orderId } })).status).toBe('PENDING');
      expect(await cancellation.pendingReleases()).toContainEqual({ orderId: o1.orderId });
      const issues = new CheckoutIssuesService(orderDb);
      const before = await issues.list();
      expect(before.pendingReleases.items).toContainEqual(expect.objectContaining({ orderId: o1.orderId, status: 'CANCELLED' }));
      expect(before.expiredOrders.items).toContainEqual(expect.objectContaining({ orderId: o2.orderId, paymentActivity: true }));
      expect(JSON.stringify(before)).not.toContain('254712345678');
      expect(JSON.stringify(before)).not.toContain('Test Person');
      await worker.runOnce();
      expect(await cancellation.pendingReleases()).not.toContainEqual({ orderId: o1.orderId });
      const after = await issues.list();
      expect(after.pendingReleases.items).not.toContainEqual(expect.objectContaining({ orderId: o1.orderId }));
      expect(after.expiredOrders.items).toContainEqual(expect.objectContaining({ orderId: o2.orderId, paymentActivity: true }));
      expect((await orderDb.order.findUniqueOrThrow({ where: { id: o2.orderId } })).status).toBe('PENDING');
      expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(2);
    } finally { network.mockRestore(); await inventoryHolds.release(second); }
  });
  it('concurrent recovery workers settle an expired order only once', async () => {
    const id = await draft(); const quote = await pricing.estimate(id); await coordinator.hold(id);
    const order = await checkoutOrders.createPickup(id, quote.quoteHash);
    await orderDb.$executeRaw`UPDATE "storefront_checkout_intents" SET "holdExpiresAt"=clock_timestamp()-interval '1 second' WHERE "id"=${id}::uuid`;
    const a = new CheckoutRecoveryService(orderDb, cancellation); const b = new CheckoutRecoveryService(orderDb, cancellation);
    await Promise.all([a.runOnce(), b.runOnce()]);
    expect((await orderDb.order.findUniqueOrThrow({ where: { id: order.orderId } })).status).toBe('CANCELLED');
    expect(await orderDb.orderApproval.count({ where: { orderId: order.orderId, newStatus: 'CANCELLED' } })).toBe(1);
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(0);
  });
  it('cancels an unpaid order after hold expiry', async () => {
    const id = await draft(); const quote = await pricing.estimate(id); await coordinator.hold(id);
    const order = await checkoutOrders.createPickup(id, quote.quoteHash);
    await orderDb.$executeRaw`UPDATE "storefront_checkout_intents" SET "holdExpiresAt"=clock_timestamp()-interval '1 second' WHERE "id"=${id}::uuid`;
    expect(await cancellation.cancel(order.orderId, 'HOLD_EXPIRED')).toMatchObject({ status: 'CANCELLED', stockReleased: true });
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(0);
  });
  it('refuses an expired hold without creating or renewing it', async () => {
    const id = await draft(); const quote = await pricing.estimate(id); await coordinator.hold(id);
    await inventoryDb.$executeRaw`UPDATE "storefront_reservation_batches" SET "expiresAt"=clock_timestamp()-interval '1 second' WHERE "id"=${id}::uuid`;
    await expect(checkoutOrders.createPickup(id, quote.quoteHash)).rejects.toThrow();
    const rows = await orderDb.$queryRaw<any[]>`SELECT "orderId" FROM "storefront_orders" WHERE "intentId"=${id}::uuid`;
    expect(rows).toHaveLength(0);
    await coordinator.cancel(id);
  });
  it('rejects changed prices without creating an order', async () => {
    const id = await draft(); const quote = await pricing.estimate(id); await coordinator.hold(id);
    await inventoryDb.productVariant.update({ where: { id: variantId }, data: { retailPrice: 1100 } });
    await expect(checkoutOrders.createPickup(id, quote.quoteHash)).rejects.toThrow();
    const rows = await orderDb.$queryRaw<any[]>`SELECT "orderId" FROM "storefront_orders" WHERE "intentId"=${id}::uuid`;
    expect(rows).toHaveLength(0);
    await coordinator.cancel(id);
    await inventoryDb.productVariant.update({ where: { id: variantId }, data: { retailPrice: 1000 } });
  });
  it('prices pickup only when the admin pickup setting permits it', async () => {
    const id = await draft();
    expect(await pricing.estimate(id)).toMatchObject({ subtotalCents: 200000, delivery: null, totalCents: 200000 });
    const current = await settings.get();
    await settings.update({ catalogueEnabled: true, pickupEnabled: false, deliveryEnabled: true, version: current.version, updatedBy: 'integration-test' });
    await expect(pricing.estimate(id)).rejects.toThrow();
    const disabled = await settings.get();
    await settings.update({ catalogueEnabled: true, pickupEnabled: true, deliveryEnabled: true, version: disabled.version, updatedBy: 'integration-test' });
  });
  it('revalidates zone rates and stores immutable accepted delivery terms', async () => {
    const carrierId = randomUUID(), townId = randomUUID(), routeId = randomUUID(), stationId = randomUUID();
    const origin = (await orderDb.$queryRaw<{ id: string; active: boolean }[]>`SELECT "id", "active" FROM "delivery_locations" WHERE "slug"='oyugis-town'`)[0];
    const rate = { minWeightGrams: 1, maxWeightGrams: 5000, includedWeightGrams: 5000, baseFeeCents: 15000, extraKgFeeCents: 2000, packagingFeeCents: 3000 };
    const zone = new DeliveryZoneCardsService(orderDb);
    let intentId: string | undefined;
    try {
      await orderDb.$executeRaw`UPDATE "delivery_locations" SET "active"=true WHERE "id"=${origin.id}::uuid`;
      await orderDb.$executeRaw`INSERT INTO "delivery_locations" ("id", "countyId", "name", "slug", "rateZone", "active") VALUES (${townId}::uuid, 43, ${`Test town ${townId}`}, ${`test-${townId}`}, 'HIGHWAY_NEAR', true)`;
      await orderDb.$executeRaw`INSERT INTO "delivery_carriers" ("id", "code", "name", "type", "trackingMode", "active") VALUES (${carrierId}::uuid, ${`TEST_${carrierId.replace(/-/g, '').toUpperCase()}`}, 'Test shuttle', 'STAGE_SHUTTLE', 'DRIVER_HANDOFF', true)`;
      await orderDb.$executeRaw`INSERT INTO "delivery_carrier_routes" ("id", "carrierId", "originLocationId", "destinationLocationId", "transitText", "active") VALUES (${routeId}::uuid, ${carrierId}::uuid, ${origin.id}::uuid, ${townId}::uuid, 'Same day', true)`;
      await orderDb.$executeRaw`INSERT INTO "delivery_carrier_stations" ("id", "carrierId", "locationId", "name", "landmark", "active") VALUES (${stationId}::uuid, ${carrierId}::uuid, ${townId}::uuid, 'Stage', 'Market', true)`;
      await orderDb.$executeRaw`INSERT INTO "delivery_route_stations" ("routeId", "stationId", "carrierId", "destinationLocationId") VALUES (${routeId}::uuid, ${stationId}::uuid, ${carrierId}::uuid, ${townId}::uuid)`;
      await zone.replace(carrierId, 'HIGHWAY_NEAR', { version: 0, actor: 'test', rates: [rate] });
      await new DeliveryPackingService(inventoryDb).set(variantId, { weightGrams: 650, bulky: false, dimensions: { lengthCm: 20, widthCm: 15, heightCm: 10 }, updatedBy: 'test' });
      const draft = await intents.prepare(randomUUID(), { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'DELIVERY', routeId, stationId } });
      intentId = draft.id; intentIds.push(draft.id);
      const oldQuote = await pricing.estimate(draft.id); await coordinator.hold(draft.id);
      await zone.replace(carrierId, 'HIGHWAY_NEAR', { version: 1, actor: 'test', rates: [{ ...rate, baseFeeCents: 16000 }] });
      await expect(checkoutOrders.createDelivery(draft.id, oldQuote.quoteHash)).rejects.toThrow('Prices or delivery details changed');
      const quote = await pricing.estimate(draft.id);
      const [first, second] = await Promise.all([checkoutOrders.createDelivery(draft.id, quote.quoteHash), checkoutOrders.createDelivery(draft.id, quote.quoteHash)]);
      expect(first.orderId).toBe(second.orderId); expect([first.alreadyCreated, second.alreadyCreated].sort()).toEqual([false, true]);
      const snapshot = (await orderDb.$queryRaw<{ deliverySnapshot: any }[]>`SELECT "deliverySnapshot" FROM "storefront_orders" WHERE "orderId"=${first.orderId}::uuid`)[0].deliverySnapshot;
      expect(snapshot).toMatchObject({ kind: 'ZONE', routeId, stationId, trackingMode: 'DRIVER_HANDOFF', billableWeightGrams: 1500, carrierFeeCents: 16000, handlingFeeCents: 3000, totalCents: 19000, rateVersion: 2 });
      await expect(orderDb.$executeRaw`UPDATE "storefront_orders" SET "deliverySnapshot"='{}'::jsonb WHERE "orderId"=${first.orderId}::uuid`).rejects.toThrow();
      await zone.replace(carrierId, 'HIGHWAY_NEAR', { version: 2, actor: 'test', rates: [{ ...rate, baseFeeCents: 17000 }] });
      expect((await orderDb.$queryRaw<{ deliverySnapshot: any }[]>`SELECT "deliverySnapshot" FROM "storefront_orders" WHERE "orderId"=${first.orderId}::uuid`)[0].deliverySnapshot).toEqual(snapshot);
      // Simulated payment only; dispatch requires proof bound to this order and immutable mode.
      await orderDb.orderPayment.create({ data: { orderId: first.orderId, method: 'MPESA', amountTendered: '2190', amountApplied: '2190', changeGiven: '0', recordedBy: 'test' } });
      await orderDb.order.update({ where: { id: first.orderId }, data: { status: 'COMPLETED' } });
      const dispatch = new StorefrontDispatchService(orderDb);
      const base = { status: 'DISPATCHED', waybill: null, actualCostCents: 15000, version: 0, updatedBy: 'test' };
      await expect(dispatch.update(first.orderId, base)).rejects.toThrow('Carrier-specific');
      await expect(dispatch.update(first.orderId, { ...base, proof: { mode: 'WAYBILL', reference: 'FAKE', actualCostCents: 15000 } })).rejects.toThrow();
      const image = (await sharp({ create: { width: 200, height: 200, channels: 3, background: '#aabbcc' } }).jpeg().toBuffer()).toString('base64');
      const proof = { mode: 'DRIVER_HANDOFF', vehiclePlate: 'KDG 412X', driverPhone: '0712345678', actualCostCents: 15000, photo: image };
      await expect(dispatch.update(first.orderId, { ...base, proof: { ...proof, photo: 'aGVsbG8=' } })).rejects.toThrow();
      expect(await orderDb.$queryRaw<any[]>`SELECT "orderId" FROM "storefront_dispatch" WHERE "orderId"=${first.orderId}::uuid`).toHaveLength(0);
      await dispatch.update(first.orderId, { ...base, proof });
      const detail = await dispatch.get(first.orderId);
      expect(detail.proof).toMatchObject({ mode: 'DRIVER_HANDOFF', hasPhoto: true, details: { vehiclePlate: 'KDG412X', driverPhone: '254712345678', actualCostCents: 15000 } });
      expect((await dispatch.photo(first.orderId)).image).toBeTruthy();
      await expect(dispatch.photo(randomUUID())).rejects.toThrow();
      await expect(orderDb.$executeRaw`UPDATE "storefront_dispatch_proof" SET "details"='{}'::jsonb WHERE "orderId"=${first.orderId}::uuid`).rejects.toThrow();
      await expect(dispatch.update(first.orderId, { ...base, status: 'DELIVERED', version: 1, actualCostCents: 1 })).rejects.toThrow('cannot be changed');
      await dispatch.update(first.orderId, { ...base, status: 'DELIVERED', version: 1 });
      await inventoryHolds.release(draft.id);
      for (const mode of ['RECEIPT_PHOTO', 'WAYBILL'] as const) {
        await orderDb.$executeRaw`UPDATE "delivery_carriers" SET "trackingMode"=${mode} WHERE "id"=${carrierId}::uuid`;
        const next = await intents.prepare(randomUUID(), { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'DELIVERY', routeId, stationId } });
        intentIds.push(next.id);
        const nextQuote = await pricing.estimate(next.id); await coordinator.hold(next.id);
        const nextOrder = await checkoutOrders.createDelivery(next.id, nextQuote.quoteHash);
        await orderDb.orderPayment.create({ data: { orderId: nextOrder.orderId, method: 'MPESA', amountTendered: '2200', amountApplied: '2200', changeGiven: '0', recordedBy: 'test' } });
        await orderDb.order.update({ where: { id: nextOrder.orderId }, data: { status: 'COMPLETED' } });
        const payload = { status: 'DISPATCHED', waybill: mode === 'WAYBILL' ? 'WB-1' : null, actualCostCents: 17000, version: 0, updatedBy: 'test' };
        await expect(dispatch.update(nextOrder.orderId, payload)).rejects.toThrow();
        const nextProof = mode === 'WAYBILL' ? { mode, actualCostCents: 17000, reference: 'WB-1' } : { mode, actualCostCents: 17000, reference: null, photo: image };
        await dispatch.update(nextOrder.orderId, { ...payload, proof: nextProof });
        expect((await dispatch.get(nextOrder.orderId)).proof).toMatchObject({ mode, hasPhoto: mode === 'RECEIPT_PHOTO' });
        if (mode === 'WAYBILL') await expect(dispatch.photo(nextOrder.orderId)).rejects.toThrow();
        await inventoryHolds.release(next.id);
      }

    } finally {
      if (intentId) await inventoryHolds.release(intentId);
      await new DeliveryPackingService(inventoryDb).set(variantId, { weightGrams: 1200, bulky: false, dimensions: null, updatedBy: 'test' });
      await orderDb.$executeRaw`DELETE FROM "delivery_carrier_zone_rate_audit" WHERE "carrierId"=${carrierId}::uuid`;
      await orderDb.$executeRaw`DELETE FROM "delivery_carrier_zone_rates" WHERE "carrierId"=${carrierId}::uuid`;
      await orderDb.$executeRaw`DELETE FROM "delivery_carrier_zone_rate_cards" WHERE "carrierId"=${carrierId}::uuid`;
      await orderDb.$executeRaw`DELETE FROM "delivery_route_stations" WHERE "carrierId"=${carrierId}::uuid`;
      await orderDb.$executeRaw`DELETE FROM "delivery_carrier_stations" WHERE "carrierId"=${carrierId}::uuid`;
      await orderDb.$executeRaw`DELETE FROM "delivery_carrier_routes" WHERE "carrierId"=${carrierId}::uuid`;
      await orderDb.$executeRaw`DELETE FROM "delivery_carriers" WHERE "id"=${carrierId}::uuid`;
      await orderDb.$executeRaw`DELETE FROM "delivery_locations" WHERE "id"=${townId}::uuid`;
      await orderDb.$executeRaw`UPDATE "delivery_locations" SET "active"=${origin.active} WHERE "id"=${origin.id}::uuid`;
    }
  });
  it('creates one internal delivery order with the accepted fee and destination snapshot', async () => {
    const intent = await intents.prepare(randomUUID(), { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678', addressNote: 'Near landmark' }, fulfilment: { method: 'DELIVERY', destinationId } });
    intentIds.push(intent.id);
    const quote = await pricing.estimate(intent.id);
    await coordinator.hold(intent.id);
    const [first, second] = await Promise.all([checkoutOrders.createDelivery(intent.id, quote.quoteHash), checkoutOrders.createDelivery(intent.id, quote.quoteHash)]);
    expect(first.orderId).toBe(second.orderId);
    expect([first.alreadyCreated, second.alreadyCreated].sort()).toEqual([false, true]);
    const order = await orderDb.order.findUniqueOrThrow({ where: { id: first.orderId }, include: { items: true, payments: true } });
    expect(order.total.toString()).toBe('2300');
    expect(order.subtotal.toString()).toBe('2000');
    expect(order.payments).toHaveLength(0);
    const rows = await orderDb.$queryRaw<{ fulfilment: string; addressNote: string; deliverySnapshot: any }[]>`SELECT "fulfilment", "addressNote", "deliverySnapshot" FROM "storefront_orders" WHERE "orderId"=${first.orderId}::uuid`;
    expect(rows[0]).toMatchObject({ fulfilment: 'DELIVERY', addressNote: 'Near landmark', deliverySnapshot: { destinationId, channelId, method: 'BUS', channelName: expect.any(String), destinationName: 'Desk', town: 'Town', weightGrams: 2400, bulky: false, carrierFeeCents: 25000, handlingFeeCents: 5000, totalCents: 30000 } });
    await expect(checkoutOrders.createPickup(intent.id, quote.quoteHash)).rejects.toThrow();
    const dispatch = new StorefrontDispatchService(orderDb);
    const input = { status: 'DISPATCHED', waybill: 'WB-123', actualCostCents: 27000, version: 0, updatedBy: 'admin-test' };
    expect((await dispatch.list()).items).not.toContainEqual(expect.objectContaining({ orderId: first.orderId }));
    await expect(dispatch.list('not-a-uuid')).rejects.toThrow();
    await expect(dispatch.update(first.orderId, input)).rejects.toThrow();
    // Simulate a fully paid and stock-completed order for this isolated test;
    // real storefront payment remains disabled.
    await orderDb.order.update({ where: { id: first.orderId }, data: { status: 'COMPLETED' } });
    await expect(dispatch.update(first.orderId, input)).rejects.toThrow();
    await orderDb.orderPayment.create({ data: { orderId: first.orderId, method: 'CASH', amountTendered: 2300, amountApplied: 2300, changeGiven: 0, recordedBy: 'test' } });
    const updates = await Promise.allSettled([dispatch.update(first.orderId, input), dispatch.update(first.orderId, input)]);
    expect(updates.filter((v) => v.status === 'fulfilled')).toHaveLength(1);
    const saved = await dispatch.get(first.orderId);
    expect(saved.dispatch).toMatchObject({ status: 'DISPATCHED', waybill: 'WB-123', actualCostCents: 27000, version: 1 });
    expect(saved.recipient).toEqual({ name: 'Test Person', phone: '254712345678', addressNote: 'Near landmark' });
    expect(saved.items).toEqual([expect.objectContaining({ productName: 'Checkout HTTP hold test', size: '40', quantity: 2 })]);
    const listed = await dispatch.list();
    expect(listed.items).toContainEqual(expect.objectContaining({ orderId: first.orderId, dispatchStatus: 'DISPATCHED' }));
    expect(JSON.stringify(listed)).not.toContain('254712345678');
    expect((await dispatch.list(first.orderId)).items).not.toContainEqual(expect.objectContaining({ orderId: first.orderId }));
    expect(saved.deliverySnapshot).toMatchObject({ carrierFeeCents: 25000, handlingFeeCents: 5000, totalCents: 30000 });
    await expect(dispatch.update(first.orderId, { ...input, status: 'READY', version: 1 })).rejects.toThrow();
    await dispatch.update(first.orderId, { ...input, status: 'DELIVERED', version: 1 });
    const audit = await orderDb.$queryRaw<{ actor: string; version: number }[]>`SELECT "actor", "version" FROM "storefront_dispatch_audit" WHERE "orderId"=${first.orderId}::uuid ORDER BY "version"`;
    expect(audit).toEqual([{ actor: 'admin-test', version: 1 }, { actor: 'admin-test', version: 2 }]);
    expect((await orderDb.order.findUniqueOrThrow({ where: { id: first.orderId } })).total.toString()).toBe('2300');
    await inventoryHolds.release(intent.id);
  });
  it('rejects delivery changes even if the total stays the same', async () => {
    const intent = await intents.prepare(randomUUID(), { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'DELIVERY', destinationId } });
    intentIds.push(intent.id);
    const quote = await pricing.estimate(intent.id); await coordinator.hold(intent.id);
    await delivery.updateBranch(destinationId, { name: 'Changed desk', town: 'Town', enabled: true });
    try {
      await expect(checkoutOrders.createDelivery(intent.id, quote.quoteHash)).rejects.toThrow();
      expect(await orderDb.$queryRaw<any[]>`SELECT "orderId" FROM "storefront_orders" WHERE "intentId"=${intent.id}::uuid`).toHaveLength(0);
    } finally {
      await delivery.updateBranch(destinationId, { name: 'Desk', town: 'Town', enabled: true });
      await coordinator.cancel(intent.id);
    }
  });
  it('prices delivery from current inventory and rate card, never client values', async () => {
    const intent = await intents.prepare(randomUUID(), { items: [{ variantId, quantity: 2 }], recipient: { fullName: 'Test Person', phone: '0712345678' }, fulfilment: { method: 'DELIVERY', destinationId } });
    intentIds.push(intent.id);
    expect(await pricing.estimate(intent.id)).toMatchObject({ subtotalCents: 200000, delivery: { carrierFeeCents: 25000, handlingFeeCents: 5000 }, totalCents: 230000, reservesStock: false });
    await inventoryDb.productVariant.update({ where: { id: variantId }, data: { retailPrice: 1300 } });
    expect((await pricing.estimate(intent.id)).totalCents).toBe(290000);
    await inventoryDb.$executeRaw`DELETE FROM "delivery_packing_profiles" WHERE "variantId"=${variantId}::uuid`;
    await expect(pricing.estimate(intent.id)).rejects.toThrow();
  });
  it('cancellation before a delayed reserve blocks it in inventory', async () => {
    const id = await draft();
    await coordinator.cancel(id);
    await expect(inventoryHolds.reserve({ batchId: id, items: [{ variantId, quantity: 2 }] })).rejects.toThrow();
    expect((await inventoryDb.shelfStock.findUniqueOrThrow({ where: { id: shelfId } })).reservedPairs).toBe(0);
  });
});
