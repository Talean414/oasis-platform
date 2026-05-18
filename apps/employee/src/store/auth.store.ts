import { MMKV } from 'react-native-mmkv';
import { create } from 'zustand';

const storage = new MMKV({ id: 'oasis-auth' });

export type KioskMode = 'NORMAL' | 'KIOSK';

interface JwtPayload {
  sub?: string;
  branchId?: string;
  role?: string;
}

export interface AuthState {
  // JWT + session
  accessToken: string | null;
  refreshToken: string | null;
  sessionId: string | null;

  // User identity
  userId: string | null;
  branchId: string | null;
  role: string | null;

  // Employee profile
  employeeId: string | null;
  employeeName: string | null;

  // Kiosk state
  kioskMode: KioskMode;
  kioskExitAttempts: number;

  // Actions
  setTokens: (
    access: string,
    refresh: string,
    sessionId: string
  ) => void;

  setEmployeeProfile: (
    id: string,
    name: string
  ) => void;

  setKioskMode: (
    mode: KioskMode
  ) => void;

  incrementExitAttempts: () => void;

  clear: () => void;
}

// Decode JWT payload safely
function decodeJwtPayload(token: string): JwtPayload {
  try {
    const base64 = token
      .split('.')[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    return JSON.parse(atob(base64));
  } catch {
    return {};
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial persisted state
  accessToken: storage.getString('accessToken') ?? null,
  refreshToken: storage.getString('refreshToken') ?? null,
  sessionId: storage.getString('sessionId') ?? null,

  userId: storage.getString('userId') ?? null,
  branchId: storage.getString('branchId') ?? null,
  role: storage.getString('role') ?? null,

  employeeId: storage.getString('employeeId') ?? null,
  employeeName: storage.getString('employeeName') ?? null,

  kioskMode: 'NORMAL',
  kioskExitAttempts: 0,

  // Save auth/session tokens
  setTokens: (
    access: string,
    refresh: string,
    sessionId: string
  ) => {
    const payload = decodeJwtPayload(access);

    // Persist
    storage.set('accessToken', access);
    storage.set('refreshToken', refresh);
    storage.set('sessionId', sessionId);

    storage.set('userId', payload.sub ?? '');
    storage.set(
      'branchId',
      payload.branchId?.trim() ?? '',
    );
    storage.set('role', payload.role ?? '');

    // Update state
    set({
      accessToken: access,
      refreshToken: refresh,
      sessionId,

      userId: payload.sub ?? null,
      branchId: payload.branchId?.trim() ?? null,
      role: payload.role ?? null,
    });
  },

  // Save employee profile
  setEmployeeProfile: (
    id: string,
    name: string
  ) => {
    storage.set('employeeId', id);
    storage.set('employeeName', name);

    set({
      employeeId: id,
      employeeName: name,
    });
  },

  // Toggle kiosk mode
  setKioskMode: (mode: KioskMode) => {
    set({
      kioskMode: mode,
      kioskExitAttempts: 0,
    });
  },

  // Track escape attempts
  incrementExitAttempts: () => {
    const next = get().kioskExitAttempts + 1;

    set({
      kioskExitAttempts: next,
    });
  },

  // Logout + clear everything
  clear: () => {
    storage.clearAll();

    set({
      accessToken: null,
      refreshToken: null,
      sessionId: null,

      userId: null,
      branchId: null,
      role: null,

      employeeId: null,
      employeeName: null,

      kioskMode: 'NORMAL',
      kioskExitAttempts: 0,
    });
  },
}));
