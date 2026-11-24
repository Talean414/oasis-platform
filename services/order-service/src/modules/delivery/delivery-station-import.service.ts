import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { z } from 'zod';
import { createHash } from 'crypto';
import { parseStationCsv } from '../../common/delivery-station-csv';
import { PrismaService } from '../../prisma/prisma.service';

const schema = z.object({ csv: z.string().min(1).max(256000), dryRun: z.boolean(), previewHash: z.string().regex(/^[a-f0-9]{64}$/).optional(), actor: z.string().trim().min(1).max(200) }).strict().refine((v) => v.dryRun || !!v.previewHash);

/** Internal only; gateway enforces branch admin scope and supplies actor. */
@Injectable()
export class DeliveryStationImportService {
  constructor(private readonly prisma: PrismaService) {}
  async import(input: unknown) {
    const result = schema.safeParse(input);
    if (!result.success) throw new BadRequestException('Invalid station import');
    let rows: ReturnType<typeof parseStationCsv>;
    try { rows = parseStationCsv(result.data.csv); } catch (error) { throw new BadRequestException((error as Error).message); }
    const { actor, dryRun } = result.data;
    return this.prisma.$transaction(async (tx) => {
      // Locks are acquired in stable order, serializing imports for a carrier.
      const carriers = new Map<string, string>();
      for (const code of [...new Set(rows.map((r) => r.carrierCode))].sort()) {
        const matches = await tx.$queryRaw<{ id: string }[]>`SELECT "id" FROM "delivery_carriers" WHERE "code"=${code} FOR UPDATE`;
        if (matches.length !== 1) throw new BadRequestException(`Unknown carrier code: ${code}`);
        carriers.set(code, matches[0].id);
      }
      const resolved: { line: number; carrierId: string; locationId: string; carrierCode: string; county: string; town: string; name: string; landmark: string; phone: string | null }[] = [];
      const keys = new Set<string>();
      for (const row of rows) {
        const locations = await tx.$queryRaw<{ id: string }[]>`SELECT l."id" FROM "delivery_locations" l JOIN "delivery_counties" c ON c."id"=l."countyId" WHERE (c."code"=${row.county} OR lower(c."name")=lower(${row.county})) AND lower(l."name")=lower(${row.town})`;
        if (locations.length !== 1) throw new BadRequestException(`Unknown or ambiguous county/town at line ${row.line}`);
        const carrierId = carriers.get(row.carrierCode)!; const locationId = locations[0].id;
        const key = `${carrierId}:${locationId}:${row.name.toLowerCase()}`;
        if (keys.has(key)) throw new BadRequestException(`Duplicate station at line ${row.line}`);
        keys.add(key); resolved.push({ line: row.line, carrierId, locationId, carrierCode: row.carrierCode, county: row.county, town: row.town, name: row.name, landmark: row.landmark, phone: row.phone });
      }
      const changes: { stationId: string | null; line: number; action: 'CREATE' | 'UPDATE'; previous: unknown; current: unknown }[] = [];
      for (const row of resolved) {
        const existing = await tx.$queryRaw<{ id: string; name: string; landmark: string; phone: string | null; active: boolean; supportsPickup: boolean; supportsDoor: boolean }[]>`SELECT "id", "name", "landmark", "phone", "active", "supportsPickup", "supportsDoor" FROM "delivery_carrier_stations" WHERE "carrierId"=${row.carrierId}::uuid AND "locationId"=${row.locationId}::uuid AND lower("name")=lower(${row.name}) FOR UPDATE`;
        if (existing.length > 1) throw new ConflictException(`Ambiguous existing station at line ${row.line}; manual review required`);
        const previous = existing[0] ?? null;
        const current = { carrierId: row.carrierId, locationId: row.locationId, carrierCode: row.carrierCode, county: row.county, town: row.town, name: previous?.name ?? row.name, landmark: row.landmark, phone: row.phone };
        let id = previous?.id ?? null;
        if (!dryRun && previous) await tx.$executeRaw`UPDATE "delivery_carrier_stations" SET "landmark"=${row.landmark}, "phone"=${row.phone} WHERE "id"=${previous.id}::uuid`;
        if (!dryRun && !previous) {
          // New stations stay inactive, with no route association.
          const inserted = await tx.$queryRaw<{ id: string }[]>`INSERT INTO "delivery_carrier_stations" ("carrierId", "locationId", "name", "landmark", "phone", "active") VALUES (${row.carrierId}::uuid, ${row.locationId}::uuid, ${row.name}, ${row.landmark}, ${row.phone}, false) RETURNING "id"`;
          id = inserted[0].id;
        }
        changes.push({ stationId: id, line: row.line, action: previous ? 'UPDATE' : 'CREATE', previous, current });
      }
      const created = changes.filter((c) => c.action === 'CREATE').length; const updated = changes.length - created;
      // Bind approval to the exact file and observed previous state. Created IDs
      // are excluded because they don't exist during preview. Mismatch rolls
      // back every write, including changes made earlier in this transaction.
      const comparison = changes.map((c) => ({ ...c, stationId: c.action === 'CREATE' ? null : c.stationId }));
      const previewHash = createHash('sha256').update(JSON.stringify({ csv: result.data.csv, changes: comparison })).digest('hex');
      if (!dryRun && previewHash !== result.data.previewHash) throw new ConflictException('Station data changed; preview the import again');
      if (!dryRun) await tx.$executeRaw`INSERT INTO "delivery_station_import_audit" ("actor", "createdCount", "updatedCount", "changes") VALUES (${actor}, ${created}, ${updated}, ${JSON.stringify(changes)}::jsonb)`;
      return { dryRun, created, updated, changes, previewHash };
    }, { maxWait: 5000, timeout: 30000 });
  }
}
