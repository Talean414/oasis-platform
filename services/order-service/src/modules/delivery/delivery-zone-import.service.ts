import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { createHash } from 'crypto';
import { z } from 'zod';
import { parseZoneCsv } from '../../common/delivery-zone-csv';
import { PrismaService } from '../../prisma/prisma.service';

const inputSchema = z.object({ csv: z.string().min(1).max(256000), dryRun: z.boolean(), previewHash: z.string().regex(/^[a-f0-9]{64}$/).optional(), actor: z.string().trim().min(1).max(200) }).strict().refine((v) => v.dryRun || !!v.previewHash);

/** Reviewed zone import. Gateway authenticates and supplies actor; no rate or carrier activation is implied. */
@Injectable()
export class DeliveryZoneImportService {
  constructor(private readonly prisma: PrismaService) {}
  async import(body: unknown) {
    const parsed = inputSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException('Invalid zone import');
    let rows: ReturnType<typeof parseZoneCsv>;
    try { rows = parseZoneCsv(parsed.data.csv); } catch (e) { throw new BadRequestException((e as Error).message); }
    return this.prisma.$transaction(async (tx) => {
      const carriers = new Map<string, { id: string; active: boolean; type: string }>();
      for (const code of [...new Set(rows.map((r) => r.carrierCode))].sort()) {
        const found = await tx.$queryRaw<{ id: string; active: boolean; type: string }[]>`SELECT "id", "active", "type" FROM "delivery_carriers" WHERE "code"=${code} FOR UPDATE`;
        if (!found.length || found[0].type === 'STORE_PICKUP') throw new BadRequestException(`Unknown or unsupported delivery carrier: ${code}`);
        carriers.set(code, found[0]);
      }
      for (const code of [...new Set([...rows.map((r) => r.countyCode), '043'])].sort()) {
        const county = await tx.$queryRaw<{ id: number }[]>`SELECT "id" FROM "delivery_counties" WHERE "code"=${code} FOR UPDATE`;
        if (!county.length) throw new BadRequestException(`Unknown county code: ${code}`);
      }
      const origins = await tx.$queryRaw<{ id: string; active: boolean }[]>`SELECT "id", "active" FROM "delivery_locations" WHERE "slug"='oyugis-town' AND "countyId"=43 FOR UPDATE`;
      if (origins.length !== 1) throw new ConflictException('Oyugis origin is not configured');
      const origin = origins[0];
      const plan: any[] = [];
      const plannedSlugs = new Map<string, string>();
      for (const row of rows) {
        const carrier = carriers.get(row.carrierCode)!;
        const locations = await tx.$queryRaw<{ id: string; name: string; slug: string; active: boolean; rateZone: string | null }[]>`SELECT l."id", l."name", l."slug", l."active", l."rateZone" FROM "delivery_locations" l JOIN "delivery_counties" c ON c."id"=l."countyId" WHERE c."code"=${row.countyCode} AND lower(l."name")=lower(${row.town}) FOR UPDATE OF l`;
        if (locations.length > 1) throw new ConflictException(`Ambiguous town at line ${row.line}`);
        const location = locations[0] ?? null;
        if (location && location.rateZone && location.rateZone !== row.rateZone) throw new ConflictException(`Existing town has a different zone at line ${row.line}`);
        // Stable county-prefixed slug avoids collisions between same-name towns.
        const ascii = row.town.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80).replace(/-$/, '');
        const slug = location?.slug ?? `${row.countyCode}-${ascii || createHash('sha256').update(row.town).digest('hex').slice(0, 12)}`;
        if (!location) {
          const townKey = `${row.countyCode}:${row.town.toLowerCase()}`;
          if (plannedSlugs.has(slug) && plannedSlugs.get(slug) !== townKey) throw new ConflictException(`Town slug conflict at line ${row.line}; manual review required`);
          plannedSlugs.set(slug, townKey);
          const collision = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "delivery_locations" WHERE "slug"=${slug}`;
          if (collision.length) throw new ConflictException(`Town slug conflict at line ${row.line}; manual review required`);
        }
        const route = location ? (await tx.$queryRaw<any[]>`SELECT "id", "active", "transitText", "feederFeeCents" FROM "delivery_carrier_routes" WHERE "carrierId"=${carrier.id}::uuid AND "originLocationId"=${origin.id}::uuid AND "destinationLocationId"=${location.id}::uuid FOR UPDATE`)[0] ?? null : null;
        const stations = location ? await tx.$queryRaw<any[]>`SELECT "id", "name", "active", "landmark", "phone", "supportsPickup", "supportsDoor", "serviceVersion" FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier.id}::uuid AND "locationId"=${location.id}::uuid AND lower("name")=lower(${row.name}) FOR UPDATE` : [];
        if (stations.length > 1) throw new ConflictException(`Ambiguous station at line ${row.line}`);
        const station = stations[0] ?? null;
        if (station && !station.supportsPickup) throw new ConflictException(`Station has no pickup service at line ${row.line}; configure pickup before activating it`);
        const linked = route && station ? (await tx.$queryRaw<any[]>`SELECT "routeId" FROM "delivery_route_stations" WHERE "routeId"=${route.id}::uuid AND "stationId"=${station.id}::uuid`).length > 0 : false;
        const rate = await tx.$queryRaw<{ version: number; count: bigint }[]>`SELECT card."version", count(t."id")::bigint AS "count" FROM "delivery_carrier_zone_rate_cards" card LEFT JOIN "delivery_carrier_zone_rates" t ON t."carrierId"=card."carrierId" AND t."rateZone"=card."rateZone" WHERE card."carrierId"=${carrier.id}::uuid AND card."rateZone"=${row.rateZone} GROUP BY card."version"`;
        plan.push({ row, carrier, location, slug, route, station, linked, rateVersion: rate[0]?.version ?? null, hasRates: (rate[0]?.count ?? 0n) > 0n });
      }
      // Preview hash covers all state which can change the meaning of applying.
      const previewHash = createHash('sha256').update(JSON.stringify({ csv: parsed.data.csv, origin, plan })).digest('hex');
      if (!parsed.data.dryRun && previewHash !== parsed.data.previewHash) throw new ConflictException('Delivery configuration changed; preview the import again');
      if (!parsed.data.dryRun) {
        await tx.$executeRaw`UPDATE "delivery_locations" SET "active"=true WHERE "id"=${origin.id}::uuid`;
        for (const p of plan) {
          const r = p.row;
          // Re-find rows created by prior rows in this same import.
          let places = await tx.$queryRaw<{ id: string }[]>`SELECT l."id" FROM "delivery_locations" l JOIN "delivery_counties" c ON c."id"=l."countyId" WHERE c."code"=${r.countyCode} AND lower(l."name")=lower(${r.town})`;
          if (!places.length) places = await tx.$queryRaw<{ id: string }[]>`INSERT INTO "delivery_locations" ("countyId", "name", "slug", "rateZone", "active") SELECT "id", ${r.town}, ${p.slug}, ${r.rateZone}, true FROM "delivery_counties" WHERE "code"=${r.countyCode} RETURNING "id"`;
          const locationId = places[0].id;
          await tx.$executeRaw`UPDATE "delivery_locations" SET "rateZone"=${r.rateZone}, "active"=true WHERE "id"=${locationId}::uuid`;
          const before = await tx.$queryRaw<{ id: string; active: boolean; statusVersion: number }[]>`SELECT "id", "active", "statusVersion" FROM "delivery_carrier_routes" WHERE "carrierId"=${p.carrier.id}::uuid AND "originLocationId"=${origin.id}::uuid AND "destinationLocationId"=${locationId}::uuid FOR UPDATE`;
          const routes = await tx.$queryRaw<{ id: string }[]>`INSERT INTO "delivery_carrier_routes" ("carrierId", "originLocationId", "destinationLocationId", "transitText", "active") VALUES (${p.carrier.id}::uuid, ${origin.id}::uuid, ${locationId}::uuid, ${r.transitText}, true) ON CONFLICT ("carrierId", "originLocationId", "destinationLocationId") DO UPDATE SET "transitText"=EXCLUDED."transitText", "statusVersion"="delivery_carrier_routes"."statusVersion" + CASE WHEN "delivery_carrier_routes"."active" THEN 0 ELSE 1 END, "active"=true RETURNING "id"`;
          if (before.length && !before[0].active) await tx.$executeRaw`INSERT INTO "delivery_route_status_audit" ("routeId", "version", "actor", "previousActive", "currentActive") VALUES (${routes[0].id}::uuid, ${before[0].statusVersion + 1}, ${parsed.data.actor}, false, true)`;
          let stations = await tx.$queryRaw<{ id: string; active: boolean; supportsPickup: boolean; supportsDoor: boolean; serviceVersion: number }[]>`SELECT "id", "active", "supportsPickup", "supportsDoor", "serviceVersion" FROM "delivery_carrier_stations" WHERE "carrierId"=${p.carrier.id}::uuid AND "locationId"=${locationId}::uuid AND lower("name")=lower(${r.name}) FOR UPDATE`;
          if (stations.length) {
            const old = stations[0];
            await tx.$executeRaw`UPDATE "delivery_carrier_stations" SET "landmark"=${r.landmark}, "phone"=${r.phone}, "serviceVersion"="serviceVersion" + CASE WHEN "active" THEN 0 ELSE 1 END, "active"=true WHERE "id"=${old.id}::uuid`;
            if (!old.active) {
              const previous = { active: false, supportsPickup: old.supportsPickup, supportsDoor: old.supportsDoor };
              const current = { ...previous, active: true };
              await tx.$executeRaw`INSERT INTO "delivery_station_service_audit" ("stationId", "version", "actor", "previous", "current") VALUES (${old.id}::uuid, ${old.serviceVersion + 1}, ${parsed.data.actor}, ${JSON.stringify(previous)}::jsonb, ${JSON.stringify(current)}::jsonb)`;
            }
          } else stations = await tx.$queryRaw<{ id: string; active: boolean; supportsPickup: boolean; supportsDoor: boolean; serviceVersion: number }[]>`INSERT INTO "delivery_carrier_stations" ("carrierId", "locationId", "name", "landmark", "phone", "active") VALUES (${p.carrier.id}::uuid, ${locationId}::uuid, ${r.name}, ${r.landmark}, ${r.phone}, true) RETURNING "id", "active", "supportsPickup", "supportsDoor", "serviceVersion"`;
          await tx.$executeRaw`INSERT INTO "delivery_route_stations" ("routeId", "stationId", "carrierId", "destinationLocationId") VALUES (${routes[0].id}::uuid, ${stations[0].id}::uuid, ${p.carrier.id}::uuid, ${locationId}::uuid) ON CONFLICT DO NOTHING`;
        }
        const created = plan.filter((p) => !p.station).length;
        await tx.$executeRaw`INSERT INTO "delivery_station_import_audit" ("actor", "createdCount", "updatedCount", "changes") VALUES (${parsed.data.actor}, ${created}, ${plan.length - created}, ${JSON.stringify({ type: 'ZONE_ROUTE_IMPORT', origin, plan })}::jsonb)`;
      }
      return { dryRun: parsed.data.dryRun, previewHash, originWasActive: origin.active, rows: plan };
    }, { maxWait: 5000, timeout: 60000 });
  }
}
