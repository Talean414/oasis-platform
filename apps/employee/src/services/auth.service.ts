import * as Application from 'expo-application';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { useAuthStore } from '../store/auth.store';
import { api } from './api';

// Stable device fingerprint — uses Android ID on device,
// falls back to a combo of model + OS version for simulators.
async function getDeviceFingerprint(): Promise<string> {
  if (Platform.OS === 'android') {
    const androidId = Application.getAndroidId();
    if (androidId) return androidId;
  }
  return `${Device.modelName}-${Device.osVersion}-${Device.brand}`;
}

export interface LoginParams {
  email: string;
  password: string;
  branchId: string;
}

export async function login(params: LoginParams) {
  const fingerprint = await getDeviceFingerprint();

  const { data } = await api.post('/auth/login', {
    email: params.email,
    password: params.password,
    branchId: params.branchId,
    deviceFingerprint: fingerprint,
    platform: Platform.OS,
  });

  // Store tokens — JWT decode happens inside setTokens
  useAuthStore.getState().setTokens(
    data.accessToken,
    data.refreshToken,
    data.sessionId,
  );

  return data;
}

export async function logout() {
  const { sessionId, clear } = useAuthStore.getState();
  try {
    await api.post('/auth/logout', { sessionId });
  } finally {
    // Always clear locally even if the request fails
    clear();
  }
}
