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
  const { accessToken, employeeId } = useAuthStore.getState();
  console.log('ACCESS TOKEN:', accessToken);
  console.log('EMPLOYEE ID:', employeeId);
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
  price: string; // decimal as string from the API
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
// PRODUCT PRICES
// ─────────────────────────────────────────────

export interface PriceResult {
  id: string;
  pricingType: 'WHOLESALE' | 'RETAIL';
  amount: number;
  active: boolean;
}

export interface ProductPrices {
  wholesalePrice: number;
  retailPrice: number | null;
}

// Pricing service is still keyed to productId — this stays unchanged
// until pricing-service migrates to variant-level pricing.
export async function getProductPrices(
  branchId: string,
  productId: string,
): Promise<ProductPrices> {
  const [effectiveRes, allRes] = await Promise.all([
    api.get(`/pricing/${branchId}/${productId}/effective`),
    api.get(`/pricing/${branchId}/${productId}`),
  ]);

  const wholesalePrice: number = effectiveRes.data.effectiveAmount ?? 0;
  const prices: PriceResult[] = allRes.data?.prices ?? allRes.data ?? [];
  const retail = prices.find((p) => p.pricingType === 'RETAIL');
  const retailPrice: number | null = retail?.amount ?? null;

  return { wholesalePrice, retailPrice };
}

// ─────────────────────────────────────────────
// AI RECOMMENDED PRICE
// ─────────────────────────────────────────────

export async function getRecommendedPrice(branchId: string, productId: string) {
  try {
    const { data } = await api.get(`/recommendations/${branchId}/${productId}`);
    if (data && data.recommendedAmount != null) {
      return {
        amount: Number(data.recommendedAmount),
        confidenceScore: data.confidenceScore,
        reason: data.reason,
      };
    }
    return null;
  } catch {
    return null;
  }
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
// SHELF LOCATION
// ─────────────────────────────────────────────

// Resolves the SHELF StockLocation UUID for a branch.
// Cached after first call — this doesn't change at runtime.
const locationCache = new Map<string, string>();

export async function getShelfLocationId(branchId: string): Promise<string | null> {
  if (locationCache.has(branchId)) return locationCache.get(branchId)!;
  try {
    const { data } = await api.get(`/inventory/${branchId}`);
    // The shelf stock response doesn't directly give us the locationId,
    // so we read it from the first item returned.
    const items: Array<{ locationId: string }> = Array.isArray(data) ? data : [];
    if (items.length > 0) {
      locationCache.set(branchId, items[0].locationId);
      return items[0].locationId;
    }
    return null;
  } catch {
    return null;
  }
}
