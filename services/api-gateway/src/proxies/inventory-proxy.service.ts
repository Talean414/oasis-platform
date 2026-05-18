import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseProxyService } from '../common/base-proxy.service';

@Injectable()
export class InventoryProxyService extends BaseProxyService {
  private readonly baseUrl: string;

  constructor(
    httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    super(httpService);
    this.baseUrl = this.configService.getOrThrow<string>('services.inventory');
  }

  async listProducts(params?: { status?: string; limit?: number; offset?: number }) {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.limit) query.set('limit', String(params.limit));
    if (params?.offset) query.set('offset', String(params.offset));
    const qs = query.toString();
    return this.get(`${this.baseUrl}/api/products${qs ? `?${qs}` : ''}`);
  }

  async createProduct(data: any) {
    return this.post(`${this.baseUrl}/api/products`, data);
  }

  async updateProduct(id: string, data: any) {
    return this.patch(`${this.baseUrl}/api/products/${id}`, data);
  }

  async discontinueProduct(id: string) {
    return this.patch(`${this.baseUrl}/api/products/${id}/discontinue`, {});
  }

  async reactivateProduct(id: string) {
    return this.patch(`${this.baseUrl}/api/products/${id}/reactivate`, {});
  }

  async searchProducts(query: string) {
    return this.get(`${this.baseUrl}/api/products/search?query=${encodeURIComponent(query)}`);
  }

  async getProduct(id: string) {
  return this.get(`${this.baseUrl}/api/products/${id}`);
}
  async listGlobalInventory(params?: { limit?: number; offset?: number }) {
    const query = new URLSearchParams();
    if (params?.limit) query.set('limit', String(params.limit));
    if (params?.offset) query.set('offset', String(params.offset));
    const qs = query.toString();
    return this.get(`${this.baseUrl}/api/global-inventory${qs ? `?${qs}` : ''}`);
  }

  async getGlobalInventory(productId: string) {
    return this.get(`${this.baseUrl}/api/global-inventory/${productId}`);
  }

  async addGlobalStock(
    productId: string,
    data: { quantity: number; performedBy: string; reason?: string },
    headers?: Record<string, string>,
  ) {
    return this.post(`${this.baseUrl}/api/global-inventory/${productId}/add-stock`, data, headers);
  }

  async transferToBranch(data: {
    productId: string;
    sourceBranchId?: string;
    destinationBranchId: string;
    quantity: number;
    performedBy: string;
    reason?: string;
  }) {
    return this.post(`${this.baseUrl}/api/transfers`, data);
  }

  async getBranchInventory(branchId: string) {
    return this.get(`${this.baseUrl}/api/inventory/${branchId}`);
  }

  async reserveInventory(data: any, headers?: Record<string, string>) {
    return this.post(`${this.baseUrl}/api/reservations`, data, headers);
  }

  async completeReservation(reservationId: string, headers?: Record<string, string>) {
    return this.patch(`${this.baseUrl}/api/reservations/${reservationId}/complete`, {}, headers);
  }

  async releaseReservation(reservationId: string, headers?: Record<string, string>) {
    return this.patch(`${this.baseUrl}/api/reservations/${reservationId}/release`, {}, headers);
  }
}
