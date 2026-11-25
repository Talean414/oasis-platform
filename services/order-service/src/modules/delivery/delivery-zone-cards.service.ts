import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { calculateZoneRate, validateZoneRates, ZoneRate } from '../../common/delivery-zone-rates';
import { deliveryZoneBillableWeight } from '../../common/delivery-zone-weight';
import { PrismaService } from '../../prisma/prisma.service';

const zone = z.enum(['LOCAL_OYUGIS', 'HIGHWAY_NEAR', 'CORRIDOR_MAJOR', 'COAST_LONG', 'REMOTE_UPCOUNTRY']);
const integer = z.number().int().min(0).max(2147483647);
const tier = z.object({ minWeightGrams: integer.min(1), maxWeightGrams: integer.min(1).nullable(), includedWeightGrams: integer, baseFeeCents: integer, extraKgFeeCents: integer, packagingFeeCents: integer }).strict();
const input = z.object({ version: integer.max(2147483646), actor: z.string().trim().min(1).max(200), rates: z.array(tier).max(100) }).strict();

@Injectable()
export class DeliveryZoneCardsService {
  constructor(private readonly prisma: PrismaService) {}
  async list() {
    const carriers = await this.prisma.$queryRaw<{ id: string; code: string; name: string; active: boolean; version: number }[]>`SELECT "id", "code", "name", "active", "version" FROM "delivery_carriers" ORDER BY "name", "id" LIMIT 101`;
    const cards = await this.prisma.$queryRaw<{ carrierId: string; rateZone: string; version: number; rates: ZoneRate[] }[]>`
      SELECT c."carrierId", c."rateZone", c."version", COALESCE(jsonb_agg(jsonb_build_object('minWeightGrams', r."minWeightGrams", 'maxWeightGrams', r."maxWeightGrams", 'includedWeightGrams', r."includedWeightGrams", 'baseFeeCents', r."baseFeeCents", 'extraKgFeeCents', r."extraKgFeeCents", 'packagingFeeCents', r."packagingFeeCents") ORDER BY r."minWeightGrams") FILTER (WHERE r."id" IS NOT NULL), '[]'::jsonb) AS "rates"
      FROM "delivery_carrier_zone_rate_cards" c LEFT JOIN "delivery_carrier_zone_rates" r ON r."carrierId"=c."carrierId" AND r."rateZone"=c."rateZone" GROUP BY c."carrierId", c."rateZone", c."version" ORDER BY c."carrierId", c."rateZone" LIMIT 501`;
    return { carriers: carriers.slice(0, 100), cards: cards.slice(0, 500), hasMore: carriers.length > 100 || cards.length > 500 };
  }
  async setCarrierActive(carrierId: string, body: unknown) {
    const parsed = z.object({ active: z.boolean(), version: integer.max(2147483646), actor: z.string().trim().min(1).max(200) }).strict().safeParse(body);
    if (!z.string().uuid().safeParse(carrierId).success || !parsed.success) throw new BadRequestException('Invalid carrier update');
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<{ active: boolean; version: number }[]>`SELECT "active", "version" FROM "delivery_carriers" WHERE "id"=${carrierId}::uuid FOR UPDATE`;
      if (!rows.length) throw new NotFoundException('Carrier not found');
      if (rows[0].version !== parsed.data.version) throw new ConflictException('Carrier changed; reload before saving');
      if (rows[0].active === parsed.data.active) return { active: rows[0].active, version: rows[0].version };
      const version = rows[0].version + 1;
      await tx.$executeRaw`UPDATE "delivery_carriers" SET "active"=${parsed.data.active}, "version"=${version} WHERE "id"=${carrierId}::uuid`;
      await tx.$executeRaw`INSERT INTO "delivery_carrier_audit" ("carrierId", "version", "actor", "previousActive", "currentActive") VALUES (${carrierId}::uuid, ${version}, ${parsed.data.actor}, ${rows[0].active}, ${parsed.data.active})`;
      return { active: parsed.data.active, version };
    });
  }

  /** Only accepts packing read from inventory by a trusted internal caller. */
  async estimate(body: unknown) {
    const dimension = z.number().int().min(1).max(10000);
    const parsed = z.object({ routeId: z.string().uuid(), stationId: z.string().uuid(), fulfilment: z.literal('PICKUP'), items: z.array(z.object({ weightGrams: z.number().int().min(1).max(1000000), lengthCm: dimension, widthCm: dimension, heightCm: dimension, quantity: z.number().int().min(1).max(99) }).strict()).min(1).max(50) }).strict().safeParse(body);
    if (!parsed.success) throw new BadRequestException('Incomplete or invalid parcel information');
    const v = parsed.data;
    const rows = await this.prisma.$queryRaw<{ carrier: string; carrierId: string; trackingMode: string; county: string; town: string; station: string; landmark: string; transitText: string; rateZone: string; version: number; rates: ZoneRate[] }[]>`
      SELECT c."name" AS "carrier", c."id" AS "carrierId", c."trackingMode", county."name" AS "county", d."name" AS "town", s."name" AS "station", s."landmark", r."transitText", d."rateZone", card."version",
        COALESCE((SELECT jsonb_agg(jsonb_build_object('minWeightGrams', t."minWeightGrams", 'maxWeightGrams', t."maxWeightGrams", 'includedWeightGrams', t."includedWeightGrams", 'baseFeeCents', t."baseFeeCents", 'extraKgFeeCents', t."extraKgFeeCents", 'packagingFeeCents', t."packagingFeeCents") ORDER BY t."minWeightGrams") FROM "delivery_carrier_zone_rates" t WHERE t."carrierId"=card."carrierId" AND t."rateZone"=card."rateZone"), '[]'::jsonb) AS "rates"
      FROM "delivery_carrier_routes" r JOIN "delivery_carriers" c ON c."id"=r."carrierId" JOIN "delivery_locations" origin ON origin."id"=r."originLocationId" JOIN "delivery_locations" d ON d."id"=r."destinationLocationId" JOIN "delivery_counties" county ON county."id"=d."countyId"
      JOIN "delivery_route_stations" rs ON rs."routeId"=r."id" JOIN "delivery_carrier_stations" s ON s."id"=rs."stationId"
      JOIN "delivery_carrier_zone_rate_cards" card ON card."carrierId"=c."id" AND card."rateZone"=d."rateZone"
      WHERE r."id"=${v.routeId}::uuid AND s."id"=${v.stationId}::uuid AND origin."slug"='oyugis-town' AND origin."active" AND d."active" AND r."active" AND c."active" AND c."type" <> 'STORE_PICKUP' AND s."active" AND s."supportsPickup"`;
    if (!rows.length) throw new NotFoundException('Delivery route or station unavailable');
    if (!['DRIVER_HANDOFF', 'RECEIPT_PHOTO', 'WAYBILL'].includes(rows[0].trackingMode)) throw new ConflictException('Delivery tracking mode is unavailable');
    try {
      const weight = deliveryZoneBillableWeight(v.items);
      const fees = calculateZoneRate(rows[0].rates, weight.billableWeightGrams);
      return { routeId: v.routeId.toLowerCase(), stationId: v.stationId.toLowerCase(), fulfilment: v.fulfilment, carrier: rows[0].carrier, carrierId: rows[0].carrierId, trackingMode: rows[0].trackingMode, county: rows[0].county, town: rows[0].town, station: rows[0].station, landmark: rows[0].landmark, transitText: rows[0].transitText, rateZone: rows[0].rateZone, rateVersion: rows[0].version, ...weight, ...fees };
    } catch { throw new ConflictException('Delivery rate unavailable for this parcel'); }
  }

  async replace(carrierId: string, zoneCode: string, body: unknown) {
    const parsed = input.safeParse(body); const zc = zone.safeParse(zoneCode);
    if (!z.string().uuid().safeParse(carrierId).success || !zc.success || !parsed.success) throw new BadRequestException('Invalid zone rate card');
    const data = parsed.data;
    try { validateZoneRates(data.rates); } catch (error) { throw new BadRequestException((error as Error).message); }
    return this.prisma.$transaction(async (tx) => {
      const carrier = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "delivery_carriers" WHERE "id"=${carrierId}::uuid FOR UPDATE`;
      if (!carrier.length) throw new NotFoundException('Carrier not found');
      await tx.$executeRaw`INSERT INTO "delivery_carrier_zone_rate_cards" ("carrierId", "rateZone") VALUES (${carrierId}::uuid, ${zc.data}) ON CONFLICT DO NOTHING`;
      const cards = await tx.$queryRaw<{ version: number }[]>`SELECT "version" FROM "delivery_carrier_zone_rate_cards" WHERE "carrierId"=${carrierId}::uuid AND "rateZone"=${zc.data} FOR UPDATE`;
      if (cards[0].version !== data.version) throw new ConflictException('Rate card changed; reload before saving');
      const previous = await tx.$queryRaw<ZoneRate[]>`SELECT "minWeightGrams", "maxWeightGrams", "includedWeightGrams", "baseFeeCents", "extraKgFeeCents", "packagingFeeCents" FROM "delivery_carrier_zone_rates" WHERE "carrierId"=${carrierId}::uuid AND "rateZone"=${zc.data} ORDER BY "minWeightGrams"`;
      await tx.$executeRaw`DELETE FROM "delivery_carrier_zone_rates" WHERE "carrierId"=${carrierId}::uuid AND "rateZone"=${zc.data}`;
      for (const r of data.rates) await tx.$executeRaw`INSERT INTO "delivery_carrier_zone_rates" ("carrierId", "rateZone", "minWeightGrams", "maxWeightGrams", "includedWeightGrams", "baseFeeCents", "extraKgFeeCents", "packagingFeeCents") VALUES (${carrierId}::uuid, ${zc.data}, ${r.minWeightGrams}, ${r.maxWeightGrams}, ${r.includedWeightGrams}, ${r.baseFeeCents}, ${r.extraKgFeeCents}, ${r.packagingFeeCents})`;
      const version = data.version + 1;
      await tx.$executeRaw`UPDATE "delivery_carrier_zone_rate_cards" SET "version"=${version} WHERE "carrierId"=${carrierId}::uuid AND "rateZone"=${zc.data}`;
      await tx.$executeRaw`INSERT INTO "delivery_carrier_zone_rate_audit" ("carrierId", "rateZone", "version", "actor", "previous", "current") VALUES (${carrierId}::uuid, ${zc.data}, ${version}, ${data.actor}, ${JSON.stringify(previous)}::jsonb, ${JSON.stringify(data.rates)}::jsonb)`;
      return { carrierId: carrierId.toLowerCase(), rateZone: zc.data, version };
    });
  }
}
