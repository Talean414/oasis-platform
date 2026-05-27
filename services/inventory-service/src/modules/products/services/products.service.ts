import {
  BadRequestException,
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

  // ─── Create ───────────────────────────────────────────────────────────────

  async createProduct(dto: CreateProductDto) {
    // SKU uniqueness is now enforced on product_variants, not products.
    const existingVariant = await this.prisma.productVariant.findUnique({
      where: { sku: dto.sku },
    });
    if (existingVariant) {
      throw new BadRequestException(
        `A variant with SKU ${dto.sku} already exists`,
      );
    }

    const product = await this.prisma.$transaction(async (tx) => {
      // 1. Create the catalog product.
      const created = await tx.product.create({
        data: {
          name: dto.name,
          description: dto.description,
          category: dto.category ?? ProductCategory.SHOES,
          sizeRunMin: dto.sizeRunMin ?? null,
          sizeRunMax: dto.sizeRunMax ?? null,
        },
      });

      // 2. Create variants from the size run if provided,
      //    otherwise create a single DEFAULT variant.
      if (
        dto.sizeRunMin !== undefined &&
        dto.sizeRunMax !== undefined &&
        dto.sizeRunMax >= dto.sizeRunMin
      ) {
        // Generate one variant per size in the run.
        // SKU format: {base_sku}-{size} e.g. TN-190-42
        const sizes = Array.from(
          { length: dto.sizeRunMax - dto.sizeRunMin + 1 },
          (_, i) => dto.sizeRunMin! + i,
        );
        await tx.productVariant.createMany({
          data: sizes.map((size) => ({
            productId: created.id,
            sku: `${dto.sku}-${size}`,
            size: String(size),
            price: dto.price,
          })),
        });
      } else {
        // Transitional DEFAULT variant — replace after configuring size run.
        await tx.productVariant.create({
          data: {
            productId: created.id,
            sku: dto.sku,
            size: 'DEFAULT',
            price: dto.price,
          },
        });
      }

      return created;
    });

    this.logger.info({
      event: 'product.created',
      productId: product.id,
      name: product.name,
    });

    return this.findById(product.id);
  }

  // ─── Lookups ──────────────────────────────────────────────────────────────

  // SKU now lives on ProductVariant — look up via variant then return product.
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
      include: { variants: true },
    });
  }

  async findVariantById(variantId: string) {
    return this.prisma.productVariant.findUnique({
      where: { id: variantId },
      include: { product: true },
    });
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
        include: { variants: true },
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      this.prisma.product.count({ where }),
    ]);

    return { products, total };
  }

  // Search by product name or variant SKU.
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
      include: { variants: true },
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
    },
  ) {
    const product = await this.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    return this.prisma.product.update({ where: { id }, data: dto });
  }

  async updateVariantPrice(variantId: string, price: number) {
    const variant = await this.prisma.productVariant.findUnique({
      where: { id: variantId },
    });
    if (!variant) throw new NotFoundException('Variant not found');
    return this.prisma.productVariant.update({
      where: { id: variantId },
      data: { price },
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
