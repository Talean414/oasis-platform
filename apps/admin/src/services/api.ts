import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios';

import { useAdminAuthStore } from '../store/auth.store';

// ─────────────────────────────────────────────────────────────
// CONFIG
// ─────────────────────────────────────────────────────────────

/**
 * Local development talks to the LAN gateway. Any deployed hostname
 * (admin.shopoasis.ke, a Vercel preview, a custom domain) uses the public
 * HTTPS API, so a missing NEXT_PUBLIC_GATEWAY_URL cannot silently point the
 * production admin at a private LAN address.
 */
function defaultGatewayUrl() {
  if (typeof window === 'undefined') return 'http://10.111.99.125:3000/api';
  const host = window.location.hostname;
  const isLocal =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '10.111.99.125';
  return isLocal ? 'http://10.111.99.125:3000/api' : 'https://api.shopoasis.ke/api';
}

export const GATEWAY_URL =
  process.env.NEXT_PUBLIC_GATEWAY_URL || defaultGatewayUrl();

const BASE_URL = GATEWAY_URL;

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

// ─────────────────────────────────────────────────────────────
// REFRESH HELPERS
// ─────────────────────────────────────────────────────────────

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token)));
  failedQueue = [];
};

// ─────────────────────────────────────────────────────────────
// REQUEST INTERCEPTOR
// ─────────────────────────────────────────────────────────────

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token =
      useAdminAuthStore.getState().accessToken ??
      localStorage.getItem('admin_accessToken');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ─────────────────────────────────────────────────────────────
// RESPONSE INTERCEPTOR
// ─────────────────────────────────────────────────────────────

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<any>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (
      error.response?.status === 401 &&
      !originalRequest?._retry
    ) {
      if (
        originalRequest.url?.includes('/auth/login') ||
        originalRequest.url?.includes('/auth/refresh')
      ) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { refreshToken, setTokens, clear } = useAdminAuthStore.getState();
        if (!refreshToken) {
          clear();
          if (typeof window !== 'undefined') window.location.href = '/login';
          return Promise.reject(error);
        }

        const { data } = await axios.post(`${BASE_URL}/auth/refresh`, {
          refreshToken,
        });
        setTokens(data.accessToken, data.refreshToken, data.sessionId);
        processQueue(null, data.accessToken);
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        }
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        useAdminAuthStore.getState().clear();
        if (typeof window !== 'undefined') window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

// ─────────────────────────────────────────────────────────────
// ERROR HELPERS
// ─────────────────────────────────────────────────────────────

// A response with no `message` field, or no response at all (timeout/network
// failure), used to render as a generic "action failed" with zero detail —
// making it impossible to tell a real validation error apart from the
// request never reaching the server. This always returns something specific.
export function describeError(err: any, fallback = 'Request failed'): string {
  if (!err?.response) {
    return `${fallback} — no response from the server (network error or timeout). ${err?.message ?? ''}`.trim();
  }
  const message = err.response.data?.message;
  if (Array.isArray(message)) return message.join(', ');
  if (message) return message;
  return `${fallback} (HTTP ${err.response.status})`;
}

// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────

export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  wholesalePrice: string;
  retailPrice: string;
}


export interface ProductSizeGroup {
  id: string;
  productId: string;
  name: string;
  sizeRunMin: number;
  sizeRunMax: number;
  pairingRuleApplies: boolean;
  pairingLeniencyEnabled: boolean;
  leniencyScope: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
  variants: ProductVariant[];
}

export interface Product {
  id: string;
  name: string;
  description?: string | null;
  status: 'ACTIVE' | 'DISCONTINUED';
  category: string;
  sizeRunMin: number | null;
  sizeRunMax: number | null;
  pairingRuleApplies: boolean;
  pairingLeniencyEnabled: boolean;
  artNumber?: string | null;
  design?: string | null;
  colours?: string | null;
  images?: string | null;
  variants: ProductVariant[];
  sizeGroups: ProductSizeGroup[];
}

// ─────────────────────────────────────────────────────────────
// PACKAGING TYPES
// ─────────────────────────────────────────────────────────────

export interface PackagingUnit {
  id: string;
  productId: string;
  sizeGroupId: string | null;
  unitType: 'SACK' | 'BOX' | 'DOZEN' | 'CARTON' | 'PACK' | 'BUNDLE';
  name: string;
  containsUnitId: string | null;
  countOfChild: number;
  containsUnit: PackagingUnit | null;
  sizeGroup: { id: string; name: string } | null;
}

// Warehouse global inventory — grouped by product, per-variant counts.
export interface GlobalInventoryVariant {
  variantId: string;
  sku: string;
  size: string;
  pairCount: number;
  reservedPairs: number;
  availablePairs: number;
}

export interface GlobalInventoryItem {
  productId: string;
  productName: string;
  variants: GlobalInventoryVariant[];
}

// Branch shelf stock — per-variant loose pair counts.
export interface ShelfStockItem {
  id: string;
  variantId: string;
  pairCount: number;
  reservedPairs: number;
  lowStockThreshold: number;
  variant: {
    sku: string;
    size: string;
    wholesalePrice: string;
    retailPrice: string;
    sizeGroupId: string | null;
    sizeGroup: { id: string; name: string } | null;
    product: { id: string; name: string };
  };
}

// Shelf stock grouped by product then size group — for display.
export interface ShelfStockGroup {
  productId: string;
  productName: string;
  totalPairs: number;
  totalReserved: number;
  sizeGroups: {
    groupId: string | null;
    groupName: string;
    variants: ShelfStockItem[];
    totalPairs: number;
    totalReserved: number;
  }[];
}

// PriceData removed — pricing now uses ProductVariant.wholesalePrice/retailPrice
// (per size group) via PATCH /products/variants/:variantId/price

export interface LowStockAlert {
  type: 'branch' | 'global';
  branchId: string;
  locationId: string;
  variantId: string;
  productId: string;
  productName: string;
  variantSku: string;
  size: string;
  pairCount: number;
  reservedPairs: number;
  availablePairs: number;
  threshold: number;
  deficit: number;
}

export interface MirrorInfo {
  size: number;
  mirrorSize: number | null;
  isFree: boolean;
}

// ─────────────────────────────────────────────────────────────
// AUTH
// ─────────────────────────────────────────────────────────────

export async function adminLogin(params: {
  email: string;
  password: string;
  branchId: string;
  deviceFingerprint: string;
  platform: string;
}) {
  const response = await api.post('/auth/login', params);
  const { accessToken, refreshToken, sessionId } = response.data;
  useAdminAuthStore.getState().setTokens(accessToken, refreshToken, sessionId);
  return response.data;
}

export async function adminLogout() {
  const { sessionId, accessToken, clear } = useAdminAuthStore.getState();
  try {
    await api.post(
      '/auth/logout',
      { sessionId },
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
  } finally {
    clear();
  }
}

// ─────────────────────────────────────────────────────────────
// ORDERS
// ─────────────────────────────────────────────────────────────

export async function fetchOrders(params?: {
  branchId?: string;
  status?: string;
  since?: string;
  limit?: number;
  offset?: number;
}) {
  const { data } = await api.get('/orders', { params });
  return data as { orders: any[]; total: number };
}

// One order with items, payments and balance. Used to refresh a row after a
// realtime status event, because the event itself carries only a partial
// payload (orderId, status, total).
export async function fetchOrder(orderId: string) {
  const { data } = await api.get(`/orders/${orderId}`);
  return data as import('../types').Order;
}

// Discounts waiting for a manager or branch admin to decide.
export interface PendingDiscount {
  id: string;
  orderId: string;
  scope: 'LINE' | 'ORDER';
  orderItemId: string | null;
  kind: 'PERCENT' | 'AMOUNT';
  value: string;
  amount: string;
  reason: string;
  requestedBy: string;
  createdAt: string;
  order: { id: string; branchId: string; orderType: string; subtotal: string; total: string; employeeId: string };
}

export async function fetchPendingDiscounts() {
  const { data } = await api.get('/discounts/pending');
  return data as PendingDiscount[];
}

// Discounts an employee applied at once in a review-after branch, not yet reviewed.
export async function fetchUnreviewedDiscounts() {
  const { data } = await api.get('/discounts/unreviewed');
  return data as PendingDiscount[];
}

// Records that a manager has looked at an applied discount. It does not change the sale.
export async function reviewDiscount(discountId: string, reviewNote?: string) {
  const { data } = await api.patch(`/discounts/${discountId}/review`, { reviewNote });
  return data;
}

// The server takes the approver from the JWT and refuses a self-approval.
export async function decideDiscount(discountId: string, decision: 'APPROVED' | 'REJECTED', decisionNote?: string) {
  const { data } = await api.patch(`/discounts/${discountId}/decision`, { decision, decisionNote });
  return data;
}

// Receipt for a complete sale. The server refuses it for unfinished orders.
export async function fetchReceipt(orderId: string) {
  const { data } = await api.get(`/orders/${orderId}/receipt`);
  return data as import('../components/ReceiptPrint').ReceiptData;
}

// Audit for a time window: sales, voids, holds, exceptions and cash per employee.
export async function fetchAudit(params: { from: string; to: string; branchId?: string }) {
  const { data } = await api.get('/orders/audit', { params });
  return data as AuditReport;
}

export interface AuditRow {
  at: string;
  orderId: string;
  branchId: string;
  orderType: string;
  total: string;
  by: string;
  reason: string | null;
  automatic?: boolean;
  kind?: 'VOID' | 'MANUAL_APPROVAL';
  newStatus?: string;
  previousStatus?: string;
}

export interface AuditReport {
  range: { from: string; to: string };
  branchId: string | null;
  summary: {
    salesCount: number;
    salesTotal: string;
    cashTendered: string;
    cashApplied: string;
    changeGiven: string;
    voidCount: number;
    voidTotal: string;
    holdCount: number;
    exceptionCount: number;
    byCashier: { employeeId: string; paymentCount: number; amountApplied: string }[];
  };
  sales: AuditRow[];
  voids: AuditRow[];
  holds: AuditRow[];
  exceptions: AuditRow[];
  truncated: boolean;
}

export async function updateOrderStatus(
  orderId: string,
  payload: { status: string; reason?: string },
) {
  const { data } = await api.patch(`/orders/${orderId}/approve`, payload);
  return data;
}

// ─────────────────────────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────────────────────────

export async function fetchProducts(params?: {
  status?: string;
  limit?: number;
  offset?: number;
}) {
  const { data } = await api.get('/products', { params });
  return data as { products: Product[]; total: number };
}

export async function createProduct(payload: {
  sku: string;
  name: string;
  description?: string;
  wholesalePrice: number;
  retailPrice: number;
  sizeRunMin?: number;
  sizeRunMax?: number;
  artNumber?: string;
  design?: string;
  colours?: string;
  images?: string;
}) {
  const { data } = await api.post('/products', payload);
  return data as Product;
}

export async function updateProduct(
  id: string,
  payload: {
    name?: string;
    description?: string | null;
    sizeRunMin?: number;
    sizeRunMax?: number;
    pairingRuleApplies?: boolean;
    pairingLeniencyEnabled?: boolean;
    artNumber?: string | null;
    design?: string | null;
    colours?: string | null;
    images?: string | null;
  },
) {
  const { data } = await api.patch(`/products/${id}`, payload);
  return data as Product;
}

export async function uploadProductImage(productId: string, file: File, replaceImageId?: string) {
  const form = new FormData();
  form.append('file', file);
  const { data } = await api.post(`/products/${productId}/images`, form, {
    params: replaceImageId ? { replaceImageId } : undefined,
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 45_000,
  });
  return data as { id: string; thumb: string; medium: string; full: string; width?: number; height?: number };
}

export async function deleteProductImage(productId: string, imageId: string) {
  const { data } = await api.delete(`/products/${productId}/images/${imageId}`);
  return data as { deleted: boolean; imageId: string };
}

export async function updateVariantPrice(
  variantId: string,
  prices: { wholesalePrice?: number; retailPrice?: number },
) {
  const { data } = await api.patch(
    `/products/variants/${variantId}/price`,
    prices,
  );
  return data;
}

// Update price for all variants in a size group atomically.
// Calls updateVariantPrice for each variant in the group.
export async function updateSizeGroupPrice(
  group: ProductSizeGroup,
  prices: { wholesalePrice: number; retailPrice: number },
): Promise<void> {
  await Promise.all(
    group.variants.map((v) => updateVariantPrice(v.id, prices)),
  );
}

export async function discontinueProduct(id: string) {
  const { data } = await api.patch(`/products/${id}/discontinue`);
  return data;
}

export async function reactivateProduct(id: string) {
  const { data } = await api.patch(`/products/${id}/reactivate`);
  return data;
}

// Advisory AI retail-price suggestion (Step 1): based on the wholesale
// price and the configurable margin curve in config/pricing.json.
export interface PriceRecommendation {
  wholesalePrice: number;
  suggestedRetail: number;
  multiplier: number;
  bandCeiling: number | null;
  roundToKes: number;
}

export async function fetchPriceRecommendation(wholesalePrice: number): Promise<PriceRecommendation> {
  const { data } = await api.get('/pricing/recommend', { params: { wholesalePrice } });
  return data as PriceRecommendation;
}

export async function fetchPairingMap(productId: string) {
  const { data } = await api.get(`/pairing/map/${productId}`);
  return data as MirrorInfo[];
}

// ─────────────────────────────────────────────────────────────
// GLOBAL INVENTORY (warehouse)
// ─────────────────────────────────────────────────────────────

export async function fetchGlobalInventory(params?: {
  limit?: number;
  offset?: number;
}) {
  const { data } = await api.get('/global-inventory', { params });
  return data as { items: GlobalInventoryItem[]; total: number };
}

// Add warehouse stock for a specific variant (size).
// variantId replaces the old productId — stock is per size now.
export async function addGlobalStock(
  variantId: string,
  payload: { quantity: number; reason?: string },
) {
  const { data } = await api.post(
    `/global-inventory/${variantId}/add-stock`,
    payload,
  );
  return data;
}

// ─────────────────────────────────────────────────────────────
// TRANSFERS
// ─────────────────────────────────────────────────────────────

// Transfer pairs from warehouse (or a branch) to a destination branch shelf.
// variantId replaces productId — transfers are per size.
// ─────────────────────────────────────────────────────────────
// BACK STORE
// ─────────────────────────────────────────────────────────────

export interface BackStoreUnit {
  stockId: string;
  unitId: string;
  unitName: string;
  unitType: string;
  unitCount: number;
  pairsPerUnit: number;
  containsUnit: { name: string } | null;
}

export interface BackStoreGroup {
  groupId: string;
  groupName: string;
  sizeRunMin: number;
  sizeRunMax: number;
  units: BackStoreUnit[];
}

export interface BackStoreProduct {
  productId: string;
  productName: string;
  sizeGroups: BackStoreGroup[];
}

export async function fetchBackStoreStock(branchId: string) {
  const { data } = await api.get(`/inventory/back-store/${branchId}`);
  return data as BackStoreProduct[];
}

export async function crackOpenUnits(branchId: string, payload: {
  stockId: string;
  unitsToCrack: number;
  // Optional exact per-size distribution — replaces the default even split.
  // Must sum to unitsToCrack × pairsPerUnit (validated server-side too).
  sizeBreakdown?: { variantId: string; pairs: number }[];
}) {
  const { data } = await api.post(`/inventory/back-store/${branchId}/crack-open`, payload);
  return data;
}

export async function transferToBranch(payload: {
  variantId: string;
  destinationBranchId: string;
  sourceBranchId?: string;
  quantity: number;
  reason?: string;
}) {
  const { data } = await api.post('/transfers', payload);
  return data;
}

export async function transferPackagedUnits(payload: {
  productId: string;
  sizeGroupId: string;
  packagingUnitId: string;
  unitCount: number;
  destinationBranchId: string;
  reason?: string;
}) {
  const { data } = await api.post('/transfers/packaged', payload);
  return data;
}

// ─────────────────────────────────────────────────────────────
// BRANCH / SHELF INVENTORY
// ─────────────────────────────────────────────────────────────

// Returns loose shelf stock (pairs) for a branch, per variant.
export async function fetchShelfStock(branchId: string) {
  const { data } = await api.get(`/inventory/${branchId}`);
  return data as ShelfStockItem[];
}

// ─────────────────────────────────────────────────────────────
// PRICING
// ─────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────
// PRICING — now via ProductVariant.wholesalePrice/retailPrice (per size group)
// Use updateVariantPrice to set prices for all variants in a size group.
// ─────────────────────────────────────────────────────────────

// Update price for a single variant. Call for each variant in a size group.
// Already defined above in PRODUCTS section as updateVariantPrice.


// ─────────────────────────────────────────────────────────────
// SIZE GROUPS
// ─────────────────────────────────────────────────────────────

export async function createSizeGroup(
  productId: string,
  payload: {
    name: string;
    sizeRunMin: number;
    sizeRunMax: number;
    wholesalePrice: number;
    retailPrice: number;
    pairingRuleApplies?: boolean;
    pairingLeniencyEnabled?: boolean;
    leniencyScope?: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
  },
) {
  const { data } = await api.post(`/products/${productId}/size-groups`, payload);
  return data as ProductSizeGroup;
}

export async function listSizeGroups(productId: string) {
  const { data } = await api.get(`/products/${productId}/size-groups`);
  return data as ProductSizeGroup[];
}

export async function updateSizeGroup(
  groupId: string,
  payload: {
    pairingRuleApplies?: boolean;
    pairingLeniencyEnabled?: boolean;
    leniencyScope?: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
  },
) {
  const { data } = await api.patch(`/products/size-groups/${groupId}`, payload);
  return data as ProductSizeGroup;
}

// ─────────────────────────────────────────────────────────────
// WAREHOUSE RECEIVING
// ─────────────────────────────────────────────────────────────

export interface WarehousePackagedStockUnit {
  unitId: string;
  unitName: string;
  unitType: string;
  unitCount: number;
  updatedAt: string;
}

export interface WarehousePackagedStockGroup {
  groupId: string;
  groupName: string;
  units: WarehousePackagedStockUnit[];
}

export interface WarehousePackagedStockProduct {
  productId: string;
  productName: string;
  sizeGroups: WarehousePackagedStockGroup[];
}

export async function fetchWarehousePackagedStock() {
  const { data } = await api.get('/global-inventory/packaged');
  return data as WarehousePackagedStockProduct[];
}

export async function receiveWarehouseStock(payload: {
  productId: string;
  sizeGroupId: string;
  packagingUnitId: string;
  unitCount: number;
  supplierRef?: string;
  notes?: string;
  // Omit for the global warehouse (default). Set to a branch id to record a
  // direct-to-branch delivery — lands in that branch's back store.
  destinationBranchId?: string;
}) {
  const { data } = await api.post('/global-inventory/receive', payload);
  return data;
}

// ─────────────────────────────────────────────────────────────
// PACKAGING UNITS
// ─────────────────────────────────────────────────────────────

export async function fetchPackagingUnits(
  productId: string,
  sizeGroupId?: string,
) {
  const params = sizeGroupId ? { sizeGroupId } : {};
  const { data } = await api.get(`/packaging/${productId}`, { params });
  return data as PackagingUnit[];
}

export async function createPackagingUnit(payload: {
  productId: string;
  sizeGroupId?: string;
  unitType: 'SACK' | 'BOX' | 'DOZEN' | 'CARTON' | 'PACK' | 'BUNDLE';
  name: string;
  containsUnitId?: string;
  countOfChild: number;
}) {
  const { data } = await api.post('/packaging', payload);
  return data as PackagingUnit;
}

export async function deletePackagingUnit(unitId: string) {
  const { data } = await api.delete(`/packaging/unit/${unitId}`);
  return data;
}

// ─────────────────────────────────────────────────────────────
// LOW STOCK ALERTS
// ─────────────────────────────────────────────────────────────

export async function fetchLowStockAlerts(branchId: string): Promise<{
  branch: LowStockAlert[];
  global: LowStockAlert[];
}> {
  const [branchRes, globalRes] = await Promise.allSettled([
    api.get(`/inventory/alerts/${branchId}`),
    api.get('/inventory/alerts/global'),
  ]);

  return {
    branch: branchRes.status === 'fulfilled' ? branchRes.value.data : [],
    global: globalRes.status === 'fulfilled' ? globalRes.value.data : [],
  };
}

// Thresholds are now per-variant, not per-product.
export async function updateShelfThreshold(
  branchId: string,
  variantId: string,
  threshold: number,
) {
  const { data } = await api.patch(
    `/inventory/threshold/${branchId}/${variantId}`,
    { threshold },
  );
  return data;
}

export async function updateWarehouseThreshold(
  variantId: string,
  threshold: number,
) {
  const { data } = await api.patch(
    `/inventory/threshold/global/${variantId}`,
    { threshold },
  );
  return data;
}

// ─────────────────────────────────────────────────────────────
// SYSTEM HEALTH (admin-only fan-out over all backend services)
// ─────────────────────────────────────────────────────────────

export interface ServiceHealth {
  name: string;
  status: 'up' | 'down';
  latencyMs: number | null;
  uptime: number | null;
  error?: string;
}

export async function fetchSystemHealth() {
  const { data } = await api.get('/health/services');
  return data as { checkedAt: string; services: ServiceHealth[] };
}

export interface ContainerState {
  name: string;
  containerName: string;
  state: string; // running | exited | restarting | missing | …
  status: string | null; // e.g. "Up 3 days (healthy)"
}

// SUPER_ADMIN only. dockerAvailable=false means the deployment has service
// control disabled (no docker socket mounted) — the UI hides the buttons.
export async function fetchContainerStates() {
  const { data } = await api.get('/system/containers');
  return data as { dockerAvailable: boolean; containers: ContainerState[] };
}

export async function controlService(name: string, action: 'restart' | 'stop' | 'start') {
  const { data } = await api.post(`/system/services/${name}/${action}`, {});
  return data as { ok: boolean };
}

// ─────────────────────────────────────────────────────────────
// EMPLOYEES
// ─────────────────────────────────────────────────────────────

export interface BranchAssignment {
  id: string;
  employeeId: string;
  branchId: string;
  role: 'EMPLOYEE' | 'MANAGER' | 'SUPER_ADMIN' | 'BRANCH_ADMIN';
  active: boolean;
  createdAt: string;
}

export type EmployeeStatus = 'ACTIVE' | 'SUSPENDED' | 'TERMINATED' | 'ON_LEAVE';

export interface Employee {
  id: string;
  authUserId: string;
  firstName: string;
  lastName: string;
  nationalId?: string | null;
  phoneNumber?: string | null;
  status?: EmployeeStatus;
  createdAt: string;
  assignments: BranchAssignment[];
}

export async function suspendEmployee(id: string, reason?: string) {
  const { data } = await api.post(`/employees/${id}/suspend`, { reason });
  return data as { id: string; status: string };
}

export async function reactivateEmployee(id: string, reason?: string) {
  const { data } = await api.post(`/employees/${id}/reactivate`, { reason });
  return data as { id: string; status: string };
}

export async function terminateEmployee(id: string, reason?: string) {
  const { data } = await api.post(`/employees/${id}/terminate`, { reason });
  return data as { id: string; status: string };
}

// Temporary password is returned exactly once — the admin hands it to the
// employee offline and it is never shown again.
export async function resetEmployeePassword(id: string, newPassword?: string) {
  const { data } = await api.post(`/employees/${id}/reset-password`, { newPassword });
  return data as { id: string; reset: boolean; temporaryPassword?: string };
}

export async function updateEmployeeRole(id: string, role: string, reason?: string) {
  const { data } = await api.patch(`/employees/${id}/role`, { role, reason });
  return data as { id: string; role: string };
}

export async function fetchEmployees(params?: { branchId?: string }) {
  const { data } = await api.get('/employees', { params });
  return data as Employee[];
}

export async function onboardEmployee(payload: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  nationalId?: string;
  phoneNumber?: string;
  branchId?: string;
  role: 'EMPLOYEE' | 'MANAGER' | 'BRANCH_ADMIN';
}) {
  const { data } = await api.post('/employees/onboard', payload);
  return data;
}

export async function transferEmployeeBranch(payload: {
  employeeId: string;
  newBranchId: string;
  role: 'EMPLOYEE' | 'MANAGER' | 'BRANCH_ADMIN' | 'SUPER_ADMIN';
  transferReason?: string;
}) {
  const { data } = await api.post('/assignments/transfer', payload);
  return data;
}
