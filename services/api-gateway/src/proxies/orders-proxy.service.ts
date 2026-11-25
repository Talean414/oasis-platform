import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseProxyService } from '../common/base-proxy.service';

@Injectable()
export class OrdersProxyService extends BaseProxyService {
  private readonly baseUrl: string;

  constructor(
    httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    super(httpService);
    this.baseUrl = this.configService.getOrThrow<string>('services.orders');
  }

  async listStorefrontDispatch(cursor?: string) { return this.get(`${this.baseUrl}/api/storefront/dispatch${cursor === undefined ? '' : `?cursor=${encodeURIComponent(cursor)}`}`); }
  async storefrontDispatch(id: string) { return this.get(`${this.baseUrl}/api/storefront/dispatch/${encodeURIComponent(id)}`); }
  async storefrontDispatchPhoto(id: string) { return this.get(`${this.baseUrl}/api/storefront/dispatch/${encodeURIComponent(id)}/photo`); }
  async updateStorefrontDispatch(id: string, body: unknown) { return this.put(`${this.baseUrl}/api/storefront/dispatch/${encodeURIComponent(id)}`, body); }
  async boutiqueStkObservations(orderId: string) { return this.get(`${this.baseUrl}/api/storefront/reconciliation/orders/${encodeURIComponent(orderId)}/stk-observations`); }
  async unresolvedBoutiquePrompts(cursor?: string) { return this.get(`${this.baseUrl}/api/storefront/reconciliation/unresolved-prompts${cursor === undefined ? '' : `?afterOrderId=${encodeURIComponent(cursor)}`}`); }
  async unlinkedStorefrontPayments(cursor?: string) { return this.get(`${this.baseUrl}/api/storefront/reconciliation/unlinked-payments${cursor === undefined ? '' : `?afterPaymentId=${encodeURIComponent(cursor)}`}`); }
  async storefrontCheckoutIssues() { return this.get(`${this.baseUrl}/api/storefront/checkout/issues`); }
  async storefrontSettings() { return this.get(`${this.baseUrl}/api/storefront/settings`); }
  async updateStorefrontSettings(body: unknown) { return this.put(`${this.baseUrl}/api/storefront/settings`, body); }
  async estimateDeliveryZone(body: unknown) { return this.post(`${this.baseUrl}/api/delivery/route-engine/zone-estimate`, body); }
  async stationOptions(cursor?: string) { return this.get(`${this.baseUrl}/api/delivery/route-engine/station-options${cursor === undefined ? '' : `?cursor=${encodeURIComponent(cursor)}`}`); }
  async updateStationOptions(id: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery/route-engine/station-options/${encodeURIComponent(id)}`, body); }
  async importDeliveryZones(body: unknown) { return this.post(`${this.baseUrl}/api/delivery/route-engine/zone-import`, body); }
  async setDeliveryRouteActive(id: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery/route-engine/routes/${encodeURIComponent(id)}/active`, body); }
  async setDeliveryCarrierActive(id: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery/route-engine/carriers/${encodeURIComponent(id)}/active`, body); }
  async deliveryZoneCards() { return this.get(`${this.baseUrl}/api/delivery/route-engine/zone-cards`); }
  async replaceDeliveryZoneCard(carrierId: string, zone: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery/route-engine/zone-cards/${encodeURIComponent(carrierId)}/${encodeURIComponent(zone)}`, body); }
  async routeLocations() { return this.get(`${this.baseUrl}/api/delivery/route-engine/locations`); }
  async routeStations(id: string) { return this.get(`${this.baseUrl}/api/delivery/route-engine/locations/${encodeURIComponent(id)}/stations`); }
  async importDeliveryStations(body: unknown) { return this.post(`${this.baseUrl}/api/delivery/route-engine/stations/import`, body); }
  async routeRateCards() { return this.get(`${this.baseUrl}/api/delivery/route-engine/rate-cards`); }
  async replaceRouteRateCard(id: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery/route-engine/rate-cards/${encodeURIComponent(id)}`, body); }
  async deliveryConfig() { return this.get(`${this.baseUrl}/api/delivery/config`); }
  async estimateDelivery(body: unknown) { return this.post(`${this.baseUrl}/api/delivery/config/estimate`, body); }
  async createDeliveryChannel(body: unknown) { return this.post(`${this.baseUrl}/api/delivery/config/channels`, body); }
  async updateDeliveryChannel(id: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery/config/channels/${encodeURIComponent(id)}`, body); }
  async createDeliveryBranch(id: string, body: unknown) { return this.post(`${this.baseUrl}/api/delivery/config/channels/${encodeURIComponent(id)}/branches`, body); }
  async updateDeliveryBranch(id: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery/config/branches/${encodeURIComponent(id)}`, body); }
  async replaceDeliveryTiers(id: string, body: unknown) { return this.put(`${this.baseUrl}/api/delivery/config/branches/${encodeURIComponent(id)}/tiers`, body); }

  async createOrder(body: any, headers?: Record<string, string>) {
    return this.post(`${this.baseUrl}/api/orders`, body, headers);
  }

  async approveOrder(orderId: string, body: any, headers?: Record<string, string>) {
    return this.patch(`${this.baseUrl}/api/approvals/${orderId}`, body, headers);
  }

  // Discounts. Identity fields are set by the gateway from the JWT.
  async requestDiscount(orderId: string, body: any, headers?: Record<string, string>) {
    return this.post(`${this.baseUrl}/api/orders/${orderId}/discounts`, body, headers);
  }

  async listDiscounts(
    orderId: string,
    scope: { requestingUserBranchId?: string; requestingUserRole?: string },
  ) {
    return this.get(`${this.baseUrl}/api/orders/${orderId}/discounts${this.scopeQuery(scope)}`);
  }

  async listPendingDiscounts(scope: {
    branchId?: string;
    requestingUserBranchId?: string;
    requestingUserRole?: string;
  }) {
    const query = new URLSearchParams();
    if (scope.branchId) query.set('branchId', scope.branchId);
    if (scope.requestingUserBranchId) query.set('requestingUserBranchId', scope.requestingUserBranchId);
    if (scope.requestingUserRole) query.set('requestingUserRole', scope.requestingUserRole);
    const qs = query.toString();
    return this.get(`${this.baseUrl}/api/discounts/pending${qs ? `?${qs}` : ''}`);
  }

  async listUnreviewedDiscounts(scope: {
    branchId?: string;
    requestingUserBranchId?: string;
    requestingUserRole?: string;
  }) {
    const query = new URLSearchParams();
    if (scope.branchId) query.set('branchId', scope.branchId);
    if (scope.requestingUserBranchId) query.set('requestingUserBranchId', scope.requestingUserBranchId);
    if (scope.requestingUserRole) query.set('requestingUserRole', scope.requestingUserRole);
    const qs = query.toString();
    return this.get(`${this.baseUrl}/api/discounts/unreviewed${qs ? `?${qs}` : ''}`);
  }

  async reviewDiscount(discountId: string, body: any, headers?: Record<string, string>) {
    return this.patch(`${this.baseUrl}/api/discounts/${discountId}/review`, body, headers);
  }

  async decideDiscount(discountId: string, body: any, headers?: Record<string, string>) {
    return this.patch(`${this.baseUrl}/api/discounts/${discountId}/decision`, body, headers);
  }

  async getDiscountThreshold(
    branchId: string,
    scope: { requestingUserBranchId?: string; requestingUserRole?: string },
  ) {
    return this.get(
      `${this.baseUrl}/api/branches/${branchId}/discount-threshold${this.scopeQuery(scope)}`,
    );
  }

  async setDiscountThreshold(branchId: string, body: any, headers?: Record<string, string>) {
    return this.put(`${this.baseUrl}/api/branches/${branchId}/discount-threshold`, body, headers);
  }

  private scopeQuery(scope: { requestingUserBranchId?: string; requestingUserRole?: string }) {
    const query = new URLSearchParams();
    if (scope.requestingUserBranchId) query.set('requestingUserBranchId', scope.requestingUserBranchId);
    if (scope.requestingUserRole) query.set('requestingUserRole', scope.requestingUserRole);
    const qs = query.toString();
    return qs ? `?${qs}` : '';
  }

  async getOrder(
    orderId: string,
    scope: { requestingUserBranchId?: string; requestingUserRole?: string },
  ) {
    const query = new URLSearchParams();
    if (scope.requestingUserBranchId) query.set('requestingUserBranchId', scope.requestingUserBranchId);
    if (scope.requestingUserRole) query.set('requestingUserRole', scope.requestingUserRole);
    const qs = query.toString();
    return this.get(`${this.baseUrl}/api/orders/${orderId}${qs ? `?${qs}` : ''}`);
  }

  async recordPayment(orderId: string, body: any, headers?: Record<string, string>) {
    return this.post(`${this.baseUrl}/api/orders/${orderId}/payments`, body, headers);
  }

  // M-Pesa STK push. Identity fields are set by the gateway from the JWT.
  async initiateMpesaStk(orderId: string, body: any, headers?: Record<string, string>) {
    return this.post(`${this.baseUrl}/api/payments/mpesa/${orderId}/stkpush`, body, headers);
  }

  // Buni calls this with no JWT; the order-service never trusts the body —
  // it records only what its tolerance mode allows and logs everything.
  // The STK callback route is unsigned by design, gated by a capability
  // token appended to the callbackUrl at initiation.
  async mpesaCallback(body: any, token?: string) {
    const qs = token ? `?token=${encodeURIComponent(token)}` : '';
    return this.post(`${this.baseUrl}/api/payments/mpesa/callback${qs}`, body);
  }

  // Buni IPN — SIGNED by KCB (RSA-SHA256 over the raw body). The raw bytes
  // and the Signature header must reach the order-service untouched, so
  // this relays the buffer, not a re-serialised object.
  async kcbIpn(rawBody: Buffer, signature?: string) {
    return this.postRaw(
      `${this.baseUrl}/api/payments/mpesa/ipn`,
      rawBody,
      signature ? { signature } : undefined,
    );
  }

  // Exchange (Step 8): identity fields are set by the gateway from the JWT.
  async createExchange(orderId: string, body: any, headers?: Record<string, string>) {
    return this.post(`${this.baseUrl}/api/orders/${orderId}/exchange`, body, headers);
  }

  async getReceipt(
    orderId: string,
    scope: { requestingUserRole?: string; requestingUserBranchId?: string },
  ) {
    const query = new URLSearchParams();
    if (scope.requestingUserRole) query.set('requestingUserRole', scope.requestingUserRole);
    if (scope.requestingUserBranchId) query.set('requestingUserBranchId', scope.requestingUserBranchId);
    return this.get(`${this.baseUrl}/api/orders/${orderId}/receipt?${query.toString()}`);
  }

  async getAudit(params: {
    branchId?: string;
    from?: string;
    to?: string;
    requestingUserRole?: string;
    requestingUserBranchId?: string;
  }) {
    const query = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v) query.set(k, String(v));
    }
    return this.get(`${this.baseUrl}/api/orders/audit?${query.toString()}`);
  }

  async getOrders(params: {
    branchId?: string;
    employeeId?: string;
    status?: string;
    since?: string;
    limit?: number;
    offset?: number;
  }) {
    const query = new URLSearchParams();
    if (params.branchId) query.set('branchId', params.branchId);
    if (params.employeeId) query.set('employeeId', params.employeeId);
    if (params.status) query.set('status', params.status);
    if (params.since) query.set('since', params.since);
    if (params.limit) query.set('limit', String(params.limit));
    if (params.offset) query.set('offset', String(params.offset));
    const qs = query.toString();
    return this.get(`${this.baseUrl}/api/orders${qs ? `?${qs}` : ''}`);
  }
}
