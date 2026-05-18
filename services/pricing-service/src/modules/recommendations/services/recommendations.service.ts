import { Injectable } from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../../prisma/prisma.service';
import { PricingService } from '../../pricing/services/pricing.service';
import { CreateRecommendedPriceDto } from '../dto/create-recommended-price.dto';
import { AiService } from './ai.service';

@Injectable()
export class RecommendationsService {
  constructor(
    @InjectPinoLogger(RecommendationsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly pricingService: PricingService,
    private readonly aiService: AiService,
  ) {}

  async createRecommendation(dto: CreateRecommendedPriceDto) {
    return this.prisma.recommendedPrice.create({
      data: {
        branchId: dto.branchId,
        productId: dto.productId,
        recommendedAmount: dto.recommendedAmount,
        confidenceScore: dto.confidenceScore,
        generatedBy: dto.generatedBy,
        reason: dto.reason,
      },
    });
  }

  async getLatestRecommendation(branchId: string, productId: string) {
    this.logger.debug(
      { event: 'recommendation.request', branchId, productId },
      'Fetching price recommendation',
    );

    // Get latest cached recommendation and current wholesale price in parallel
    const [existing, wholesale] = await Promise.all([
      this.prisma.recommendedPrice.findFirst({
        where: { branchId, productId },
        orderBy: { createdAt: 'desc' },
      }),
      this.pricingService.getWholesalePrice(branchId, productId),
    ]);

    // Cannot recommend without a wholesale price anchor
    if (!wholesale) {
      this.logger.warn(
        { event: 'recommendation.no_wholesale', branchId, productId },
        'No wholesale price found — cannot generate recommendation',
      );
      return null;
    }

    const wholesaleAmount = Number(wholesale.amount);

    // Check if pricing has changed since the last recommendation
    const priceChangedSinceLastRec = existing
      ? await this.prisma.priceHistory.findFirst({
          where: { branchId, productId, createdAt: { gt: existing.createdAt } },
        })
      : true; // No existing rec — treat as changed so we generate one

    // Return cached recommendation if pricing hasn't changed
    if (existing && !priceChangedSinceLastRec) {
      this.logger.debug(
        { event: 'recommendation.cache_hit', branchId, productId },
        'Returning cached recommendation — no price changes since last generation',
      );
      return {
        amount: Number(existing.recommendedAmount),
        confidenceScore: existing.confidenceScore,
        reason: existing.reason,
      };
    }

    // Generate a fresh recommendation
    try {
      const [retail, history] = await Promise.all([
        this.pricingService.getRetailPrice(branchId, productId),
        this.prisma.priceHistory.findMany({
          where: { branchId, productId },
          orderBy: { createdAt: 'desc' },
          take: 10,
        }),
      ]);

      // Brand new product: no retail price and no history.
      // Skip AI entirely — use deterministic formula.
      if (history.length === 0 && !retail) {
        this.logger.debug(
          { event: 'recommendation.formula_fallback', branchId, productId },
          'New product with no history — using formula',
        );

        const fallback = this.aiService.generateFallbackRecommendation(wholesaleAmount);

        await this.prisma.recommendedPrice.create({
          data: {
            branchId,
            productId,
            recommendedAmount: fallback.recommendedAmount,
            confidenceScore: fallback.confidenceScore,
            generatedBy: 'formula',
            reason: fallback.reason,
            expiresAt: null,
          },
        });

        return fallback;
      }

      // Use AI — we have meaningful history to reason about
      // TODO: productName and productSku should come from inventory-service.
      // Currently passing productId as a placeholder — AI reasoning uses
      // the UUID as a name which is meaningless. Wire up inventory lookup
      // once inter-service calls are established.
      this.logger.debug(
        { event: 'recommendation.ai_generating', branchId, productId },
        'Generating AI recommendation',
      );

      const recommendation = await this.aiService.generateRetailPriceRecommendation({
        productName: productId, // TODO: fetch real name from inventory-service
        productSku: productId,  // TODO: fetch real SKU from inventory-service
        wholesalePrice: wholesaleAmount,
        currentRetailPrice: retail ? Number(retail.amount) : null,
        branchId,
        retailPriceHistory: history.map((h) => ({
          amount: Number(h.newAmount),
          changedAt: h.createdAt.toISOString().split('T')[0],
          reason: h.reason ?? undefined,
        })),
      });

      await this.prisma.recommendedPrice.create({
        data: {
          branchId,
          productId,
          recommendedAmount: recommendation.recommendedAmount,
          confidenceScore: recommendation.confidenceScore,
          generatedBy: 'claude-haiku',
          reason: recommendation.reason,
          expiresAt: null,
        },
      });

      this.logger.info({
        event: 'recommendation.ai_generated',
        branchId,
        productId,
        recommendedAmount: recommendation.recommendedAmount,
        confidenceScore: recommendation.confidenceScore,
      });

      return recommendation;
    } catch (err: any) {
      // AI generation failed — fall back to cached recommendation if available
      this.logger.error(
        { event: 'recommendation.ai_failed', branchId, productId, error: err?.message },
        'AI recommendation failed',
      );

      if (existing) {
        this.logger.warn(
          { event: 'recommendation.cache_fallback', branchId, productId },
          'Returning stale cached recommendation after AI failure',
        );
        return {
          amount: Number(existing.recommendedAmount),
          confidenceScore: existing.confidenceScore,
          reason: existing.reason,
        };
      }

      return null;
    }
  }
}
