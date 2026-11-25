import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../../prisma/prisma.service';

const schema = z.object({ variantIds: z.array(z.string().uuid()).min(1).max(50) }).strict();

/** Internal retail price projection; no customer-provided price is accepted. */
@Injectable()
export class StorefrontPricingService {
  constructor(private readonly prisma: PrismaService) {}
  async getMany(input: unknown) {
    const parsed = schema.safeParse(input);
    if (!parsed.success) throw new BadRequestException('Invalid variant list');
    const ids = parsed.data.variantIds.map((id) => id.toLowerCase());
    if (new Set(ids).size !== ids.length) throw new BadRequestException('Duplicate variant');
    const rows = await this.prisma.productVariant.findMany({ where: { id: { in: ids } }, include: { product: true } });
    const lookup = new Map(rows.map((v) => [v.id, v]));
    return ids.map((id) => {
      const v = lookup.get(id);
      if (!v || v.product.status !== 'ACTIVE') throw new ConflictException('A product is no longer available');
      return { variantId: v.id, productId: v.product.id, name: v.product.name, sku: v.sku, size: v.size, retailPrice: v.retailPrice.toString(), wholesalePrice: v.wholesalePrice.toString() };
    });
  }
}
