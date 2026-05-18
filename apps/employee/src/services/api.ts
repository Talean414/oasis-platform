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

// Interceptor helper variables
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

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

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const { refreshToken, setTokens, clear } = useAuthStore.getState();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const { data } = await axios.post(`${BASE_URL}/auth/refresh`, {
        refreshToken,
      });

      const { accessToken, refreshToken: newRefresh, sessionId } = data;

      setTokens(accessToken, newRefresh, sessionId);

      processQueue(null, accessToken);

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      useAuthStore.getState().clear();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);
