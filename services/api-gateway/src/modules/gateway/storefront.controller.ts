import { BadRequestException, Body, ConflictException, Controller, Get, Header, NotFoundException, Param, Post } from '@nestjs/common';
import { z } from 'zod';
import { FeatureFlagsService } from '../../features/features.service';
import { InventoryProxyService } from '../../proxies/inventory-proxy.service';
import { OrdersProxyService } from '../../proxies/orders-proxy.service';
import { Public } from '../auth/decorators/public.decorator';

/** Allowlisted projection: never expose wholesale prices, inventory counts or internal locations. */
export function storefrontCatalogue(rows: any[]) {
  const products = new Map<string, { id: string; name: string; description: string | null; category: string; image: string | null; variants: { id: string; size: string; price: string }[] }>();
  for (const row of rows) {
    const v = row?.variant; const p = v?.product;
    if (!p || p.status !== 'ACTIVE' || !v?.id || !p.id || !Number.isFinite(row.pairCount) || !Number.isFinite(row.reservedPairs) || row.pairCount - row.reservedPairs <= 0) continue;
    const price = String(v.retailPrice ?? '');
    if (!/^\d+(\.\d{1,2})?$/.test(price) || Number(price) <= 0) continue;
    if (!products.has(p.id)) {
      const rawImage = typeof p.images === 'string' ? p.images.split(',')[0].trim() : '';
      let image: string | null = null;
      try { if (new URL(rawImage).protocol === 'https:') image = rawImage; } catch { /* no valid photo */ }
      products.set(p.id, { id: p.id, name: p.name, description: p.description ?? null, category: p.category, image, variants: [] });
    }
    products.get(p.id)!.variants.push({ id: v.id, size: v.size, price });
  }
  return [...products.values()];
}

const cartSchema = z.object({
  items: z.array(z.object({ variantId: z.string().uuid(), quantity: z.number().int().min(1).max(99) }).strict()).min(1).max(50),
}).strict();

/** Builds a product-only estimate from the current boutique shelf snapshot. */
export function quoteStorefrontCart(body: unknown, rows: any[]) {
  const parsed = cartSchema.safeParse(body);
  if (!parsed.success) throw new BadRequestException('Invalid cart');
  const seen = new Set<string>();
  const byId = new Map<string, any>();
  for (const row of rows) {
    const id = row?.variant?.id;
    if (typeof id === 'string') {
      // Duplicate stock rows indicate corrupt or ambiguous inventory; fail closed.
      if (byId.has(id)) throw new ConflictException('Unable to verify inventory');
      byId.set(id, row);
    }
  }
  let subtotalCents = 0;
  const items = parsed.data.items.map(({ variantId, quantity }) => {
    if (seen.has(variantId)) throw new BadRequestException('Duplicate variant in cart');
    seen.add(variantId);
    const row = byId.get(variantId);
    const v = row?.variant;
    const p = v?.product;
    if (!p || p.status !== 'ACTIVE' || !Number.isSafeInteger(row.pairCount) || !Number.isSafeInteger(row.reservedPairs) || row.pairCount - row.reservedPairs < quantity) {
      throw new ConflictException('An item is no longer available in the requested quantity. Please update your bag.');
    }
    const raw = String(v.retailPrice ?? '');
    if (!/^\d{1,8}(\.\d{1,2})?$/.test(raw)) throw new ConflictException('An item has no valid retail price');
    const [whole, fraction = ''] = raw.split('.');
    const unitPriceCents = Number(whole) * 100 + Number((fraction + '00').slice(0, 2));
    if (unitPriceCents <= 0) throw new ConflictException('An item has no valid retail price');
    subtotalCents += unitPriceCents * quantity;
    if (!Number.isSafeInteger(subtotalCents)) throw new BadRequestException('Cart total is too large');
    return { variantId, productId: p.id, name: p.name, size: v.size, quantity, unitPriceCents, lineTotalCents: unitPriceCents * quantity };
  });
  return { items, subtotalCents, currency: 'KES', reservesStock: false, deliveryIncluded: false };
}

@Controller('public/storefront')
export class StorefrontController {
  constructor(private readonly flags: FeatureFlagsService, private readonly inventory: InventoryProxyService, private readonly orders: OrdersProxyService) {}

  private async requireCatalogue() {
    if (!this.flags.isEnabled('storefront.enabled', 'boutique')) throw new NotFoundException('Storefront unavailable');
    const settings = await this.orders.storefrontSettings();
    if (settings?.catalogueEnabled !== true) throw new NotFoundException('Storefront unavailable');
    return settings;
  }

  private async requireDelivery() {
    const settings = await this.requireCatalogue();
    if (settings.deliveryEnabled !== true) throw new NotFoundException('Delivery unavailable');
  }

  @Public()
  @Get('catalogue')
  async catalogue() {
    // Public requests have no user branch; resolve explicitly for boutique.
    await this.requireCatalogue();
    const rows = await this.inventory.getShelfStock('boutique');
    return { products: storefrontCatalogue(rows) };
  }

  @Public()
  @Get('delivery-status')
  @Header('Cache-Control', 'no-store')
  async deliveryStatus() {
    const settings = await this.requireCatalogue();
    return { deliveryEnabled: settings.deliveryEnabled === true };
  }

  @Public()
  @Get('delivery-locations')
  @Header('Cache-Control', 'no-store')
  async routeLocations() {
    await this.requireDelivery();
    const rows = await this.orders.routeLocations();
    return { locations: rows.map((r: any) => ({ countyCode: r.countyCode, county: r.county, locationId: r.locationId, town: r.town })) };
  }

  @Public()
  @Get('delivery-locations/:id/stations')
  @Header('Cache-Control', 'no-store')
  async routeStations(@Param('id') id: string) {
    await this.requireDelivery();
    if (!z.string().uuid().safeParse(id).success) throw new BadRequestException('Invalid delivery location');
    const rows = await this.orders.routeStations(id);
    return { stations: rows.map((r: any) => ({ routeId: r.routeId, stationId: r.stationId, carrierName: r.carrierName, town: r.town, stationName: r.stationName, landmark: r.landmark, supportsPickup: r.supportsPickup, supportsDoor: false, transitText: r.transitText })) };
  }

  @Public()
  @Get('delivery-options')
  @Header('Cache-Control', 'no-store')
  async deliveryOptions() {
    await this.requireDelivery();
    const channels = await this.orders.deliveryConfig();
    return { channels: channels.filter((c: any) => c.enabled && c.method !== 'PICKUP').map((c: any) => ({ id: c.id, name: c.name, method: c.method, destinations: c.branches.filter((b: any) => b.enabled && b.tiers.length > 0).map((b: any) => ({ id: b.id, name: b.name, town: b.town })) })).filter((c: any) => c.destinations.length > 0) };
  }

  @Public()
  @Post('delivery-zone-estimate')
  @Header('Cache-Control', 'no-store')
  async deliveryZoneEstimate(@Body() body: unknown) {
    await this.requireDelivery();
    const input = z.object({ items: cartSchema.shape.items, routeId: z.string().uuid(), stationId: z.string().uuid(), fulfilment: z.literal('PICKUP') }).strict().safeParse(body);
    if (!input.success) throw new BadRequestException('Invalid delivery estimate request');
    const items = input.data.items.map((i) => ({ ...i, variantId: i.variantId.toLowerCase() }));
    const cart = quoteStorefrontCart({ items }, await this.inventory.getShelfStock('boutique'));
    const packing = await this.inventory.getDeliveryPackingBatch(items.map((i) => i.variantId));
    if (!Array.isArray(packing) || packing.length !== items.length) throw new ConflictException('Parcel information unavailable; please contact us.');
    const parcelItems = items.map((item, i) => {
      const p = packing[i];
      if (!p || p.variantId !== item.variantId || [p.weightGrams, p.lengthCm, p.widthCm, p.heightCm].some((n) => !Number.isSafeInteger(n) || n <= 0)) throw new ConflictException('Parcel information incomplete; please contact us.');
      return { weightGrams: p.weightGrams, lengthCm: p.lengthCm, widthCm: p.widthCm, heightCm: p.heightCm, quantity: item.quantity };
    });
    const delivery = await this.orders.estimateDeliveryZone({ routeId: input.data.routeId, stationId: input.data.stationId, fulfilment: input.data.fulfilment, items: parcelItems });
    if (!delivery || !Number.isSafeInteger(delivery.totalCents) || delivery.totalCents < 0) throw new ConflictException('Delivery estimate unavailable');
    const totalCents = cart.subtotalCents + delivery.totalCents;
    if (!Number.isSafeInteger(totalCents)) throw new BadRequestException('Estimate total is too large');
    return { items: cart.items, subtotalCents: cart.subtotalCents, delivery, totalCents, currency: 'KES', reservesStock: false };
  }

  @Public()
  @Post('delivery-estimate')
  async deliveryEstimate(@Body() body: unknown) {
    await this.requireDelivery();
    const schema = z.object({ items: cartSchema.shape.items, destinationId: z.string().uuid() }).strict();
    const result = schema.safeParse(body);
    if (!result.success) throw new BadRequestException('Invalid delivery estimate request');
    const items = result.data.items;
    const rows = await this.inventory.getShelfStock('boutique');
    const cart = quoteStorefrontCart({ items }, rows);
    const packing = await this.inventory.getDeliveryPackingBatch(items.map((item) => item.variantId));
    if (!Array.isArray(packing) || packing.length !== items.length) throw new ConflictException('Product parcel information is unavailable.');
    let weightGrams = 0;
    let bulky = false;
    for (let i = 0; i < items.length; i++) {
      const info = packing[i];
      if (!info || info.variantId !== items[i].variantId || !Number.isSafeInteger(info.weightGrams) || info.weightGrams <= 0 || typeof info.bulky !== 'boolean') throw new ConflictException('Delivery is unavailable because product parcel information is incomplete.');
      weightGrams += info.weightGrams * items[i].quantity;
      if (!Number.isSafeInteger(weightGrams) || weightGrams > 2147483647) throw new BadRequestException('Parcel is too heavy');
      bulky ||= info.bulky;
    }
    const delivery = await this.orders.estimateDelivery({ destinationId: result.data.destinationId, weightGrams, bulky });
    const totalCents = cart.subtotalCents + delivery.totalCents;
    if (!Number.isSafeInteger(totalCents)) throw new BadRequestException('Estimate total is too large');
    return { items: cart.items, subtotalCents: cart.subtotalCents, delivery, totalCents, currency: 'KES', reservesStock: false };
  }

  @Public()
  @Post('quote')
  async quote(@Body() body: unknown) {
    await this.requireCatalogue();
    // Validate before reaching inventory, so malformed requests cannot amplify load.
    if (!cartSchema.safeParse(body).success) throw new BadRequestException('Invalid cart');
    const rows = await this.inventory.getShelfStock('boutique');
    return quoteStorefrontCart(body, rows);
  }
}
