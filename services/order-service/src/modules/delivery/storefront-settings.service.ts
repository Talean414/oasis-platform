import { BadRequestException, ConflictException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../prisma/prisma.service';

const schema = z.object({ catalogueEnabled: z.boolean(), pickupEnabled: z.boolean(), deliveryEnabled: z.boolean(), version: z.number().int().min(1).max(2147483646), updatedBy: z.string().trim().min(1).max(128) }).strict();
export interface StorefrontSettings { catalogueEnabled: boolean; pickupEnabled: boolean; deliveryEnabled: boolean; version: number; updatedBy: string | null; updatedAt: Date }

@Injectable()
export class StorefrontSettingsService {
  constructor(private readonly prisma: PrismaService) {}
  async get(): Promise<StorefrontSettings> {
    const rows = await this.prisma.$queryRaw<StorefrontSettings[]>`SELECT "catalogueEnabled", "pickupEnabled", "deliveryEnabled", "version", "updatedBy", "updatedAt" FROM "storefront_settings" WHERE "branchId" = 'boutique'`;
    if (!rows.length) throw new ServiceUnavailableException('Storefront settings are not configured');
    return rows[0];
  }
  async update(input: unknown): Promise<StorefrontSettings> {
    const parsed = schema.safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid storefront settings');
    const v = parsed.data;
    const rows = await this.prisma.$queryRaw<StorefrontSettings[]>`
      UPDATE "storefront_settings" SET "catalogueEnabled"=${v.catalogueEnabled}, "pickupEnabled"=${v.pickupEnabled}, "deliveryEnabled"=${v.deliveryEnabled}, "version"="version"+1, "updatedBy"=${v.updatedBy}, "updatedAt"=now()
      WHERE "branchId"='boutique' AND "version"=${v.version}
      RETURNING "catalogueEnabled", "pickupEnabled", "deliveryEnabled", "version", "updatedBy", "updatedAt"`;
    if (!rows.length) throw new ConflictException('Settings changed or are missing. Refresh and try again.');
    return rows[0];
  }
}
