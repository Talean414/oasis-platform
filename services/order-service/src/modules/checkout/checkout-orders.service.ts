import { BadRequestException, ConflictException, Injectable, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { z } from 'zod';
import { InventoryClientService } from '../../common/clients/inventory-client.service';
import { centsToDecimal } from '../../common/order-totals';
import { storefrontAccounting } from '../../common/storefront-accounting';
import { DEFAULT_VAT_RATE_PERCENT, vatFromInclusiveCents } from '../../common/vat';
import { PrismaService } from '../../prisma/prisma.service';
import { CheckoutPricingService } from './checkout-pricing.service';
import { assertGuestAccess, guestCapabilityHash } from './guest-capability';

const uuid = z.string().uuid();
const hashSchema = z.string().regex(/^[0-9a-f]{64}$/);
const itemsSchema = z.array(z.object({ variantId: uuid, quantity: z.number().int().min(1).max(99) }).strict()).min(1).max(50);
const recipientSchema = z.object({ fullName: z.string().min(2).max(120), phone: z.string().regex(/^254[17]\d{8}$/), addressNote: z.string().max(300) }).strict();

/** Internal order creation. Never exposed as public checkout or payment yet. */
@Injectable()
export class CheckoutOrdersService {
  constructor(private readonly prisma: PrismaService, private readonly pricing: CheckoutPricingService, private readonly inventory: InventoryClientService) {}

  async createPickup(intentId: string, acceptedQuoteHash: string) {
    return this.create(intentId, acceptedQuoteHash, 'PICKUP');
  }

  async createDelivery(intentId: string, acceptedQuoteHash: string) {
    return this.create(intentId, acceptedQuoteHash, 'DELIVERY');
  }

  async createForGuest(intentId: string, secret: unknown, acceptedQuoteHash: string, method: 'PICKUP' | 'DELIVERY') {
    const hash = guestCapabilityHash(secret);
    if (!hash || !uuid.safeParse(intentId).success) throw new NotFoundException('Checkout unavailable');
    if (method !== 'PICKUP' && method !== 'DELIVERY') throw new BadRequestException('Invalid fulfilment');
    return this.create(intentId, acceptedQuoteHash, method, hash);
  }

  private async create(intentId: string, acceptedQuoteHash: string, method: 'PICKUP' | 'DELIVERY', guestHash?: string) {
    if (!uuid.safeParse(intentId).success || !hashSchema.safeParse(acceptedQuoteHash).success) throw new BadRequestException('Invalid checkout confirmation');
    const id = intentId.toLowerCase();
    return this.prisma.$transaction(async (tx) => {
      // Serialize order creation and cancellation on the same intent. An order
      // and its intent state commit together; retry after a lost response reads
      // the unique order link instead of creating another sale.
      const rows = await tx.$queryRaw<{ status: string; guestCapabilityHash: string | null; request: any; expired: boolean }[]>`
        SELECT "status", "guestCapabilityHash", "request", ("expiresAt" <= clock_timestamp()) AS "expired" FROM "storefront_checkout_intents" WHERE "id"=${id}::uuid FOR UPDATE`;
      const intent = rows[0];
      if (guestHash !== undefined) assertGuestAccess(intent, guestHash, ['DRAFT', 'HELD', 'ORDERED']);
      if (!intent) throw new NotFoundException('Checkout intent not found');
      if (intent.status === 'ORDERED') {
        const existing = await tx.$queryRaw<{ orderId: string; quoteHash: string; status: string; fulfilment: string }[]>`SELECT s."orderId", s."quoteHash", s."fulfilment", o."status"::text AS "status" FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId" WHERE s."intentId"=${id}::uuid`;
        if (!existing.length || existing[0].quoteHash !== acceptedQuoteHash || existing[0].fulfilment !== method) throw new ConflictException('Checkout was already confirmed with different terms');
        return { orderId: existing[0].orderId, status: existing[0].status, alreadyCreated: true };
      }
      if (intent.status !== 'HELD' || intent.expired) throw new ConflictException('A current stock hold is required');
      if (intent.request?.fulfilment?.method !== method) throw new ConflictException('Fulfilment does not match checkout');
      const parsedItems = itemsSchema.safeParse(intent.request?.items);
      const recipient = recipientSchema.safeParse(intent.request?.recipient);
      if (!parsedItems.success || !recipient.success) throw new ConflictException('Checkout details are invalid');
      // Always re-read server prices and capability settings; a hash of the
      // previously displayed terms only detects a change, it is not auth.
      const quote = await this.pricing.estimate(id);
      if ((method === 'PICKUP') !== (quote.delivery === null) || quote.quoteHash !== acceptedQuoteHash) throw new ConflictException('Prices or delivery details changed. Review the updated quote before confirming.');
      let accounting: ReturnType<typeof storefrontAccounting>;
      try { accounting = storefrontAccounting({ lines: quote.lines, discountCents: 0, delivery: quote.delivery }); }
      catch { throw new ServiceUnavailableException('Checkout totals cannot be reconciled'); }
      if (accounting.productSubtotalCents !== quote.subtotalCents || accounting.totalCents !== quote.totalCents) throw new ServiceUnavailableException('Checkout totals cannot be reconciled');
      const held = await this.inventory.verifyStorefrontBatch(id, parsedItems.data);
      const expiry = new Date(held.expiresAt).getTime();
      const expected = new Set(parsedItems.data.map((i) => i.variantId.toLowerCase()));
      const reservationSchema = z.array(z.object({ variantId: uuid, reservationId: uuid }).strict());
      const reservations = reservationSchema.safeParse(held.reservations);
      const actual = reservations.success ? new Set(reservations.data.map((r) => r.variantId.toLowerCase())) : new Set<string>();
      // Leave enough time for this bounded transaction to commit before expiry.
      if (held.batchId !== id || !Number.isFinite(expiry) || expiry <= Date.now() + 30000 || !reservations.success || reservations.data.length !== expected.size || actual.size !== expected.size || [...expected].some((v) => !actual.has(v))) throw new ConflictException('The stock hold is no longer valid');
      if (!Number.isSafeInteger(quote.totalCents) || quote.totalCents <= 0) throw new ServiceUnavailableException('Invalid checkout total');
      const order = await tx.order.create({ data: {
        branchId: 'boutique', employeeId: 'web-checkout', orderType: 'RETAIL', status: 'PENDING',
        subtotal: centsToDecimal(quote.subtotalCents), total: centsToDecimal(quote.totalCents),
        // Provisional legacy-schema value only; web receipts and payments are
        // blocked until the delivery VAT treatment and receipt are approved.
        vatRate: DEFAULT_VAT_RATE_PERCENT, vatAmount: centsToDecimal(vatFromInclusiveCents(quote.totalCents, DEFAULT_VAT_RATE_PERCENT)),
        reservationReference: JSON.stringify(reservations.data.map((r) => r.reservationId)),
        items: { create: quote.lines.map((line) => ({ productId: line.productId, variantId: line.variantId, productSku: line.sku, variantSku: line.sku, productName: line.name, size: line.size, quantity: line.quantity, wholesalePrice: line.wholesalePrice, retailPrice: centsToDecimal(line.unitPriceCents), selectedPrice: centsToDecimal(line.unitPriceCents), total: centsToDecimal(line.lineTotalCents) })) },
      } });
      const deliverySnapshot = quote.delivery === null ? null : JSON.stringify(quote.delivery);
      await tx.$executeRaw`INSERT INTO "storefront_orders" ("orderId", "intentId", "quoteHash", "recipientName", "recipientPhone", "addressNote", "fulfilment", "deliverySnapshot") VALUES (${order.id}::uuid, ${id}::uuid, ${acceptedQuoteHash}, ${recipient.data.fullName}, ${recipient.data.phone}, ${recipient.data.addressNote}, ${method}, ${deliverySnapshot}::jsonb)`;
      await tx.$executeRaw`UPDATE "storefront_checkout_intents" SET "status"='ORDERED', "request"=NULL WHERE "id"=${id}::uuid`;
      return { orderId: order.id, status: 'PENDING', alreadyCreated: false };
    }, { maxWait: 5000, timeout: 25000 });
  }
}
