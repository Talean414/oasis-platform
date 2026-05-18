import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProductStatus } from '@oasis/prisma-inventory';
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

  async createProduct(dto: CreateProductDto) {
    const existing = await this.findBySku(dto.sku);
    if (existing) {
      throw new BadRequestException(`Product with SKU ${dto.sku} already exists`);
    }

    // Create product AND initialize global inventory atomically.
    // Previously two separate writes — if the second failed, an orphaned
    // product existed with no inventory record.
    const product = await this.prisma.$transaction(async (tx) => {
      const created = await tx.product.create({ data: dto });
      await tx.globalInventory.create({ data: { productId: created.id } });
      return created;
    });

    this.logger.info({
      event: 'product.created',
      productId: product.id,
      sku: product.sku,
    });

    return product;
  }

  async findBySku(sku: string) {
    return this.prisma.product.findUnique({ where: { sku } });
  }

  async findById(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: { globalInventory: true },
    });
  }

  async listProducts(params?: {
    status?: ProductStatus;
    limit?: number;
    offset?: number;
  }) {
    const { status, limit = 100, offset = 0 } = params ?? {};
    const where = status ? { status } : undefined;

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: { globalInventory: true },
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
          { sku: { contains: query, mode: 'insensitive' } },
          { name: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: { globalInventory: true },
      take: 20,
    });
  }

  async updateProduct(id: string, dto: { name?: string; description?: string }) {
    const product = await this.findById(id);
    if (!product) throw new NotFoundException('Product not found');
    return this.prisma.product.update({ where: { id }, data: dto });
  }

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
