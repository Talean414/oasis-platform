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

// Called once after login — resolves employeeId and name into the store.
export async function bootstrapEmployeeProfile() {
  const { accessToken, employeeId } = useAuthStore.getState();

  console.log('ACCESS TOKEN:', accessToken);
  console.log('EMPLOYEE ID:', employeeId);
  console.log('IS AUTHENTICATED:', !!accessToken && !!employeeId);

  const profile = await fetchMyProfile();
  console.log('PROFILE RESPONSE:', profile);

  const fullName = `${profile.firstName} ${profile.lastName}`;
  useAuthStore.getState().setEmployeeProfile(profile.id, fullName);

  return profile;
}

// ─────────────────────────────────────────────
// PRODUCT SEARCH
// ─────────────────────────────────────────────

export interface ProductResult {
  id: string;
  sku: string;
  name: string;
}

export async function searchProducts(query: string) {
  const { data } = await api.get('/products/search', { params: { query } });
  return data as ProductResult[];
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

export async function getProductPrices(
  branchId: string,
  productId: string,
): Promise<ProductPrices> {
  // Fetch effective wholesale price and all prices (for retail) in parallel.
  // /effective gives us the correct wholesale with primary-branch fallback.
  // /:branchId/:productId gives us { prices: PriceResult[], inherited } for retail.
  const [effectiveRes, allRes] = await Promise.all([
    api.get(`/pricing/${branchId}/${productId}/effective`),
    api.get(`/pricing/${branchId}/${productId}`),
  ]);

  // effectiveRes.data = { own, inherited, effectiveAmount, isInherited, primaryBranchId }
  const wholesalePrice: number = effectiveRes.data.effectiveAmount ?? 0;

  // allRes.data = { prices: PriceResult[], inherited }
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
    console.log('🤖 Fetching recommendation for:', branchId, productId);
    const { data } = await api.get(`/recommendations/${branchId}/${productId}`);
    console.log('🤖 Recommendation response:', data);

    if (data && data.recommendedAmount != null) {
      return {
        amount: Number(data.recommendedAmount),
        confidenceScore: data.confidenceScore,
        reason: data.reason,
      };
    }

    console.log('🤖 No recommendedAmount in response');
    return null;
  } catch (e: any) {
    console.log('🤖 Recommendation failed:', e?.response?.status, e?.response?.data);
    return null;
  }
}
