import { useAuthStore } from '../store/auth.store';
import { api } from './api';

export interface EmployeeProfile {
  id: string;
  firstName: string;
  lastName: string;
  authUserId: string;
  branchId?: string;
}

export async function fetchMyProfile(): Promise<EmployeeProfile> {
  const { data } = await api.get('/employees/me');
  return data;
}

export async function bootstrapEmployeeProfile() {
  const profile = await fetchMyProfile();
  const fullName = `${profile.firstName} ${profile.lastName}`;
  useAuthStore.getState().setEmployeeProfile(profile.id, fullName);
  return profile;
}

// ─────────────────────────────────────────────
// PRODUCT SEARCH
// ─────────────────────────────────────────────

export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  wholesalePrice: string; // decimal as string from the API
  retailPrice: string; // decimal as string from the API
}

export interface ProductSizeGroupInfo {
  id: string;
  name: string;
  sizeRunMin: number;
  sizeRunMax: number;
  pairingRuleApplies: boolean;
  pairingLeniencyEnabled: boolean;
  leniencyScope: string;
  variants: ProductVariant[];
}

export interface ProductResult {
  id: string;
  name: string;
  status: string;
  category: string;
  sizeRunMin: number | null;
  sizeRunMax: number | null;
  pairingRuleApplies: boolean;
  pairingLeniencyEnabled: boolean;
  variants: ProductVariant[];
  sizeGroups: ProductSizeGroupInfo[];
}

// Returns at most 20 products matching the query.
// Each product includes its full variant list (sizes + SKUs).
export async function searchProducts(query: string): Promise<ProductResult[]> {
  const { data } = await api.get('/products/search', { params: { query } });
  // API returns { products: [...] } from listProducts shape or a plain array
  // from searchProducts — handle both.
  if (Array.isArray(data)) return data as ProductResult[];
  return (data.products ?? data) as ProductResult[];
}

// ─────────────────────────────────────────────
// PAIRING VALIDATION
// ─────────────────────────────────────────────

export interface PairingValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface BasketItem {
  variantId: string;
  quantity: number;
}

// Validates a wholesale basket against the pairing rule before submission.
// locationId is the SHELF location UUID for the employee's branch.
// Returns { valid, errors, warnings }.
export async function validateWholesaleBasket(
  productId: string,
  locationId: string,
  basket: BasketItem[],
): Promise<PairingValidationResult> {
  try {
    const { data } = await api.post(`/pairing/validate/${productId}`, {
      locationId,
      basket,
    });
    return data as PairingValidationResult;
  } catch {
    // If validation endpoint is unavailable, allow the sale through
    // with a warning — don't block the employee.
    return {
      valid: true,
      errors: [],
      warnings: ['Pairing validation unavailable — sale allowed through.'],
    };
  }
}

// ─────────────────────────────────────────────
// ORDER HISTORY (this employee's own orders only — server enforces the
// employeeId scoping from the JWT, see api-gateway's GatewayController)
// ─────────────────────────────────────────────

export interface OrderHistoryItem {
  id: string;
  orderType: 'WHOLESALE' | 'RETAIL';
  status: 'PENDING' | 'APPROVED' | 'COMPLETED' | 'REJECTED' | 'CANCELLED' | 'ON_HOLD';
  total: string; // decimal as string from the API
  notes: string | null;
  createdAt: string;
  items: {
    id: string;
    variantId?: string | null;
    productName: string;
    size: string | null;
    quantity: number;
    selectedPrice: string;
    total: string;
    exchangedQuantity?: number | null;
  }[];
}

export async function fetchMyOrders(params: {
  status?: OrderHistoryItem['status'];
  since?: string;
  limit?: number;
  offset?: number;
} = {}): Promise<{ orders: OrderHistoryItem[]; total: number }> {
  const { data } = await api.get('/orders', { params });
  return data;
}

export interface ShiftSummary {
  count: number;
  totalKes: number;
  wholesaleTotal: number;
  retailTotal: number;
}

// Excludes pending, rejected and cancelled orders — a running total should
// reflect sales that actually stand, not ones still awaiting payment or
// approval.
export function summarizeOrders(orders: OrderHistoryItem[]): ShiftSummary {
  const counted = orders.filter(
    (o) => o.status === 'APPROVED' || o.status === 'COMPLETED',
  );
  return {
    count: counted.length,
    totalKes: counted.reduce((sum, o) => sum + Number(o.total), 0),
    wholesaleTotal: counted
      .filter((o) => o.orderType === 'WHOLESALE')
      .reduce((sum, o) => sum + Number(o.total), 0),
    retailTotal: counted
      .filter((o) => o.orderType === 'RETAIL')
      .reduce((sum, o) => sum + Number(o.total), 0),
  };
}

// ─────────────────────────────────────────────
// SHELF STOCK (also resolves the SHELF StockLocation UUID for a branch —
// one endpoint serves both the pairing-validation location lookup and the
// per-size stock availability dots in SizeQuantityGrid)
// ─────────────────────────────────────────────

export interface ShelfStockRow {
  variantId: string;
  pairCount: number;
  reservedPairs: number;
  lowStockThreshold: number;
  locationId: string;
}

export type StockLevel = 'red' | 'amber' | 'green';

// locationId doesn't change at runtime, so it's safe to cache once resolved —
// but the stock counts themselves are refetched fresh on every call (no
// caching) since they change during a shift as other sales happen.
const locationCache = new Map<string, string>();

export async function getShelfStock(branchId: string): Promise<ShelfStockRow[]> {
  try {
    const { data } = await api.get(`/inventory/${branchId}`);
    const rows: ShelfStockRow[] = Array.isArray(data)
      ? data.map((row: any) => ({
          variantId: row.variantId,
          pairCount: row.pairCount,
          reservedPairs: row.reservedPairs,
          lowStockThreshold: row.lowStockThreshold,
          locationId: row.locationId,
        }))
      : [];
    if (rows.length > 0) locationCache.set(branchId, rows[0].locationId);
    return rows;
  } catch {
    return [];
  }
}

export async function getShelfLocationId(branchId: string): Promise<string | null> {
  if (locationCache.has(branchId)) return locationCache.get(branchId)!;
  const rows = await getShelfStock(branchId);
  return rows.length > 0 ? rows[0].locationId : null;
}

// Mirrors the same available <= lowStockThreshold comparison used
// server-side in inventory-service for low-stock alerts, so the employee-app
// dot and admin low-stock alerts always agree.
export function stockLevelFor(variantId: string, rows: ShelfStockRow[]): StockLevel {
  const row = rows.find((r) => r.variantId === variantId);
  if (!row) return 'red';
  const available = row.pairCount - row.reservedPairs;
  if (available <= 0) return 'red';
  if (available <= row.lowStockThreshold) return 'amber';
  return 'green';
}

// ─────────────────────────────────────────────
// EXCHANGES (Step 8, owner decision D11 2026-11-20: exchange only —
// never a refund, not even for defects)
// ─────────────────────────────────────────────

export interface ExchangeReturnLine {
  orderItemId: string;
  quantity: number;
}

export interface ExchangeReplacementItem {
  variantId: string;
  quantity: number;
}

export interface CreateExchangePayload {
  lines: ExchangeReturnLine[];
  items: ExchangeReplacementItem[];
  reason?: string;
}

export interface ExchangeResult {
  exchange: {
    originalOrderId: string;
    replacementOrderId: string;
    credit: string;
    valueExchanged: string;
    lines: { orderItemId: string; productName: string; size: string | null; quantity: number }[];
  };
  replacement: unknown;
}

// Sends the exchange to the gateway. Server-side rules are enforced again
// there: branch scope, paid-sale-only, remaining quantities, and the
// replacement-value ≤ exchange-credit parity check.
export async function createExchange(
  orderId: string,
  payload: CreateExchangePayload,
): Promise<ExchangeResult> {
  const { data } = await api.post(`/orders/${orderId}/exchange`, payload);
  return data as ExchangeResult;
}

// The full order (same payload the gateway returns for GET /orders/:id), used
// by the exchange screen. Items include exchangedQuantity so the screen can
// cap returns at what remains exchangeable.
export async function fetchOrderById(orderId: string): Promise<OrderHistoryItem> {
  const { data } = await api.get(`/orders/${orderId}`);
  return data as OrderHistoryItem;
}
