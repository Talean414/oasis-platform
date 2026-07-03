import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios';
import { Platform } from 'react-native';
import { useAuthStore } from '../store/auth.store';

/**
 * AUTO-RESOLVE BASE URL
 * Android Emulator: 10.0.2.2
 * iOS Simulator/Web: localhost
 */
const getBaseUrl = () => {
  if (process.env.EXPO_PUBLIC_GATEWAY_URL) {
    return process.env.EXPO_PUBLIC_GATEWAY_URL;
  }
  return Platform.OS === 'android'
    ? 'http://10.111.99.125:3000/api'
    : 'http://10.111.99.125:3000/api';
};

const BASE_URL = getBaseUrl();

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Token refresh: retried on transient network failure, deduplicated so a
// reactive (401-triggered) refresh and a proactive (pre-expiry) refresh never
// race each other into rotating the refresh token twice concurrently. ─────────

const REFRESH_RETRY_DELAYS_MS = [500, 1500, 4000];

async function refreshWithRetry(
  refreshToken: string,
): Promise<{ accessToken: string; refreshToken: string; sessionId: string }> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= REFRESH_RETRY_DELAYS_MS.length; attempt++) {
    try {
      const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken });
      return data;
    } catch (err) {
      lastErr = err;
      const axiosErr = err as AxiosError;
      // A response means the server actually looked at the refresh token and
      // rejected it (expired/replayed) — retrying the same token won't help.
      // Only retry when there's no response at all (network-level failure).
      if (axiosErr.response || attempt === REFRESH_RETRY_DELAYS_MS.length) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, REFRESH_RETRY_DELAYS_MS[attempt]));
    }
  }
  throw lastErr;
}

let refreshPromise: Promise<string> | null = null;

// Exported so a proactive pre-expiry timer (app/index.tsx) can trigger the
// exact same refresh path as the reactive 401 handler below, sharing the
// in-flight promise so only one refresh is ever running at a time.
export function performTokenRefresh(): Promise<string> {
  if (refreshPromise) return refreshPromise;

  const { refreshToken, setTokens, clear } = useAuthStore.getState();
  if (!refreshToken) {
    return Promise.reject(new Error('No refresh token available'));
  }

  refreshPromise = refreshWithRetry(refreshToken)
    .then(({ accessToken, refreshToken: newRefresh, sessionId }) => {
      setTokens(accessToken, newRefresh, sessionId);
      return accessToken;
    })
    .catch((err) => {
      // Only a genuine rejection from the server (expired/replayed refresh
      // token — a response came back) means the session is actually dead.
      // A network-level failure (no response, even after retries) just means
      // we couldn't reach the server this time — the refresh token itself
      // may still be perfectly valid, so don't destroy the session for that.
      // This matters a lot for the proactive refresh timer in app/index.tsx,
      // which fires every ~14 minutes regardless of whether the employee is
      // doing anything: without this distinction, one bad wifi moment during
      // a routine background refresh would force a full logout.
      const axiosErr = err as AxiosError;
      if (axiosErr.response) {
        clear();
      }
      throw err;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

// 1. Request Interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // ✅ Added logging with safe URL handling
    console.log('🚀 [FRONTEND REQUEST]:', config.method?.toUpperCase(), config.url);

    const fullUrl = `${config.baseURL || ''}${config.url || ''}`;
    console.log('📡 [FULL URL]:', fullUrl);

    const token = useAuthStore.getState().accessToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2. Response Interceptor
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<any>) => {
    // ✅ Added detailed error logging (safe)
    console.error('❌ [FRONTEND ERROR]:', {
      status: error.response?.status,
      data: error.response?.data,
      url: error.config?.url,
      fullUrl: `${error.config?.baseURL || ''}${error.config?.url || ''}`,
      message: error.message,
    });

    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // If it's not a 401, or if we already tried refreshing this specific request, fail.
    if (error.response?.status !== 401 || originalRequest?._retry) {
      return Promise.reject(error);
    }

    // DON'T try to refresh if the error happened on the login or refresh endpoint itself
    if (originalRequest.url?.includes('/auth/login') || originalRequest.url?.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const accessToken = await performTokenRefresh();
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  }
);
