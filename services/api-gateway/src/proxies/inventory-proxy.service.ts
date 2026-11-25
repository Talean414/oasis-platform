import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseProxyService } from '../common/base-proxy.service';
import FormData from 'form-data';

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

  async getDeliveryPacking(variantId: string) { return this.get(`${this.baseUrl}/api/delivery-packing/${encodeURIComponent(variantId)}`); }
  async getDeliveryPackingBatch(variantIds: string[]) { return this.post(`${this.baseUrl}/api/delivery-packing/batch`, { variantIds }); }
  async setDeliveryPacking(variantId: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery-packing/${encodeURIComponent(variantId)}`, body); }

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

  async uploadProductImage(id: string, file: Express.Multer.File, replaceImageId?: string) {
    const form = new FormData();
    form.append('file', file.buffer, { filename: 'product-image', contentType: file.mimetype || 'application/octet-stream' });
    const query = replaceImageId ? `?replaceImageId=${encodeURIComponent(replaceImageId)}` : '';
    return this.postMultipart(`${this.baseUrl}/api/products/${encodeURIComponent(id)}/images${query}`, form, form.getHeaders());
  }

  async deleteProductImage(id: string, imageId: string) {
    return this.delete(`${this.baseUrl}/api/products/${encodeURIComponent(id)}/images/${encodeURIComponent(imageId)}`);
  }

  async updateVariantPrice(variantId: string, data: any) {
    return this.patch(`${this.baseUrl}/api/products/variants/${variantId}/price`, data);
  }

  async discontinueProduct(id: string) {
    return this.patch(`${this.baseUrl}/api/products/${id}/discontinue`, {});
  }

  async reactivateProduct(id: string) {
    return this.patch(`${this.baseUrl}/api/products/${id}/reactivate`, {});
  }

  // ── Pairing ───────────────────────────────────────────────────────────────

  async getPairingMap(productId: string) {
    return this.get(`${this.baseUrl}/api/pairing/map/${productId}`);
  }

  async validateWholesaleBasket(productId: string, data: any) {
    return this.post(`${this.baseUrl}/api/pairing/validate/${productId}`, data);
  }

  async getPriceRecommendation(wholesalePrice: number) {
    return this.get(`${this.baseUrl}/api/pricing/recommend?wholesalePrice=${encodeURIComponent(wholesalePrice)}`);
  }

  // ── Global Inventory (warehouse) ──────────────────────────────────────────

  async listGlobalInventory(params: { limit?: number; offset?: number }) {
    const query = new URLSearchParams();
    if (params.limit != null) query.set('limit', String(params.limit));
    if (params.offset != null) query.set('offset', String(params.offset));
    return this.get(`${this.baseUrl}/api/global-inventory?${query}`);
  }

  // Returns warehouse stock for all variants of a product.
  async getGlobalInventoryByProduct(productId: string) {
    return this.get(`${this.baseUrl}/api/global-inventory/product/${productId}`);
  }

  // Returns warehouse stock for a specific variant (size).
  async getGlobalInventoryByVariant(variantId: string) {
    return this.get(`${this.baseUrl}/api/global-inventory/variant/${variantId}`);
  }

  // variantId replaces productId — stock is per size now.
  async addGlobalStock(variantId: string, data: any) {
    return this.post(`${this.baseUrl}/api/global-inventory/${variantId}/add-stock`, data);
  }

  // ── Shelf Stock (branch loose pairs) ─────────────────────────────────────

  // Returns shelf stock for a specific branch.
  async getShelfStock(branchId: string) {
    return this.get(`${this.baseUrl}/api/inventory/${branchId}`);
  }

  // Returns cross-branch availability for a variant (used by storefront).
  async getCrossBranchAvailability(variantId: string) {
    return this.get(`${this.baseUrl}/api/inventory/availability/${variantId}`);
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
  async transferPackagedUnits(data: any) {
    return this.post(`${this.baseUrl}/api/transfers/packaged`, data);
  }


  // ── Back store ───────────────────────────────────────────────────────────
  async getBackStoreStock(branchId: string) {
    return this.get(`${this.baseUrl}/api/inventory/back-store/${branchId}`);
  }
  async crackOpenUnits(branchId: string, data: any) {
    return this.post(`${this.baseUrl}/api/inventory/back-store/${branchId}/crack-open`, data);
  }

  // ── Low Stock Alerts ──────────────────────────────────────────────────────

  async getGlobalLowStockAlerts() {
    return this.get(`${this.baseUrl}/api/inventory/alerts/global`);
  }

  async getBranchLowStockAlerts(branchId: string) {
    return this.get(`${this.baseUrl}/api/inventory/alerts/${branchId}`);
  }

  // ── Threshold Management ──────────────────────────────────────────────────

  // variantId replaces productId — thresholds are per size now.
  async updateShelfThreshold(branchId: string, variantId: string, threshold: number) {
    return this.patch(
      `${this.baseUrl}/api/inventory/threshold/${branchId}/${variantId}`,
      { threshold },
    );
  }

  async updateWarehouseThreshold(variantId: string, threshold: number) {
    return this.patch(
      `${this.baseUrl}/api/inventory/threshold/global/${variantId}`,
      { threshold },
    );
  }
  // ── Warehouse receiving ──────────────────────────────────────────────────
  async receiveWarehouseStock(data: any) {
    return this.post(`${this.baseUrl}/api/global-inventory/receive`, data);
  }
  async listWarehousePackagedStock() {
    return this.get(`${this.baseUrl}/api/global-inventory/packaged`);
  }

  // ── Packaging units ──────────────────────────────────────────────────────
  async createPackagingUnit(data: any) {
    return this.post(`${this.baseUrl}/api/packaging`, data);
  }
  async getProductPackaging(productId: string, sizeGroupId?: string) {
    const q = sizeGroupId ? `?sizeGroupId=${sizeGroupId}` : '';
    return this.get(`${this.baseUrl}/api/packaging/${productId}${q}`);
  }
  async deletePackagingUnit(unitId: string) {
    return this.delete(`${this.baseUrl}/api/packaging/unit/${unitId}`);
  }

  async createSizeGroup(productId: string, data: any) {
    return this.post(`${this.baseUrl}/api/products/${productId}/size-groups`, data);
  }

  async listSizeGroups(productId: string) {
    return this.get(`${this.baseUrl}/api/products/${productId}/size-groups`);
  }

  async updateSizeGroup(groupId: string, data: any) {
    return this.patch(`${this.baseUrl}/api/products/size-groups/${groupId}`, data);
  }

}
