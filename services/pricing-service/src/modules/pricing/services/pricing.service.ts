import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PricingType } from '@oasis/prisma-pricing';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreatePriceDto } from '../dto/create-price.dto';
import { UpdatePriceDto } from '../dto/update-price.dto';

@Injectable()
export class PricingService {
  private readonly primaryBranchId: string;

  constructor(
    @InjectPinoLogger(PricingService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {
    this.primaryBranchId = this.configService.get<string>('primaryBranchId') ?? 'kisii';
  }

  async createPrice(dto: CreatePriceDto) {
    const existing = await this.prisma.productPrice.findFirst({
      where: {
        branchId: dto.branchId,
        productId: dto.productId,
        pricingType: dto.pricingType,
        active: true,
      },
    });

    if (existing) {
      throw new NotFoundException(
        `${dto.pricingType} price already exists for this product in branch ${dto.branchId}. Update it instead.`,
      );
    }

    // Create price + history atomically — if history write fails,
    // the price is rolled back too. Audit trail stays consistent.
    const price = await this.prisma.$transaction(async (tx) => {
      const created = await tx.productPrice.create({
        data: {
          branchId: dto.branchId,
          productId: dto.productId,
          pricingType: dto.pricingType,
          amount: dto.amount,
          createdBy: dto.createdBy,
        },
      });

      await tx.priceHistory.create({
        data: {
          productPriceId: created.id,
          branchId: dto.branchId,
          productId: dto.productId,
          pricingType: dto.pricingType,
          previousAmount: null,
          newAmount: dto.amount,
          changedBy: dto.createdBy,
          reason: dto.reason,
        },
      });

      return created;
    });

    this.logger.info({
      event: 'price.created',
      priceId: price.id,
      branchId: dto.branchId,
      productId: dto.productId,
      pricingType: dto.pricingType,
      amount: dto.amount,
    });

    return price;
  }

  async updatePrice(priceId: string, dto: UpdatePriceDto) {
    const existing = await this.prisma.productPrice.findUnique({
      where: { id: priceId },
    });

    // NotFoundException — the resource doesn't exist, not a bad request
    if (!existing) {
      throw new NotFoundException(`Price ${priceId} not found`);
    }

    // Atomic: update + history in one transaction
    const updated = await this.prisma.$transaction(async (tx) => {
      const price = await tx.productPrice.update({
        where: { id: priceId },
        data: { amount: dto.amount },
      });

      await tx.priceHistory.create({
        data: {
          productPriceId: existing.id,
          branchId: existing.branchId,
          productId: existing.productId,
          pricingType: existing.pricingType,
          previousAmount: existing.amount,
          newAmount: dto.amount,
          changedBy: dto.changedBy,
          reason: dto.reason,
        },
      });

      return price;
    });

    this.logger.info({
      event: 'price.updated',
      priceId,
      previousAmount: existing.amount,
      newAmount: dto.amount,
      changedBy: dto.changedBy,
    });

    return updated;
  }

  async getBranchProductPrices(branchId: string, productId: string) {
    const prices = await this.prisma.productPrice.findMany({
      where: { branchId, productId, active: true },
    });

    // If no wholesale price for this branch, fall back to primary branch.
    // Return a clearly-marked inherited price object instead of mutating
    // the array with a fake ID — safe for downstream use.
    const hasWholesale = prices.some((p) => p.pricingType === PricingType.WHOLESALE);

    if (!hasWholesale && branchId !== this.primaryBranchId) {
      const primaryWholesale = await this.prisma.productPrice.findFirst({
        where: {
          branchId: this.primaryBranchId,
          productId,
          pricingType: PricingType.WHOLESALE,
          active: true,
        },
      });

      if (primaryWholesale) {
        return {
          prices,
          inherited: {
            ...primaryWholesale,
            // Don't fake the ID — clearly mark it as inherited
            isInherited: true,
            sourceBranchId: this.primaryBranchId,
          },
        };
      }
    }

    return { prices, inherited: null };
  }

  async getWholesalePrice(branchId: string, productId: string) {
    const own = await this.prisma.productPrice.findFirst({
      where: { branchId, productId, pricingType: PricingType.WHOLESALE, active: true },
    });
    if (own) return own;

    if (branchId !== this.primaryBranchId) {
      return this.prisma.productPrice.findFirst({
        where: {
          branchId: this.primaryBranchId,
          productId,
          pricingType: PricingType.WHOLESALE,
          active: true,
        },
      });
    }
    return null;
  }

  async getRetailPrice(branchId: string, productId: string) {
    return this.prisma.productPrice.findFirst({
      where: { branchId, productId, pricingType: PricingType.RETAIL, active: true },
    });
  }

  async getPrimaryBranchId() {
    return this.primaryBranchId;
  }

  async getProductPriceForBranch(branchId: string, productId: string) {
    const [branchPrice, primaryPrice] = await Promise.all([
      this.prisma.productPrice.findFirst({
        where: { branchId, productId, pricingType: PricingType.WHOLESALE, active: true },
      }),
      branchId !== this.primaryBranchId
        ? this.prisma.productPrice.findFirst({
            where: {
              branchId: this.primaryBranchId,
              productId,
              pricingType: PricingType.WHOLESALE,
              active: true,
            },
          })
        : null,
    ]);

    return {
      own: branchPrice,
      inherited: !branchPrice ? primaryPrice : null,
      effectiveAmount: branchPrice?.amount ?? primaryPrice?.amount ?? null,
      isInherited: !branchPrice && !!primaryPrice,
      primaryBranchId: this.primaryBranchId,
    };
  }
}
