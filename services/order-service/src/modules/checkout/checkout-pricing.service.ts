import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { createHash } from 'crypto';
import { InventoryClientService } from '../../common/clients/inventory-client.service';
import { parseKesToCents } from '../../common/cash-tender';
import { PrismaService } from '../../prisma/prisma.service';
import { DeliveryService } from '../delivery/delivery.service';
import { StorefrontSettingsService } from '../delivery/storefront-settings.service';
import { DeliveryZoneCardsService } from '../delivery/delivery-zone-cards.service';
import { assertGuestAccess, guestCapabilityHash } from './guest-capability';

const uuid = z.string().uuid();
const itemsSchema = z.array(z.object({ variantId: uuid, quantity: z.number().int().min(1).max(99) }).strict()).min(1).max(50);
const MAX_CENTS = 999999999999; // fits order-service Decimal(12,2)

/** Internal estimate only; must be repeated and accepted before any future order. */
@Injectable()
export class CheckoutPricingService {
  constructor(private readonly prisma: PrismaService, private readonly inventory: InventoryClientService, private readonly delivery: DeliveryService, private readonly settings: StorefrontSettingsService, private readonly zoneDelivery: DeliveryZoneCardsService) {}
  async estimateForGuest(intentId: string, secret: unknown) {
    const hash = guestCapabilityHash(secret);
    if (!hash || !uuid.safeParse(intentId).success) throw new NotFoundException('Checkout unavailable');
    const id = intentId.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<{ status: string; guestCapabilityHash: string | null; expired: boolean }[]>`SELECT "status", "guestCapabilityHash", ("expiresAt" <= clock_timestamp()) AS "expired" FROM "storefront_checkout_intents" WHERE "id"=${id}::uuid FOR UPDATE`;
      assertGuestAccess(rows[0], hash, ['DRAFT', 'HELD']);
      const quote = await this.estimate(id);
      const expiry = await tx.$queryRaw<{ expired: boolean }[]>`SELECT ("expiresAt" <= clock_timestamp()) AS "expired" FROM "storefront_checkout_intents" WHERE "id"=${id}::uuid`;
      if (expiry[0]?.expired !== false) throw new NotFoundException('Checkout unavailable');
      // Internal wholesale prices are never part of the guest projection.
      return { ...quote, lines: quote.lines.map(({ wholesalePrice: _wholesale, ...line }) => line) };
    }, { maxWait: 5000, timeout: 25000 });
  }

  async estimate(intentId: string) {
    if (!uuid.safeParse(intentId).success) throw new BadRequestException('Invalid checkout intent');
    const rows = await this.prisma.$queryRaw<{ status: string; request: any; expired: boolean }[]>`
      SELECT "status", "request", ("expiresAt" <= clock_timestamp()) AS "expired"
      FROM "storefront_checkout_intents" WHERE "id"=${intentId}::uuid`;
    const row = rows[0];
    if (!row) throw new NotFoundException('Checkout intent not found');
    if (row.expired || !['DRAFT', 'HELD'].includes(row.status)) throw new ConflictException('Checkout intent is not active');
    const parsed = itemsSchema.safeParse(row.request?.items);
    if (!parsed.success || new Set(parsed.data.map((item) => item.variantId.toLowerCase())).size !== parsed.data.length) throw new ConflictException('Invalid checkout items');
    const settings = await this.settings.get();
    const fulfilment = row.request?.fulfilment;
    if (!settings.catalogueEnabled || (fulfilment?.method === 'PICKUP' ? !settings.pickupEnabled : fulfilment?.method === 'DELIVERY' ? !settings.deliveryEnabled : true)) throw new ConflictException('Fulfilment is unavailable');
    const ids = parsed.data.map((item) => item.variantId.toLowerCase());
    const prices = await this.inventory.storefrontPrices(ids);
    if (!Array.isArray(prices) || prices.length !== ids.length) throw new ConflictException('Product prices are unavailable');
    let subtotalCents = 0;
    const lines = parsed.data.map((item, i) => {
      const price = prices[i];
      if (!price || price.variantId !== ids[i] || typeof price.retailPrice !== 'string' || typeof price.wholesalePrice !== 'string' || !/^\d{1,8}(\.\d{1,2})?$/.test(price.wholesalePrice) || typeof price.name !== 'string' || typeof price.sku !== 'string' || typeof price.size !== 'string' || !uuid.safeParse(price.productId).success) throw new ConflictException('Product prices are unavailable');
      let unitPriceCents: number;
      try { unitPriceCents = parseKesToCents(price.retailPrice); } catch { throw new ConflictException('Product price is invalid'); }
      subtotalCents += unitPriceCents * item.quantity;
      if (!Number.isSafeInteger(subtotalCents) || subtotalCents > MAX_CENTS) throw new ConflictException('Checkout amount is too large');
      return { variantId: ids[i], productId: price.productId, name: price.name, sku: price.sku, size: price.size, quantity: item.quantity, unitPriceCents, lineTotalCents: unitPriceCents * item.quantity, wholesalePrice: price.wholesalePrice };
    });
    type LegacyShipping = Awaited<ReturnType<DeliveryService['estimate']>> & { weightGrams: number; bulky: boolean };
    type ZoneShipping = Awaited<ReturnType<DeliveryZoneCardsService['estimate']>> & { kind: 'ZONE'; channelName: string; destinationName: string; handlingFeeCents: number };
    let shipping: LegacyShipping | ZoneShipping | null = null;
    if (fulfilment.method === 'DELIVERY') {
      const packing = await this.inventory.storefrontPacking(ids);
      if (!Array.isArray(packing) || packing.length !== ids.length) throw new ConflictException('Parcel information is unavailable');
      if (fulfilment.routeId !== undefined || fulfilment.stationId !== undefined) {
        if (!uuid.safeParse(fulfilment.routeId).success || !uuid.safeParse(fulfilment.stationId).success || fulfilment.destinationId !== undefined) throw new ConflictException('Delivery route is invalid');
        const parcelItems = parsed.data.map((item, i) => {
          const p = packing[i];
          if (!p || p.variantId !== ids[i] || [p.weightGrams, p.lengthCm, p.widthCm, p.heightCm].some((v) => !Number.isSafeInteger(v) || v! <= 0)) throw new ConflictException('Parcel information is unavailable');
          return { weightGrams: p.weightGrams!, lengthCm: p.lengthCm!, widthCm: p.widthCm!, heightCm: p.heightCm!, quantity: item.quantity };
        });
        const zoneQuote = await this.zoneDelivery.estimate({ routeId: fulfilment.routeId, stationId: fulfilment.stationId, fulfilment: 'PICKUP', items: parcelItems });
        shipping = { ...zoneQuote, kind: 'ZONE', channelName: zoneQuote.carrier, destinationName: zoneQuote.station, handlingFeeCents: zoneQuote.packagingFeeCents };
      } else {
        if (!uuid.safeParse(fulfilment.destinationId).success) throw new ConflictException('Delivery destination is invalid');
        let weightGrams = 0; let bulky = false;
        for (let i = 0; i < ids.length; i++) {
          const profile = packing[i];
          if (!profile || profile.variantId !== ids[i] || !Number.isSafeInteger(profile.weightGrams) || profile.weightGrams! <= 0 || typeof profile.bulky !== 'boolean') throw new ConflictException('Parcel information is unavailable');
          weightGrams += profile.weightGrams! * parsed.data[i].quantity;
          if (!Number.isSafeInteger(weightGrams) || weightGrams > 2147483647) throw new ConflictException('Parcel is too heavy');
          bulky ||= profile.bulky;
        }
        shipping = { ...await this.delivery.estimate({ destinationId: fulfilment.destinationId, weightGrams, bulky }), weightGrams, bulky };
      }
    }
    const totalCents = subtotalCents + (shipping?.totalCents ?? 0);
    if (!Number.isSafeInteger(totalCents) || totalCents > MAX_CENTS) throw new ConflictException('Checkout amount is too large');
    // Fingerprint is a price-change detector, not authentication or a guarantee.
    const quoteHash = createHash('sha256').update(JSON.stringify({ items: lines.map(({ variantId, quantity, unitPriceCents }) => ({ variantId, quantity, unitPriceCents })), fulfilment, subtotalCents, delivery: shipping, totalCents })).digest('hex');
    return { lines, subtotalCents, delivery: shipping, totalCents, currency: 'KES', quoteHash, reservesStock: false };
  }
}
