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
  // Authentication state logging
  const {
    accessToken,
    employeeId,
  } = useAuthStore.getState();

  const isAuthenticated =
    !!accessToken &&
    !!employeeId;

  console.log(
    'ACCESS TOKEN:',
    accessToken,
  );

  console.log(
    'EMPLOYEE ID:',
    employeeId,
  );

  console.log(
    'IS AUTHENTICATED:',
    isAuthenticated,
  );

  const profile =
    await fetchMyProfile();

  console.log(
    'PROFILE RESPONSE:',
    profile,
  );

  // ✅ Combine firstName + lastName
  const fullName = `${profile.firstName} ${profile.lastName}`;

  useAuthStore
    .getState()
    .setEmployeeProfile(
      profile.id,
      fullName,
    );

  return profile;
}

// ─────────────────────────────────────────────
// PRODUCT SEARCH
// ─────────────────────────────────────────────

export async function searchProducts(
  query: string,
) {
  const { data } = await api.get(
    '/products/search',
    {
      params: { query },
    },
  );

  return data as ProductResult[];
}

export interface ProductResult {
  id: string;
  sku: string;
  name: string;
}

// ─────────────────────────────────────────────
// PRODUCT PRICES
// ─────────────────────────────────────────────

export async function getProductPrices(
  branchId: string,
  productId: string,
) {
  const { data } = await api.get(
    `/pricing/${branchId}/${productId}`,
  );

  return data as PriceResult[];
}

export interface PriceResult {
  id: string;

  pricingType:
    | 'WHOLESALE'
    | 'RETAIL';

  amount: number;

  active: boolean;
}

// ─────────────────────────────────────────────
// AI RECOMMENDED PRICE
// ─────────────────────────────────────────────

export async function getRecommendedPrice(
  branchId: string,
  productId: string,
) {
  try {
    console.log(
      '🤖 Fetching recommendation for:',
      branchId,
      productId,
    );

    const { data } =
      await api.get(
        `/recommendations/${branchId}/${productId}`,
      );

    console.log(
      '🤖 Recommendation response:',
      data,
    );

    // Backend returns recommendedAmount
    if (
      data &&
      data.recommendedAmount !=
        null
    ) {
      return {
        amount: Number(
          data.recommendedAmount,
        ),

        confidenceScore:
          data.confidenceScore,

        reason: data.reason,
      };
    }

    console.log(
      '🤖 No recommendedAmount in response',
    );

    return null;
  } catch (e: any) {
    console.log(
      '🤖 Recommendation failed:',
      e?.response?.status,
      e?.response?.data,
    );

    return null;
  }
}
