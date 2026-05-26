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

  // ── Products ──────────────────────────────────────────────────────────────

  async listProducts(params: { status?: string; limit?: number; offset?: number }) {
    const query = new URLSearchParams();
    if (params.status) query.set('status', params.status);
    if (params.limit != null) query.set('limit', String(params.limit));
    if (params.offset != null) query.set('offset', String(params.offset));
    return this.get(`${this.baseUrl}/api/products?${query}`);
  }

  async searchProducts(query: string) {
    return this.get(`${this.baseUrl}/api/products/search?query=${encodeURIComponent(query)}`);
  }

  async getProduct(id: string) {
    return this.get(`${this.baseUrl}/api/products/${id}`);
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

  // ── Global Inventory ──────────────────────────────────────────────────────

  async listGlobalInventory(params: { limit?: number; offset?: number }) {
    const query = new URLSearchParams();
    if (params.limit != null) query.set('limit', String(params.limit));
    if (params.offset != null) query.set('offset', String(params.offset));
    return this.get(`${this.baseUrl}/api/global-inventory?${query}`);
  }

  async getGlobalInventory(productId: string) {
    return this.get(`${this.baseUrl}/api/global-inventory/${productId}`);
  }

  async addGlobalStock(productId: string, data: any) {
    return this.post(`${this.baseUrl}/api/global-inventory/${productId}/add-stock`, data);
  }

  // ── Branch Inventory ──────────────────────────────────────────────────────

  async getBranchInventory(branchId: string) {
    return this.get(`${this.baseUrl}/api/inventory/${branchId}`);
  }

  // ── Reservations ──────────────────────────────────────────────────────────

  async reserveInventory(data: any, headers?: Record<string, string>) {
    return this.post(`${this.baseUrl}/api/reservations`, data, headers);
  }

  async completeReservation(reservationId: string, headers?: Record<string, string>) {
    return this.patch(`${this.baseUrl}/api/reservations/${reservationId}/complete`, {}, headers);
  }

  async releaseReservation(reservationId: string, headers?: Record<string, string>) {
    return this.patch(`${this.baseUrl}/api/reservations/${reservationId}/release`, {}, headers);
  }

  // ── Transfers ─────────────────────────────────────────────────────────────

  async transferToBranch(data: any) {
    return this.post(`${this.baseUrl}/api/transfers`, data);
  }

  // ── Low Stock Alerts ──────────────────────────────────────────────────────

  async getGlobalLowStockAlerts() {
    return this.get(`${this.baseUrl}/api/inventory/alerts/global`);
  }

  async getBranchLowStockAlerts(branchId: string) {
    return this.get(`${this.baseUrl}/api/inventory/alerts/${branchId}`);
  }

  // ── Threshold Management ──────────────────────────────────────────────────

  async updateBranchThreshold(branchId: string, productId: string, threshold: number) {
    return this.patch(`${this.baseUrl}/api/inventory/threshold/${branchId}/${productId}`, {
      threshold,
    });
  }

  async updateGlobalThreshold(productId: string, threshold: number) {
    return this.patch(`${this.baseUrl}/api/inventory/threshold/global/${productId}`, {
      threshold,
    });
  }
}
