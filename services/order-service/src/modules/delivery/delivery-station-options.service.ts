import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../prisma/prisma.service';

const uuid = z.string().uuid();
const input = z.object({ active: z.boolean(), supportsPickup: z.boolean(), supportsDoor: z.literal(false), version: z.number().int().min(0).max(2147483646), actor: z.string().trim().min(1).max(200) }).strict().refine((v) => !v.active || v.supportsPickup);
@Injectable()
export class DeliveryStationOptionsService {
  constructor(private readonly prisma: PrismaService) {}
  async list(cursor?: string) {
    if (cursor !== undefined && !uuid.safeParse(cursor).success) throw new BadRequestException('Invalid station cursor');
    const after = cursor?.toLowerCase() ?? null;
    const rows = await this.prisma.$queryRaw<{ id: string; carrier: string; county: string; town: string; name: string; active: boolean; supportsPickup: boolean; supportsDoor: boolean; serviceVersion: number }[]>`
      SELECT s."id", c."name" AS "carrier", co."name" AS "county", l."name" AS "town", s."name", s."active", s."supportsPickup", s."supportsDoor", s."serviceVersion"
      FROM "delivery_carrier_stations" s JOIN "delivery_carriers" c ON c."id"=s."carrierId" JOIN "delivery_locations" l ON l."id"=s."locationId" JOIN "delivery_counties" co ON co."id"=l."countyId"
      WHERE (${after}::uuid IS NULL OR s."id">${after}::uuid) ORDER BY s."id" LIMIT 51`;
    const items = rows.slice(0, 50); return { items, nextCursor: rows.length > 50 ? items[items.length - 1].id : null };
  }
  async update(stationId: string, body: unknown) {
    const parsed = input.safeParse(body);
    if (!uuid.safeParse(stationId).success || !parsed.success) throw new BadRequestException('Invalid station service options');
    const v = parsed.data;
    return this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<{ active: boolean; supportsPickup: boolean; supportsDoor: boolean; serviceVersion: number }[]>`SELECT "active", "supportsPickup", "supportsDoor", "serviceVersion" FROM "delivery_carrier_stations" WHERE "id"=${stationId}::uuid FOR UPDATE`;
      if (!rows.length) throw new NotFoundException('Station not found');
      const old = rows[0]; if (old.serviceVersion !== v.version) throw new ConflictException('Station changed; reload before saving');
      const previous = { active: old.active, supportsPickup: old.supportsPickup, supportsDoor: old.supportsDoor };
      const current = { active: v.active, supportsPickup: v.supportsPickup, supportsDoor: v.supportsDoor };
      if (JSON.stringify(previous) === JSON.stringify(current)) return { ...current, version: old.serviceVersion };
      const version = old.serviceVersion + 1;
      await tx.$executeRaw`UPDATE "delivery_carrier_stations" SET "active"=${v.active}, "supportsPickup"=${v.supportsPickup}, "supportsDoor"=${v.supportsDoor}, "serviceVersion"=${version} WHERE "id"=${stationId}::uuid`;
      await tx.$executeRaw`INSERT INTO "delivery_station_service_audit" ("stationId", "version", "actor", "previous", "current") VALUES (${stationId}::uuid, ${version}, ${v.actor}, ${JSON.stringify(previous)}::jsonb, ${JSON.stringify(current)}::jsonb)`;
      return { ...current, version };
    });
  }
}
