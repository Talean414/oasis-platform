import Anthropic from '@anthropic-ai/sdk';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';

export interface PriceRecommendation {
  recommendedAmount: number;
  confidenceScore: number;
  reason: string;
}

@Injectable()
export class AiService {
  private readonly client: Anthropic;

  constructor(
    @InjectPinoLogger(AiService.name)
    private readonly logger: PinoLogger,
    private readonly configService: ConfigService,
  ) {
    // Key validated at startup via env.validation.ts — no silent failure here
    const apiKey = this.configService.getOrThrow<string>('anthropicApiKey');
    this.client = new Anthropic({ apiKey });
  }

  generateFallbackRecommendation(wholesalePrice: number): PriceRecommendation {
    // Standard Kenyan retail markup: 30% above wholesale, rounded to nearest 50
    const raw = wholesalePrice * 1.3;
    const rounded = Math.ceil(raw / 50) * 50;

    return {
      recommendedAmount: rounded,
      confidenceScore: 0.6,
      reason: `Standard 30% markup on wholesale price of KES ${wholesalePrice}`,
    };
  }

  async generateRetailPriceRecommendation(params: {
    productName: string;
    productSku: string;
    wholesalePrice: number;
    retailPriceHistory: Array<{ amount: number; changedAt: string; reason?: string }>;
    currentRetailPrice: number | null;
    branchId: string;
  }): Promise<PriceRecommendation> {
    // Skip expensive AI calls for completely new products
    if (params.retailPriceHistory.length === 0) {
      this.logger.debug(
        { event: 'ai.recommendation.formula_fallback', productSku: params.productSku },
        'No price history — using formula fallback',
      );
      return this.generateFallbackRecommendation(params.wholesalePrice);
    }

    const prompt = `You are a retail pricing analyst for a Kenyan business.
Product: ${params.productName} (SKU: ${params.productSku})
Branch: ${params.branchId}
Wholesale price: KES ${params.wholesalePrice}
Current retail price: ${params.currentRetailPrice ? `KES ${params.currentRetailPrice}` : 'Not set'}
Price history (most recent first):
${params.retailPriceHistory.map((h) => `- KES ${h.amount} (${h.changedAt})${h.reason ? ` — ${h.reason}` : ''}`).join('\n')}

Based on this data, recommend an optimal retail price. Consider:
- Typical Kenyan retail margins (20-40% above wholesale for most goods)
- Price history trends
- Round numbers are preferred (e.g. 850 not 847)

Respond ONLY with a valid JSON object, no markdown, no explanation:
{"recommendedAmount": <number>, "confidenceScore": <0.0-1.0>, "reason": "<one sentence>"}`;

    try {
      const response = await this.client.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 500, // was 200 — too tight, JSON + reason easily hits truncation
        messages: [{ role: 'user', content: prompt }],
      });

      const text = response.content
        .filter((b) => b.type === 'text')
        .map((b) => (b as any).text)
        .join('');

      this.logger.debug(
        { event: 'ai.recommendation.raw_response', productSku: params.productSku },
        'Received Claude response',
      );

      // Strip markdown wrappers Claude sometimes returns
      const clean = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();

      // JSON.parse can throw — wrap it so a bad Claude response doesn't
      // propagate as an unhandled SyntaxError 500
      let parsed: any;
      try {
        parsed = JSON.parse(clean);
      } catch {
        this.logger.warn(
          { event: 'ai.recommendation.parse_failed', raw: clean, productSku: params.productSku },
          'Failed to parse Claude JSON response — using formula fallback',
        );
        return this.generateFallbackRecommendation(params.wholesalePrice);
      }

      const result: PriceRecommendation = {
        recommendedAmount: Number(parsed.recommendedAmount),
        confidenceScore: Number(parsed.confidenceScore),
        reason: parsed.reason,
      };

      this.logger.info({
        event: 'ai.recommendation.generated',
        productSku: params.productSku,
        branchId: params.branchId,
        recommendedAmount: result.recommendedAmount,
        confidenceScore: result.confidenceScore,
      });

      return result;
    } catch (err: any) {
      // Anthropic API error (network, rate limit, auth) — not a parse error
      this.logger.error(
        { event: 'ai.recommendation.api_failed', error: err?.message, productSku: params.productSku },
        'Claude API call failed',
      );
      throw err; // re-throw — caller (RecommendationsService) handles fallback to cache
    }
  }
}
