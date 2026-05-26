import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios';

import { useAdminAuthStore } from '../store/auth.store';

// ─────────────────────────────────────────────────────────────
// CONFIG
// ─────────────────────────────────────────────────────────────

const BASE_URL =
  process.env.NEXT_PUBLIC_GATEWAY_URL ??
  'http://10.111.99.125:3000/api';

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─────────────────────────────────────────────────────────────
// REFRESH HELPERS
// ─────────────────────────────────────────────────────────────

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (
  error: any,
  token: string | null = null,
) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

// ─────────────────────────────────────────────────────────────
// REQUEST INTERCEPTOR
// ─────────────────────────────────────────────────────────────

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    console.group('🚀 [PROCESS]: OUTGOING REQUEST');

    const token =
      useAdminAuthStore.getState().accessToken ??
      localStorage.getItem('admin_accessToken');

    const fullUrl = `${config.baseURL || ''}${config.url || ''}`;

    console.log('📡 Method:', config.method?.toUpperCase());
    console.log('🌍 URL:', fullUrl);

    if (config.data) {
      try {
        console.log(
          '📦 Payload:',
          typeof config.data === 'string'
            ? JSON.parse(config.data)
            : config.data,
        );
      } catch (e) {
        console.log('📦 Payload (Raw):', config.data);
      }
    }

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Auth: Token attached to headers');
    } else {
      console.log('🔑 Auth: No token found in store');
    }

    console.groupEnd();

    return config;
  },
  (error) => {
    console.error(
      '❌ [INTERCEPTOR ERROR]: Request failed to initialize',
      error,
    );

    return Promise.reject(error);
  },
);

// ─────────────────────────────────────────────────────────────
// RESPONSE INTERCEPTOR
// ─────────────────────────────────────────────────────────────

api.interceptors.response.use(
  (response) => {
    console.warn(
      `✅ [SUCCESS]: ${response.status} from ${response.config.url}`,
    );

    return response;
  },
  async (error: AxiosError<any>) => {
    console.group('🛑 [API FAILURE REPORT]');

    if (error.response) {
      console.error(
        '📍 FAILURE: Server responded with an error status',
      );
      console.error('📊 Status:', error.response.status);
      console.error('📦 Data:', error.response.data);
    } else if (error.request) {
      console.error(
        '📍 FAILURE: No response from server (Network/CORS/Offline)',
      );
      console.error('📡 Request Info:', error.request);
    } else {
      console.error('📍 FAILURE: Axios initialization error');
      console.error('💬 Message:', error.message);
    }

    console.error(
      '🛣️ URL:',
      `${error.config?.baseURL || ''}${error.config?.url || ''}`,
    );

    console.groupEnd();

    const originalRequest =
      error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

    // 401 Unauthorized Logic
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
        const {
          refreshToken,
          setTokens,
          clear,
        } = useAdminAuthStore.getState();

        if (!refreshToken) {
          clear();

          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }

          return Promise.reject(error);
        }

        const { data } = await axios.post(
          `${BASE_URL}/auth/refresh`,
          {
            refreshToken,
          },
        );

        setTokens(
          data.accessToken,
          data.refreshToken,
          data.sessionId,
        );

        processQueue(null, data.accessToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        }

        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);

        useAdminAuthStore.getState().clear();

        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

// ─────────────────────────────────────────────────────────────
// AUTH ACTIONS
// ─────────────────────────────────────────────────────────────

export async function adminLogin(params: {
  email: string;
  password: string;
  branchId: string;
  deviceFingerprint: string;
  platform: string;
}) {
  console.warn('🧱 [STEP 1]: Starting Admin Login...');

  try {
    const response = await api.post('/auth/login', params);

    console.warn(
      '🧱 [STEP 2]: Response received. Extracting tokens...',
    );

    const {
      accessToken,
      refreshToken,
      sessionId,
    } = response.data;

    console.warn(
      '🧱 [STEP 3]: Updating local storage/store...',
    );

    useAdminAuthStore.getState().setTokens(
      accessToken,
      refreshToken,
      sessionId,
    );

    console.warn('🏁 [FINISH]: Login Successful.');

    return response.data;
  } catch (error: any) {
    console.group('🔥 [LOGIN CRITICAL ERROR]');

    if (error.response?.status === 401) {
      console.error(
        '❌ REASON: Invalid credentials provided.',
      );
    } else if (error.code === 'ECONNABORTED') {
      console.error(
        '❌ REASON: Request timeout. Server is slow or unreachable.',
      );
    } else {
      console.error('❌ REASON:', error.message);
    }

    console.groupEnd();

    throw error;
  }
}

export async function adminLogout() {
  const {
    sessionId,
    accessToken,
    clear,
  } = useAdminAuthStore.getState();

  try {
    await api.post(
      '/auth/logout',
      { sessionId },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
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
  limit?: number;
  offset?: number;
}) {
  const { data } = await api.get('/orders', {
    params,
  });

  return data as {
    orders: any[];
    total: number;
  };
}

export async function updateOrderStatus(
  orderId: string,
  payload: {
    status: string;
    reason?: string;
  },
) {
  const { data } = await api.patch(
    `/orders/${orderId}/approve`,
    payload,
  );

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
  const { data } = await api.get('/products', {
    params,
  });

  return data as {
    products: any[];
    total: number;
  };
}

export async function createProduct(payload: {
  sku: string;
  name: string;
  description?: string;
}) {
  const { data } = await api.post(
    '/products',
    payload,
  );

  return data;
}

export async function updateProduct(
  id: string,
  payload: {
    name?: string;
    description?: string;
  },
) {
  const { data } = await api.patch(
    `/products/${id}`,
    payload,
  );

  return data;
}

export async function discontinueProduct(id: string) {
  const { data } = await api.patch(
    `/products/${id}/discontinue`,
  );

  return data;
}

export async function reactivateProduct(id: string) {
  const { data } = await api.patch(
    `/products/${id}/reactivate`,
  );

  return data;
}

// ─────────────────────────────────────────────────────────────
// GLOBAL INVENTORY
// ─────────────────────────────────────────────────────────────

export async function fetchGlobalInventory(params?: {
  limit?: number;
  offset?: number;
}) {
  const { data } = await api.get(
    '/global-inventory',
    { params },
  );

  return data as {
    items: any[];
    total: number;
  };
}

export async function addGlobalStock(
  productId: string,
  payload: {
    quantity: number;
    reason?: string;
  },
) {
  const { data } = await api.post(
    `/global-inventory/${productId}/add-stock`,
    payload,
  );

  return data;
}

// ─────────────────────────────────────────────────────────────
// TRANSFERS
// ─────────────────────────────────────────────────────────────

export async function transferToBranch(payload: {
  productId: string;
  destinationBranchId?: string;
  quantity: number;
  reason?: string;
}) {
  const { data } = await api.post(
    '/transfers',
    payload,
  );

  return data;
}

// ─────────────────────────────────────────────────────────────
// BRANCH INVENTORY
// ─────────────────────────────────────────────────────────────

export async function fetchBranchInventory() {
  const { data } = await api.get(
    '/branch-inventory',
  );

  return data as any[];
}

// ─────────────────────────────────────────────────────────────
// PRICING
// ─────────────────────────────────────────────────────────────

export async function fetchPrimaryBranch(): Promise<{
  primaryBranchId: string;
}> {
  const { data } = await api.get(
    '/pricing/config/primary-branch',
  );

  return data;
}

export async function fetchEffectivePrice(
  branchId: string,
  productId: string,
) {
  const { data } = await api.get(
    `/pricing/${branchId}/${productId}/effective`,
  );

  return data as {
    own: any;
    inherited: any;
    effectiveAmount: string | null;
    isInherited: boolean;
    primaryBranchId: string;
  };
}

export async function createPrice(payload: {
  productId: string;
  pricingType: 'WHOLESALE' | 'RETAIL';
  amount: number;
  branchId?: string;
  reason?: string;
}) {
  const { data } = await api.post(
    '/pricing',
    payload,
  );

  return data;
}

export async function updatePrice(
  priceId: string,
  payload: {
    amount: number;
    reason?: string;
  },
) {
  const { data } = await api.patch(
    `/pricing/${priceId}`,
    payload,
  );

  return data;
}

// ─────────────────────────────────────────────────────────────
// LOW STOCK ALERTS
// ─────────────────────────────────────────────────────────────

export interface LowStockAlert {
  type: 'branch' | 'global';
  branchId?: string;
  productId: string;
  productName: string;
  productSku: string;
  availableQuantity: number;
  reservedQuantity: number;
  freeQuantity: number;
  threshold: number;
  deficit: number;
}

export async function fetchLowStockAlerts(
  branchId: string,
): Promise<{
  branch: LowStockAlert[];
  global: LowStockAlert[];
}> {
  const [branchRes, globalRes] =
    await Promise.allSettled([
      api.get(`/inventory/alerts/${branchId}`),
      api.get('/inventory/alerts/global'),
    ]);

  return {
    branch:
      branchRes.status === 'fulfilled'
        ? branchRes.value.data
        : [],

    global:
      globalRes.status === 'fulfilled'
        ? globalRes.value.data
        : [],
  };
}

export async function updateBranchThreshold(
  branchId: string,
  productId: string,
  threshold: number,
) {
  const { data } = await api.patch(
    `/inventory/threshold/${branchId}/${productId}`,
    { threshold },
  );

  return data;
}

export async function updateGlobalThreshold(
  productId: string,
  threshold: number,
) {
  const { data } = await api.patch(
    `/inventory/threshold/global/${productId}`,
    { threshold },
  );

  return data;
}
