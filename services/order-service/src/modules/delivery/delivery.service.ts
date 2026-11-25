import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { calculateDeliveryQuote, validateDeliveryRateTiers } from '../../common/delivery-quote';
import { PrismaService } from '../../prisma/prisma.service';

const uuid = z.string().uuid();
const text = z.string().trim().min(1).max(120);
const cents = z.number().int().min(0).max(2_147_483_647);
const channelSchema = z.object({ name: text, method: z.enum(['BUS', 'COURIER', 'RIDER', 'PICKUP']), enabled: z.boolean(), handlingFeeCents: cents }).strict();
const branchSchema = z.object({ name: text, town: text, enabled: z.boolean() }).strict();
const tiersSchema = z.array(z.object({ minWeightGrams: z.number().int().min(1).max(2_147_483_647), maxWeightGrams: z.number().int().min(1).max(2_147_483_647).nullable(), bulky: z.boolean(), feeCents: cents }).strict()).max(100);
function parse<T>(schema: z.ZodType<T>, input: unknown): T {
  const result = schema.safeParse(input);
  if (!result.success) throw new BadRequestException('Invalid delivery configuration');
  return result.data;
}

@Injectable()
export class DeliveryService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const channels = await this.prisma.$queryRaw<any[]>`SELECT * FROM "delivery_channels" ORDER BY "name", "id"`;
    const branches = await this.prisma.$queryRaw<any[]>`SELECT * FROM "delivery_channel_branches" ORDER BY "town", "name", "id"`;
    const tiers = await this.prisma.$queryRaw<any[]>`SELECT * FROM "delivery_channel_rate_tiers" ORDER BY "minWeightGrams", "id"`;
    return channels.map((channel) => ({ ...channel, branches: branches.filter((b) => b.channelId === channel.id).map((branch) => ({ ...branch, tiers: tiers.filter((t) => t.branchId === branch.id) })) }));
  }

  // Internal-only. Weight must be derived by the gateway from trusted inventory
  // records; the public endpoint never accepts a browser-supplied weight.
  async estimate(body: unknown) {
    const input = parse(z.object({ destinationId: uuid, weightGrams: z.number().int().min(1).max(2147483647), bulky: z.boolean() }).strict(), body);
    // One SQL statement supplies a consistent channel, destination and card snapshot.
    const rows = await this.prisma.$queryRaw<any[]>`
      SELECT c."id" AS "channelId", c."name" AS "channelName", c."method", c."enabled" AS "channelEnabled", c."handlingFeeCents",
             b."name" AS "destinationName", b."town", b."enabled" AS "destinationEnabled",
             t."minWeightGrams", t."maxWeightGrams", t."bulky", t."feeCents"
      FROM "delivery_channel_branches" b JOIN "delivery_channels" c ON c."id"=b."channelId"
      LEFT JOIN "delivery_channel_rate_tiers" t ON t."branchId"=b."id"
      WHERE b."id"=${input.destinationId}::uuid`;
    if (!rows.length || rows[0].method === 'PICKUP') throw new NotFoundException('Delivery destination unavailable');
    const first = rows[0];
    try {
      const cost = calculateDeliveryQuote({ channelEnabled: first.channelEnabled, destinationEnabled: first.destinationEnabled, handlingFeeCents: first.handlingFeeCents, tiers: rows.filter((r) => r.minWeightGrams !== null).map((r) => ({ minWeightGrams: r.minWeightGrams, maxWeightGrams: r.maxWeightGrams, bulky: r.bulky, feeCents: r.feeCents })) }, { weightGrams: input.weightGrams, bulky: input.bulky });
      return { destinationId: input.destinationId, channelId: first.channelId, method: first.method, channelName: first.channelName, destinationName: first.destinationName, town: first.town, ...cost };
    } catch {
      throw new ConflictException('Delivery rate unavailable for this parcel');
    }
  }

  async createChannel(body: unknown) {
    const v = parse(channelSchema, body);
    const rows = await this.prisma.$queryRaw<any[]>`INSERT INTO "delivery_channels" ("name", "method", "enabled", "handlingFeeCents") VALUES (${v.name}, ${v.method}, ${v.enabled}, ${v.handlingFeeCents}) RETURNING *`;
    return rows[0];
  }
  async updateChannel(id: string, body: unknown) {
    parse(uuid, id); const v = parse(channelSchema, body);
    const rows = await this.prisma.$queryRaw<any[]>`UPDATE "delivery_channels" SET "name"=${v.name}, "method"=${v.method}, "enabled"=${v.enabled}, "handlingFeeCents"=${v.handlingFeeCents}, "updatedAt"=now() WHERE "id"=${id}::uuid RETURNING *`;
    if (!rows.length) throw new NotFoundException('Channel not found');
    return rows[0];
  }
  async createBranch(channelId: string, body: unknown) {
    parse(uuid, channelId); const v = parse(branchSchema, body);
    const rows = await this.prisma.$queryRaw<any[]>`INSERT INTO "delivery_channel_branches" ("channelId", "name", "town", "enabled") SELECT "id", ${v.name}, ${v.town}, ${v.enabled} FROM "delivery_channels" WHERE "id"=${channelId}::uuid RETURNING *`;
    if (!rows.length) throw new NotFoundException('Channel not found');
    return rows[0];
  }
  async updateBranch(id: string, body: unknown) {
    parse(uuid, id); const v = parse(branchSchema, body);
    const rows = await this.prisma.$queryRaw<any[]>`UPDATE "delivery_channel_branches" SET "name"=${v.name}, "town"=${v.town}, "enabled"=${v.enabled}, "updatedAt"=now() WHERE "id"=${id}::uuid RETURNING *`;
    if (!rows.length) throw new NotFoundException('Destination not found');
    return rows[0];
  }
  async replaceTiers(id: string, body: unknown) {
    parse(uuid, id); const tiers = parse(tiersSchema, body);
    try { validateDeliveryRateTiers(tiers); } catch (error) { throw new BadRequestException((error as Error).message); }
    return this.prisma.$transaction(async (tx) => {
      // Serializes concurrent updates; readers see either the old or new card.
      const branches = await tx.$queryRaw<any[]>`SELECT "id" FROM "delivery_channel_branches" WHERE "id"=${id}::uuid FOR UPDATE`;
      if (!branches.length) throw new NotFoundException('Destination not found');
      await tx.$executeRaw`DELETE FROM "delivery_channel_rate_tiers" WHERE "branchId"=${id}::uuid`;
      for (const tier of tiers) {
        await tx.$executeRaw`INSERT INTO "delivery_channel_rate_tiers" ("branchId", "minWeightGrams", "maxWeightGrams", "bulky", "feeCents") VALUES (${id}::uuid, ${tier.minWeightGrams}, ${tier.maxWeightGrams}, ${tier.bulky}, ${tier.feeCents})`;
      }
      return { saved: true };
    });
  }
}
