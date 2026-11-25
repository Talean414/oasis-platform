import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProductCategory, ProductStatus } from '@oasis/prisma-inventory';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateProductDto } from '../dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectPinoLogger(ProductsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
  ) {}

  // ─── Create product ───────────────────────────────────────────────────────
  // Normalize the optional text fields: trimmed, empty → null (the unique
  // index on artNumber must not see '').
  private static normalizeTextFields<T extends {
    artNumber?: string | null;
    design?: string | null;
    colours?: string | null;
    images?: string | null;
  }>(dto: T): T {
    const out: Record<string, unknown> = { ...dto };
    for (const key of ['artNumber', 'design', 'colours', 'images'] as const) {
      const v = out[key];
      if (v !== undefined) {
        out[key] = typeof v === 'string' ? v.trim() || null : v;
      }
    }
    return out as T;
  }

  private async assertArtNumberFree(artNumber: string | null | undefined, excludeProductId?: string) {
    if (!artNumber) return;
    const existing = await this.prisma.product.findUnique({ where: { artNumber } });
    if (existing && existing.id !== excludeProductId) {
      throw new ConflictException(
        `Art number ${artNumber} is already assigned to "${existing.name}"`,
      );
    }
  }

  async createProduct(dto: CreateProductDto) {
    const existingVariant = await this.prisma.productVariant.findUnique({
      where: { sku: dto.sku },
    });
    if (existingVariant) {
      throw new BadRequestException(
        `A variant with SKU ${dto.sku} already exists`,
      );
    }

    const fields = ProductsService.normalizeTextFields(dto);
    await this.assertArtNumberFree(fields.artNumber);

    const product = await this.prisma.$transaction(async (tx) => {
      const created = await tx.product.create({
        data: {
          name: dto.name,
          description: dto.description,
          category: dto.category ?? ProductCategory.SHOES,
          sizeRunMin: dto.sizeRunMin ?? null,
          sizeRunMax: dto.sizeRunMax ?? null,
          artNumber: fields.artNumber ?? null,
          design: fields.design ?? null,
          colours: fields.colours ?? null,
          images: fields.images ?? null,
        },
      });

      return created;
    });

    this.logger.info({
      event: 'product.created',
      productId: product.id,
      name: product.name,
    });

    return this.findById(product.id);
  }

  // ─── Create size group ────────────────────────────────────────────────────
  // Creates a ProductSizeGroup and generates one variant per size in the run.
  // Each variant gets its own SKU: {baseSku}-{size} e.g. TN-190-40.
  // The base SKU is derived from the product's DEFAULT variant SKU.

  async createSizeGroup(
    productId: string,
    dto: {
      name: string;
      sizeRunMin: number;
      sizeRunMax: number;
      wholesalePrice: number;
      retailPrice: number;
      pairingRuleApplies?: boolean;
      pairingLeniencyEnabled?: boolean;
      leniencyScope?: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
    },
  ) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: { variants: true, sizeGroups: true },
    });
    if (!product) throw new NotFoundException('Product not found');

    if (dto.sizeRunMax < dto.sizeRunMin) {
      throw new BadRequestException(
        `sizeRunMax (${dto.sizeRunMax}) must be >= sizeRunMin (${dto.sizeRunMin})`,
      );
    }

    const existingGroup = product.sizeGroups.find((g) => g.name === dto.name);
    if (existingGroup) {
      throw new ConflictException(
        `Size group "${dto.name}" already exists for this product`,
      );
    }

    // Derive base SKU from product name or first existing variant
    const rawBase =
      product.variants[0]?.sku ??
      product.name.replace(/\s+/g, '-').toUpperCase();
    // Scope SKU to size group so overlapping sizes across groups do not conflict.
    // e.g. TN190 + group "36-41" -> TN190-36-41-36 ... TN190-36-41-41
    const groupSlug = dto.name.replace(/[^a-zA-Z0-9]/g, '-').toUpperCase();
    const baseSku = `${rawBase}-${groupSlug}`;

    const sizes = Array.from(
      { length: dto.sizeRunMax - dto.sizeRunMin + 1 },
      (_, i) => dto.sizeRunMin + i,
    );

    // Check for SKU conflicts before creating anything
    const skusToCreate = sizes.map((size) => `${baseSku}-${size}`);
    const conflicts = await this.prisma.productVariant.findMany({
      where: { sku: { in: skusToCreate } },
      select: { sku: true },
    });
    if (conflicts.length > 0) {
      throw new ConflictException(
        `SKU conflicts detected: ${conflicts.map((c) => c.sku).join(', ')}`,
      );
    }

    const sizeGroup = await this.prisma.$transaction(async (tx) => {
      // 1. Create the size group
      const group = await tx.productSizeGroup.create({
        data: {
          productId,
          name: dto.name,
          sizeRunMin: dto.sizeRunMin,
          sizeRunMax: dto.sizeRunMax,
          pairingRuleApplies: dto.pairingRuleApplies ?? false,
          pairingLeniencyEnabled: dto.pairingLeniencyEnabled ?? false,
          leniencyScope: dto.leniencyScope ?? 'PER_MIRROR_PAIR',
        },
      });

      // 2. Generate one variant per size
      await tx.productVariant.createMany({
        data: sizes.map((size) => ({
          productId,
          sizeGroupId: group.id,
          sku: `${baseSku}-${size}`,
          size: String(size),
          wholesalePrice: dto.wholesalePrice,
          retailPrice: dto.retailPrice,
        })),
      });

      // 3. Provision zero-count shelf stock rows on every branch shelf so the
      // new sizes are immediately visible in branch inventory (previously a
      // row only appeared once the first transfer touched it via upsert).
      const newVariants = await tx.productVariant.findMany({
        where: { sizeGroupId: group.id },
        select: { id: true },
      });
      const shelfLocations = await tx.stockLocation.findMany({
        where: { type: 'SHELF' },
        select: { id: true },
      });
      if (shelfLocations.length > 0) {
        await tx.shelfStock.createMany({
          data: shelfLocations.flatMap((loc) =>
            newVariants.map((v) => ({ locationId: loc.id, variantId: v.id })),
          ),
          skipDuplicates: true,
        });
      }

      // 4. Update product display hint to reflect full range across all groups
      const allGroups = await tx.productSizeGroup.findMany({
        where: { productId },
        select: { sizeRunMin: true, sizeRunMax: true },
      });
      const globalMin = Math.min(...allGroups.map((g) => g.sizeRunMin));
      const globalMax = Math.max(...allGroups.map((g) => g.sizeRunMax));
      await tx.product.update({
        where: { id: productId },
        data: { sizeRunMin: globalMin, sizeRunMax: globalMax },
      });

      return group;
    });

    this.logger.info({
      event: 'product.size_group.created',
      productId,
      sizeGroupId: sizeGroup.id,
      name: dto.name,
      sizeRunMin: dto.sizeRunMin,
      sizeRunMax: dto.sizeRunMax,
      variantsCreated: sizes.length,
    });

    return this.findSizeGroupById(sizeGroup.id);
  }

  // ─── Size group lookups ───────────────────────────────────────────────────

  async findSizeGroupById(id: string) {
    return this.prisma.productSizeGroup.findUnique({
      where: { id },
      include: { variants: true },
    });
  }

  async listSizeGroups(productId: string) {
    return this.prisma.productSizeGroup.findMany({
      where: { productId },
      include: { variants: true },
      orderBy: { sizeRunMin: 'asc' },
    });
  }

  async updateSizeGroup(
    id: string,
    dto: {
      pairingRuleApplies?: boolean;
      pairingLeniencyEnabled?: boolean;
      leniencyScope?: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
    },
  ) {
    const group = await this.prisma.productSizeGroup.findUnique({ where: { id } });
    if (!group) throw new NotFoundException('Size group not found');
    return this.prisma.productSizeGroup.update({ where: { id }, data: dto });
  }

  async deleteSizeGroup(id: string) {
    const group = await this.prisma.productSizeGroup.findUnique({
      where: { id },
      include: { variants: true },
    });
    if (!group) throw new NotFoundException('Size group not found');

    const variantIds = group.variants.map((v) => v.id);
    const [stockCount, reservationCount] = await Promise.all([
      this.prisma.shelfStock.count({
        where: { variantId: { in: variantIds }, pairCount: { gt: 0 } },
      }),
      this.prisma.inventoryReservation.count({
        where: { variantId: { in: variantIds }, status: 'ACTIVE' },
      }),
    ]);

    if (stockCount > 0 || reservationCount > 0) {
      throw new BadRequestException(
        'Cannot delete size group with active stock or reservations',
      );
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.productVariant.deleteMany({ where: { sizeGroupId: id } });
      await tx.productSizeGroup.delete({ where: { id } });
    });

    this.logger.info({ event: 'product.size_group.deleted', sizeGroupId: id });
    return { deleted: true };
  }

  // ─── Product lookups ──────────────────────────────────────────────────────

  async findBySku(sku: string) {
    const variant = await this.prisma.productVariant.findUnique({
      where: { sku },
      include: { product: true },
    });
    return variant?.product ?? null;
  }

  async findById(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        variants: true,
        sizeGroups: {
          include: { variants: true },
          orderBy: { sizeRunMin: 'asc' },
        },
      },
    });
  }

  async findVariantById(variantId: string) {
    const variant = await this.prisma.productVariant.findUnique({
      where: { id: variantId },
      include: { product: true, sizeGroup: true },
    });
    if (!variant) throw new NotFoundException('Variant not found');
    return variant;
  }

  // ─── List ─────────────────────────────────────────────────────────────────

  async listProducts(params?: {
    status?: ProductStatus;
    category?: ProductCategory;
    limit?: number;
    offset?: number;
  }) {
    const { status, category, limit = 100, offset = 0 } = params ?? {};
    const where = {
      ...(status ? { status } : {}),
      ...(category ? { category } : {}),
    };

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: {
          variants: true,
          sizeGroups: {
            include: { variants: true },
            orderBy: { sizeRunMin: 'asc' },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      this.prisma.product.count({ where }),
    ]);

    return { products, total };
  }

  async searchProducts(query: string) {
    return this.prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          {
            variants: {
              some: { sku: { contains: query, mode: 'insensitive' } },
            },
          },
        ],
      },
      include: {
        variants: true,
        sizeGroups: {
          include: { variants: true },
          orderBy: { sizeRunMin: 'asc' },
        },
      },
      take: 20,
    });
  }

  // ─── Update ───────────────────────────────────────────────────────────────

  async updateProduct(
    id: string,
    dto: {
      name?: string;
      description?: string;
      sizeRunMin?: number;
      sizeRunMax?: number;
      pairingRuleApplies?: boolean;
      pairingLeniencyEnabled?: boolean;
      artNumber?: string | null;
      design?: string | null;
      colours?: string | null;
      images?: string | null;
    },
  ) {
    const product = await this.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    const data = ProductsService.normalizeTextFields(dto);
    await this.assertArtNumberFree(data.artNumber, id);
    return this.prisma.product.update({ where: { id }, data });
  }

  async updateVariantPrice(
    variantId: string,
    prices: { wholesalePrice?: number; retailPrice?: number },
  ) {
    const variant = await this.prisma.productVariant.findUnique({
      where: { id: variantId },
    });
    if (!variant) throw new NotFoundException('Variant not found');
    return this.prisma.productVariant.update({
      where: { id: variantId },
      data: prices,
    });
  }

  // ─── Status ───────────────────────────────────────────────────────────────

  async discontinueProduct(id: string) {
    const product = await this.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    return this.prisma.product.update({
      where: { id },
      data: { status: ProductStatus.DISCONTINUED },
    });
  }

  async reactivateProduct(id: string) {
    const product = await this.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    return this.prisma.product.update({
      where: { id },
      data: { status: ProductStatus.ACTIVE },
    });
  }
}
