import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseProxyService } from '../common/base-proxy.service';

@Injectable()
export class PricingProxyService extends BaseProxyService {
  private readonly baseUrl: string;

  constructor(
    httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    super(httpService);
    this.baseUrl = this.configService.getOrThrow<string>('services.pricing');
  }

  async getProductPrices(branchId: string, productId: string) {
    return this.get(`${this.baseUrl}/api/pricing/${branchId}/${productId}`);
  }

  async getEffectivePrice(branchId: string, productId: string) {
    return this.get(`${this.baseUrl}/api/pricing/${branchId}/${productId}/effective`);
  }

  async createPrice(data: any) {
    return this.post(`${this.baseUrl}/api/pricing`, data);
  }

  async updatePrice(priceId: string, data: any) {
    return this.patch(`${this.baseUrl}/api/pricing/${priceId}`, data);
  }

  async getPrimaryBranch() {
    return this.get(`${this.baseUrl}/api/pricing/config/primary-branch`);
  }

  async getRecommendation(branchId: string, productId: string) {
    return this.get(`${this.baseUrl}/api/recommendations/${branchId}/${productId}`);
  }
}
