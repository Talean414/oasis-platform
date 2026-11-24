import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../../prisma/prisma.service';

const idSchema = z.string().uuid();
const profileSchema = z.object({ weightGrams: z.number().int().min(1).max(1000000), bulky: z.boolean(), dimensions: z.object({ lengthCm: z.number().int().min(1).max(10000), widthCm: z.number().int().min(1).max(10000), heightCm: z.number().int().min(1).max(10000) }).strict().nullable().optional(), updatedBy: z.string().trim().min(1).max(128) }).strict();

@Injectable()
export class DeliveryPackingService {
  constructor(private readonly prisma: PrismaService) {}
  async get(variantId: string) {
    if (!idSchema.safeParse(variantId).success) throw new BadRequestException('Invalid variant id');
    const rows = await this.prisma.$queryRaw<any[]>`
      SELECT v."id" AS "variantId", p."weightGrams", p."bulky", p."lengthCm", p."widthCm", p."heightCm", p."updatedBy", p."updatedAt"
      FROM "product_variants" v LEFT JOIN "delivery_packing_profiles" p ON p."variantId" = v."id"
      WHERE v."id" = ${variantId}::uuid`;
    if (!rows.length) throw new NotFoundException('Variant not found');
    return rows[0];
  }
  async getMany(input: unknown) {
    const result = z.object({ variantIds: z.array(idSchema).min(1).max(50) }).strict().safeParse(input);
    if (!result.success || new Set(result.data.variantIds).size !== result.data.variantIds.length) throw new BadRequestException('Invalid variant list');
    return Promise.all(result.data.variantIds.map((id) => this.get(id)));
  }
  async set(variantId: string, input: unknown) {
    if (!idSchema.safeParse(variantId).success) throw new BadRequestException('Invalid variant id');
    const parsed = profileSchema.safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid packing profile');
    const { weightGrams, bulky, updatedBy, dimensions } = parsed.data;
    const replaceDimensions = dimensions !== undefined;
    const length = dimensions?.lengthCm ?? null; const width = dimensions?.widthCm ?? null; const height = dimensions?.heightCm ?? null;
    const rows = await this.prisma.$queryRaw<any[]>`
      INSERT INTO "delivery_packing_profiles" ("variantId", "weightGrams", "bulky", "lengthCm", "widthCm", "heightCm", "updatedBy")
      SELECT "id", ${weightGrams}, ${bulky}, ${length}, ${width}, ${height}, ${updatedBy} FROM "product_variants" WHERE "id" = ${variantId}::uuid
      ON CONFLICT ("variantId") DO UPDATE SET "weightGrams"=EXCLUDED."weightGrams", "bulky"=EXCLUDED."bulky", "lengthCm"=CASE WHEN ${replaceDimensions} THEN EXCLUDED."lengthCm" ELSE "delivery_packing_profiles"."lengthCm" END, "widthCm"=CASE WHEN ${replaceDimensions} THEN EXCLUDED."widthCm" ELSE "delivery_packing_profiles"."widthCm" END, "heightCm"=CASE WHEN ${replaceDimensions} THEN EXCLUDED."heightCm" ELSE "delivery_packing_profiles"."heightCm" END, "updatedBy"=EXCLUDED."updatedBy", "updatedAt"=now()
      RETURNING "variantId", "weightGrams", "bulky", "lengthCm", "widthCm", "heightCm", "updatedBy", "updatedAt"`;
    if (!rows.length) throw new NotFoundException('Variant not found');
    return rows[0];
  }
}
