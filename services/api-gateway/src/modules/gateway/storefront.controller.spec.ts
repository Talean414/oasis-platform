import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { quoteStorefrontCart, StorefrontController, storefrontCatalogue } from './storefront.controller';

describe('public boutique catalogue', () => {
  const product = { id: 'p1', name: 'Loafer', status: 'ACTIVE', category: 'SHOES', images: 'https://example.com/photo.jpg', wholesaleSecret: 'do not expose' };
  const row = { pairCount: 4, reservedPairs: 1, variant: { id: 'v1', size: '40', retailPrice: '1000.00', wholesalePrice: '100', product }, locationId: 'internal' };
  it('projects only in-stock, active retail variants and does not leak internal data', () => {
    const result = storefrontCatalogue([row, { ...row, pairCount: 1, reservedPairs: 1 }, { ...row, variant: { ...row.variant, product: { ...product, status: 'DISCONTINUED' } } }]);
    expect(result).toEqual([{ id: 'p1', name: 'Loafer', description: null, category: 'SHOES', image: 'https://example.com/photo.jpg', variants: [{ id: 'v1', size: '40', price: '1000.00' }] }]);
    expect(JSON.stringify(result)).not.toContain('wholesale');
    expect(JSON.stringify(result)).not.toContain('locationId');
  });
  it('rejects invalid prices and unsafe image URLs', () => {
    expect(storefrontCatalogue([{ ...row, variant: { ...row.variant, retailPrice: '-1' } }])).toEqual([]);
    expect(storefrontCatalogue([{ ...row, variant: { ...row.variant, product: { ...product, images: 'javascript:alert(1)' } } }])[0].image).toBeNull();
  });
  it('fails closed when the boutique flag is off', async () => {
    const inventory = { getShelfStock: jest.fn() };
    const controller = new StorefrontController({ isEnabled: jest.fn().mockReturnValue(false) } as any, inventory as any, { storefrontSettings: jest.fn().mockResolvedValue({ catalogueEnabled: true }) } as any);
    await expect(controller.catalogue()).rejects.toBeInstanceOf(NotFoundException);
    expect(inventory.getShelfStock).not.toHaveBeenCalled();
  });
  it('fails closed when admin disables catalogue or settings are unavailable', async () => {
    const inventory = { getShelfStock: jest.fn() };
    const settings = { storefrontSettings: jest.fn().mockResolvedValue({ catalogueEnabled: false }) };
    const controller = new StorefrontController({ isEnabled: jest.fn().mockReturnValue(true) } as any, inventory as any, settings as any);
    await expect(controller.catalogue()).rejects.toBeInstanceOf(NotFoundException);
    settings.storefrontSettings.mockRejectedValue(new Error('unavailable'));
    await expect(controller.catalogue()).rejects.toThrow();
    expect(inventory.getShelfStock).not.toHaveBeenCalled();
  });
  it('reads only boutique shelf when enabled', async () => {
    const flags = { isEnabled: jest.fn().mockReturnValue(true) };
    const inventory = { getShelfStock: jest.fn().mockResolvedValue([row]) };
    const controller = new StorefrontController(flags as any, inventory as any, { storefrontSettings: jest.fn().mockResolvedValue({ catalogueEnabled: true }) } as any);
    expect((await controller.catalogue()).products).toHaveLength(1);
    expect(flags.isEnabled).toHaveBeenCalledWith('storefront.enabled', 'boutique');
    expect(inventory.getShelfStock).toHaveBeenCalledWith('boutique');
  });
});

describe('server-priced boutique cart estimate', () => {
  const id = '11b80000-0000-4000-8000-000000000001';
  const row = { pairCount: 4, reservedPairs: 1, variant: { id, size: '40', retailPrice: '1000.25', product: { id: 'p1', name: 'Loafer', status: 'ACTIVE' } } };
  it('uses current server price and makes no reservation or delivery promise', () => {
    expect(quoteStorefrontCart({ items: [{ variantId: id, quantity: 2 }] }, [row])).toEqual({ items: [{ variantId: id, productId: 'p1', name: 'Loafer', size: '40', quantity: 2, unitPriceCents: 100025, lineTotalCents: 200050 }], subtotalCents: 200050, currency: 'KES', reservesStock: false, deliveryIncluded: false });
  });
  it('rejects client price fields, duplicates, and invalid quantities', () => {
    expect(() => quoteStorefrontCart({ items: [{ variantId: id, quantity: 1, price: 1 }] }, [row])).toThrow(BadRequestException);
    expect(() => quoteStorefrontCart({ items: [{ variantId: id, quantity: 2 }, { variantId: id, quantity: 2 }] }, [row])).toThrow(BadRequestException);
    expect(() => quoteStorefrontCart({ items: [{ variantId: id, quantity: 0 }] }, [row])).toThrow(BadRequestException);
  });
  it('rejects stale stock, discontinued items, invalid prices, and ambiguous inventory', () => {
    expect(() => quoteStorefrontCart({ items: [{ variantId: id, quantity: 4 }] }, [row])).toThrow(ConflictException);
    expect(() => quoteStorefrontCart({ items: [{ variantId: id, quantity: 1 }] }, [])).toThrow(ConflictException);
    expect(() => quoteStorefrontCart({ items: [{ variantId: id, quantity: 1 }] }, [row, row])).toThrow(ConflictException);
    expect(() => quoteStorefrontCart({ items: [{ variantId: id, quantity: 1 }] }, [{ ...row, variant: { ...row.variant, retailPrice: '-1' } }])).toThrow(ConflictException);
    expect(() => quoteStorefrontCart({ items: [{ variantId: id, quantity: 1 }] }, [{ ...row, variant: { ...row.variant, product: { ...row.variant.product, status: 'DISCONTINUED' } } }])).toThrow(ConflictException);
  });
  it('enforces boutique flag and validates before calling inventory', async () => {
    const inventory = { getShelfStock: jest.fn().mockResolvedValue([row]) };
    const flags = { isEnabled: jest.fn().mockReturnValue(false) };
    const controller = new StorefrontController(flags as any, inventory as any, { storefrontSettings: jest.fn().mockResolvedValue({ catalogueEnabled: true }) } as any);
    await expect(controller.quote({ items: [{ variantId: id, quantity: 1 }] })).rejects.toBeInstanceOf(NotFoundException);
    flags.isEnabled.mockReturnValue(true);
    await expect(controller.quote({ items: [] })).rejects.toBeInstanceOf(BadRequestException);
    expect(inventory.getShelfStock).not.toHaveBeenCalled();
    expect((await controller.quote({ items: [{ variantId: id, quantity: 1 }] })).subtotalCents).toBe(100025);
    expect(inventory.getShelfStock).toHaveBeenCalledWith('boutique');
  });
});

describe('delivery estimate', () => {
  const id = '11b80000-0000-4000-8000-000000000001';
  const destinationId = '22b80000-0000-4000-8000-000000000002';
  const row = { pairCount: 5, reservedPairs: 0, variant: { id, size: '40', retailPrice: '1000.00', product: { id: 'p1', name: 'Loafer', status: 'ACTIVE' } } };
  const flags = { isEnabled: jest.fn().mockReturnValue(true) };
  let inventory: any; let orders: any; let controller: StorefrontController;
  beforeEach(() => {
    inventory = { getShelfStock: jest.fn().mockResolvedValue([row]), getDeliveryPackingBatch: jest.fn().mockResolvedValue([{ variantId: id, weightGrams: 1200, bulky: false }]) };
    orders = { storefrontSettings: jest.fn().mockResolvedValue({ catalogueEnabled: true, deliveryEnabled: true }), estimateDelivery: jest.fn().mockResolvedValue({ carrierFeeCents: 25000, handlingFeeCents: 5000, totalCents: 30000 }) };
    controller = new StorefrontController(flags as any, inventory, orders);
  });
  it('derives weight from inventory and computes total from trusted prices', async () => {
    const result = await controller.deliveryEstimate({ items: [{ variantId: id, quantity: 2 }], destinationId });
    expect(orders.estimateDelivery).toHaveBeenCalledWith({ destinationId, weightGrams: 2400, bulky: false });
    expect(result).toMatchObject({ subtotalCents: 200000, totalCents: 230000, reservesStock: false });
  });
  it('rejects client weight and missing parcel information', async () => {
    await expect(controller.deliveryEstimate({ items: [{ variantId: id, quantity: 1 }], destinationId, weightGrams: 1 })).rejects.toBeInstanceOf(BadRequestException);
    inventory.getDeliveryPackingBatch.mockResolvedValue([{ variantId: id, weightGrams: null, bulky: null }]);
    await expect(controller.deliveryEstimate({ items: [{ variantId: id, quantity: 1 }], destinationId })).rejects.toBeInstanceOf(ConflictException);
    expect(orders.estimateDelivery).not.toHaveBeenCalled();
  });
  it('exposes only the delivery preference and retains catalogue safety checks', async () => {
    orders.storefrontSettings.mockResolvedValue({ catalogueEnabled: true, deliveryEnabled: false, updatedBy: 'private', version: 3 });
    expect(await controller.deliveryStatus()).toEqual({ deliveryEnabled: false });
    orders.storefrontSettings.mockResolvedValue({ catalogueEnabled: true, deliveryEnabled: true });
    expect(await controller.deliveryStatus()).toEqual({ deliveryEnabled: true });
    orders.storefrontSettings.mockResolvedValue({ catalogueEnabled: false, deliveryEnabled: true });
    await expect(controller.deliveryStatus()).rejects.toBeInstanceOf(NotFoundException);
    orders.storefrontSettings.mockRejectedValue(new Error('settings unavailable'));
    await expect(controller.deliveryStatus()).rejects.toThrow();
  });
  it('gates route browsing and exposes only allowed location fields', async () => {
    orders.routeLocations = jest.fn().mockResolvedValue([{ countyCode: '043', county: 'Homa Bay', locationId: destinationId, town: 'Oyugis', privateField: 'secret' }]);
    expect(await controller.routeLocations()).toEqual({ locations: [{ countyCode: '043', county: 'Homa Bay', locationId: destinationId, town: 'Oyugis' }] });
    orders.routeStations = jest.fn().mockResolvedValue([{ routeId: id, stationId: destinationId, carrierName: 'Carrier', town: 'Oyugis', stationName: 'Station', landmark: 'Centre', supportsPickup: true, supportsDoor: false, transitText: 'Next day', phone: 'secret' }]);
    expect(JSON.stringify(await controller.routeStations(destinationId))).not.toContain('secret');
    await expect(controller.routeStations('bad-id')).rejects.toBeInstanceOf(BadRequestException);
    orders.storefrontSettings.mockResolvedValue({ catalogueEnabled: true, deliveryEnabled: false });
    await expect(controller.routeLocations()).rejects.toBeInstanceOf(NotFoundException);
    await expect(controller.routeStations(destinationId)).rejects.toBeInstanceOf(NotFoundException);
    expect(orders.routeLocations).toHaveBeenCalledTimes(1);
    expect(orders.routeStations).toHaveBeenCalledTimes(1);
  });
  it('zone estimate derives dimensions and prices from trusted services and rejects client parcel data', async () => {
    inventory.getDeliveryPackingBatch.mockResolvedValue([{ variantId: id, weightGrams: 650, lengthCm: 20, widthCm: 15, heightCm: 10 }]);
    orders.estimateDeliveryZone = jest.fn().mockResolvedValue({ totalCents: 18000, carrierFeeCents: 15000, packagingFeeCents: 3000 });
    const request = { items: [{ variantId: id, quantity: 2 }], routeId: id, stationId: destinationId, fulfilment: 'PICKUP' };
    const result = await controller.deliveryZoneEstimate(request);
    expect(orders.estimateDeliveryZone).toHaveBeenCalledWith({ routeId: id, stationId: destinationId, fulfilment: 'PICKUP', items: [{ weightGrams: 650, lengthCm: 20, widthCm: 15, heightCm: 10, quantity: 2 }] });
    expect(result).toMatchObject({ subtotalCents: 200000, totalCents: 218000, reservesStock: false });
    await expect(controller.deliveryZoneEstimate({ ...request, weightGrams: 1 })).rejects.toBeInstanceOf(BadRequestException);
    await expect(controller.deliveryZoneEstimate({ ...request, fulfilment: 'DOOR' })).rejects.toBeInstanceOf(BadRequestException);
    inventory.getDeliveryPackingBatch.mockResolvedValue([{ variantId: id, weightGrams: 650, lengthCm: null, widthCm: 15, heightCm: 10 }]);
    await expect(controller.deliveryZoneEstimate(request)).rejects.toBeInstanceOf(ConflictException);
    orders.storefrontSettings.mockResolvedValue({ catalogueEnabled: true, deliveryEnabled: false });
    await expect(controller.deliveryZoneEstimate(request)).rejects.toBeInstanceOf(NotFoundException);
    expect(orders.estimateDeliveryZone).toHaveBeenCalledTimes(1);
  });
  it('does not quote when delivery preference is off', async () => {
    orders.storefrontSettings.mockResolvedValue({ catalogueEnabled: true, deliveryEnabled: false });
    await expect(controller.deliveryEstimate({ items: [{ variantId: id, quantity: 1 }], destinationId })).rejects.toBeInstanceOf(NotFoundException);
    expect(inventory.getShelfStock).not.toHaveBeenCalled();
  });
  it('returns only enabled channels and destinations without internal rates', async () => {
    orders.deliveryConfig = jest.fn().mockResolvedValue([{ id: 'c', name: 'Carrier', method: 'BUS', enabled: true, handlingFeeCents: 99, branches: [{ id: destinationId, name: 'Office', town: 'Town', enabled: true, tiers: [{}] }, { id: 'hidden', enabled: false, tiers: [{}] }] }]);
    expect(await controller.deliveryOptions()).toEqual({ channels: [{ id: 'c', name: 'Carrier', method: 'BUS', destinations: [{ id: destinationId, name: 'Office', town: 'Town' }] }] });
  });
});
