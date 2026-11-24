import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../prisma/prisma.service';

const uuid = z.string().uuid();
const integer = z.number().int().min(0).max(2147483647);
const rate = z.object({ minWeightGrams: integer.min(1), maxWeightGrams: integer.min(1).nullable(), baseFeeCents: integer, extraKgFeeCents: integer, packagingFeeCents: integer }).strict();
type Rate = z.infer<typeof rate>;
const card = z.object({ version: integer.max(2147483646), actor: z.string().trim().min(1).max(200), rates: z.array(rate).max(100) }).strict();
function validateRates(rates: Rate[]) {
  const sorted = [...rates].sort((a, b) => a.minWeightGrams - b.minWeightGrams);
  for (let i = 0; i < sorted.length; i++) {
    const item = sorted[i];
    if (item.maxWeightGrams !== null && item.maxWeightGrams < item.minWeightGrams) throw new BadRequestException('Invalid weight range');
    if (i && (sorted[i - 1].maxWeightGrams === null || sorted[i - 1].maxWeightGrams! >= item.minWeightGrams)) throw new BadRequestException('Overlapping weight ranges');
  }
}

/** Internal foundation. Gateway authorizes rate edits; estimates are not exposed until trusted packing is available. */
@Injectable()
export class DeliveryRouteEngineService {
  constructor(private readonly prisma: PrismaService) {}

  async listLocations() {
    // Only towns with an active, explicitly configured route and station from
    // Oyugis appear; geography alone is not a promise of carrier coverage.
    return this.prisma.$queryRaw<{ countyCode: string; county: string; locationId: string; town: string }[]>`
      SELECT DISTINCT c."code" AS "countyCode", c."name" AS "county", d."id" AS "locationId", d."name" AS "town"
      FROM "delivery_carrier_routes" r JOIN "delivery_carriers" car ON car."id"=r."carrierId"
      JOIN "delivery_locations" origin ON origin."id"=r."originLocationId" JOIN "delivery_locations" d ON d."id"=r."destinationLocationId"
      JOIN "delivery_counties" c ON c."id"=d."countyId" JOIN "delivery_route_stations" rs ON rs."routeId"=r."id"
      JOIN "delivery_carrier_stations" s ON s."id"=rs."stationId"
      WHERE origin."slug"='oyugis-town' AND origin."active" AND d."active" AND r."active" AND car."active" AND s."active" AND s."supportsPickup"
      AND car."type" <> 'STORE_PICKUP' AND EXISTS (SELECT 1 FROM "delivery_carrier_zone_rates" t WHERE t."carrierId"=car."id" AND t."rateZone"=d."rateZone") ORDER BY c."name", d."name", d."id"`;
  }

  async listStations(locationId: string) {
    if (!uuid.safeParse(locationId).success) throw new BadRequestException('Invalid delivery location');
    return this.prisma.$queryRaw<{ routeId: string; stationId: string; carrierName: string; town: string; stationName: string; landmark: string; supportsPickup: boolean; supportsDoor: boolean; transitText: string }[]>`
      SELECT r."id" AS "routeId", s."id" AS "stationId", c."name" AS "carrierName", d."name" AS "town", s."name" AS "stationName", s."landmark", s."supportsPickup", s."supportsDoor", r."transitText"
      FROM "delivery_carrier_routes" r JOIN "delivery_carriers" c ON c."id"=r."carrierId" JOIN "delivery_locations" origin ON origin."id"=r."originLocationId" JOIN "delivery_locations" d ON d."id"=r."destinationLocationId"
      JOIN "delivery_route_stations" rs ON rs."routeId"=r."id" JOIN "delivery_carrier_stations" s ON s."id"=rs."stationId"
      WHERE d."id"=${locationId}::uuid AND origin."slug"='oyugis-town' AND origin."active" AND d."active" AND r."active" AND c."active" AND s."active" AND s."supportsPickup"
      AND c."type" <> 'STORE_PICKUP' AND EXISTS (SELECT 1 FROM "delivery_carrier_zone_rates" t WHERE t."carrierId"=c."id" AND t."rateZone"=d."rateZone") ORDER BY c."name", s."name", s."id" LIMIT 100`;
  }

  async listRateCards() {
    const routes = await this.prisma.$queryRaw<{ id: string; carrier: string; destination: string; origin: string; active: boolean; rateVersion: number; statusVersion: number }[]>`SELECT r."id", c."name" AS "carrier", d."name" AS "destination", o."name" AS "origin", r."active", r."rateVersion", r."statusVersion" FROM "delivery_carrier_routes" r JOIN "delivery_carriers" c ON c."id"=r."carrierId" JOIN "delivery_locations" o ON o."id"=r."originLocationId" JOIN "delivery_locations" d ON d."id"=r."destinationLocationId" ORDER BY r."id" LIMIT 101`;
    const limited = routes.slice(0, 100);
    const cards = await Promise.all(limited.map(async (r) => ({ ...r, rates: await this.prisma.$queryRaw<Rate[]>`SELECT "minWeightGrams", "maxWeightGrams", "baseFeeCents", "extraKgFeeCents", "packagingFeeCents" FROM "delivery_route_rates" WHERE "routeId"=${r.id}::uuid ORDER BY "minWeightGrams"` })));
    return { items: cards, hasMore: routes.length > 100 };
  }

  async setRouteActive(routeId: string, body: unknown) {
    const input = z.object({ active: z.boolean(), version: integer.max(2147483646), actor: z.string().trim().min(1).max(200) }).strict().safeParse(body);
    if (!uuid.safeParse(routeId).success || !input.success) throw new BadRequestException('Invalid route status');
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<{ active: boolean; statusVersion: number }[]>`SELECT "active", "statusVersion" FROM "delivery_carrier_routes" WHERE "id"=${routeId}::uuid FOR UPDATE`;
      if (!rows.length) throw new NotFoundException('Route not found');
      if (rows[0].statusVersion !== input.data.version) throw new ConflictException('Route changed; reload before saving');
      if (rows[0].active === input.data.active) return { active: rows[0].active, version: rows[0].statusVersion };
      const version = rows[0].statusVersion + 1;
      await tx.$executeRaw`UPDATE "delivery_carrier_routes" SET "active"=${input.data.active}, "statusVersion"=${version} WHERE "id"=${routeId}::uuid`;
      await tx.$executeRaw`INSERT INTO "delivery_route_status_audit" ("routeId", "version", "actor", "previousActive", "currentActive") VALUES (${routeId}::uuid, ${version}, ${input.data.actor}, ${rows[0].active}, ${input.data.active})`;
      return { active: input.data.active, version };
    });
  }

  async replaceRates(routeId: string, input: unknown) {
    const parsed = card.safeParse(input);
    if (!uuid.safeParse(routeId).success || !parsed.success) throw new BadRequestException('Invalid route rate card');
    const data = parsed.data; validateRates(data.rates);
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<{ rateVersion: number }[]>`SELECT "rateVersion" FROM "delivery_carrier_routes" WHERE "id"=${routeId}::uuid FOR UPDATE`;
      if (!rows.length) throw new NotFoundException('Route not found');
      if (rows[0].rateVersion !== data.version) throw new ConflictException('Rate card changed; reload before saving');
      const previous = await tx.$queryRaw<Rate[]>`SELECT "minWeightGrams", "maxWeightGrams", "baseFeeCents", "extraKgFeeCents", "packagingFeeCents" FROM "delivery_route_rates" WHERE "routeId"=${routeId}::uuid ORDER BY "minWeightGrams"`;
      await tx.$executeRaw`DELETE FROM "delivery_route_rates" WHERE "routeId"=${routeId}::uuid`;
      for (const item of data.rates) await tx.$executeRaw`INSERT INTO "delivery_route_rates" ("routeId", "minWeightGrams", "maxWeightGrams", "baseFeeCents", "extraKgFeeCents", "packagingFeeCents") VALUES (${routeId}::uuid, ${item.minWeightGrams}, ${item.maxWeightGrams}, ${item.baseFeeCents}, ${item.extraKgFeeCents}, ${item.packagingFeeCents})`;
      const version = data.version + 1;
      await tx.$executeRaw`UPDATE "delivery_carrier_routes" SET "rateVersion"=${version} WHERE "id"=${routeId}::uuid`;
      await tx.$executeRaw`INSERT INTO "delivery_route_rate_audit" ("routeId", "version", "actor", "previous", "current") VALUES (${routeId}::uuid, ${version}, ${data.actor}, ${JSON.stringify(previous)}::jsonb, ${JSON.stringify(data.rates)}::jsonb)`;
      return { routeId: routeId.toLowerCase(), version };
    });
  }

  /** Only for internal trusted-parcel use; NOT a customer order or price lock. */
  async estimate(input: unknown) {
    const parsed = z.object({ routeId: uuid, stationId: uuid, fulfilment: z.literal('PICKUP'), billableWeightGrams: integer.min(1) }).strict().safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid route estimate');
    const x = parsed.data;
    const rows = await this.prisma.$queryRaw<{ carrierName: string; locationName: string; stationName: string; transitText: string; feederFeeCents: number; rateVersion: number; minWeightGrams: number | null; maxWeightGrams: number | null; baseFeeCents: number | null; extraKgFeeCents: number | null; packagingFeeCents: number | null }[]>`
      SELECT c."name" AS "carrierName", dest."name" AS "locationName", s."name" AS "stationName", r."transitText", r."feederFeeCents", r."rateVersion", t."minWeightGrams", t."maxWeightGrams", t."baseFeeCents", t."extraKgFeeCents", t."packagingFeeCents"
      FROM "delivery_carrier_routes" r JOIN "delivery_carriers" c ON c."id"=r."carrierId" JOIN "delivery_locations" origin ON origin."id"=r."originLocationId" JOIN "delivery_locations" dest ON dest."id"=r."destinationLocationId"
      JOIN "delivery_route_stations" rs ON rs."routeId"=r."id" JOIN "delivery_carrier_stations" s ON s."id"=rs."stationId"
      LEFT JOIN "delivery_route_rates" t ON t."routeId"=r."id"
      WHERE r."id"=${x.routeId}::uuid AND s."id"=${x.stationId}::uuid AND origin."slug"='oyugis-town' AND origin."active" AND dest."active" AND r."active" AND c."active" AND s."active" AND s."supportsPickup"`;
    if (!rows.length) throw new NotFoundException('Route or station unavailable');
    const rates: Rate[] = rows.filter((r) => r.minWeightGrams !== null).map((r) => ({ minWeightGrams: r.minWeightGrams!, maxWeightGrams: r.maxWeightGrams, baseFeeCents: r.baseFeeCents!, extraKgFeeCents: r.extraKgFeeCents!, packagingFeeCents: r.packagingFeeCents! }));
    try { rates.forEach((r) => rate.parse(r)); validateRates(rates); } catch { throw new ConflictException('Route rate card requires review'); }
    const matches = rates.filter((r) => x.billableWeightGrams >= r.minWeightGrams && (r.maxWeightGrams === null || x.billableWeightGrams <= r.maxWeightGrams));
    if (matches.length !== 1) throw new ConflictException('No unique rate for parcel');
    const tier = matches[0];
    // Base covers minWeightGrams; every started additional kg incurs extraKgFee.
    const extraKg = Math.ceil((x.billableWeightGrams - tier.minWeightGrams) / 1000);
    const carrierFeeCents = tier.baseFeeCents + extraKg * tier.extraKgFeeCents;
    const totalCents = carrierFeeCents + rows[0].feederFeeCents + tier.packagingFeeCents;
    if (!Number.isSafeInteger(totalCents) || totalCents > 2147483647) throw new ConflictException('Route price exceeds supported range');
    return { routeId: x.routeId.toLowerCase(), stationId: x.stationId.toLowerCase(), fulfilment: x.fulfilment, billableWeightGrams: x.billableWeightGrams, carrierName: rows[0].carrierName, locationName: rows[0].locationName, stationName: rows[0].stationName, transitText: rows[0].transitText, rateVersion: rows[0].rateVersion, carrierFeeCents, feederFeeCents: rows[0].feederFeeCents, packagingFeeCents: tier.packagingFeeCents, totalCents };
  }
}
