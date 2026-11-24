import { MMKV } from 'react-native-mmkv';
import { create } from 'zustand';

const storage = new MMKV({ id: 'oasis-auth' });

export type KioskMode = 'NORMAL' | 'KIOSK';

interface JwtPayload {
  sub?: string;
  branchId?: string;
  role?: string;
  exp?: number; // seconds since epoch, per JWT spec
}

export interface AuthState {
  // JWT + session
  accessToken: string | null;
  refreshToken: string | null;
  sessionId: string | null;
  tokenExpiresAt: number | null; // ms since epoch — when the access token expires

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
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);

    return JSON.parse(atob(padded));
  } catch {
    return {};
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial persisted state
  accessToken: storage.getString('accessToken') ?? null,
  refreshToken: storage.getString('refreshToken') ?? null,
  sessionId: storage.getString('sessionId') ?? null,
  tokenExpiresAt: (() => {
    const raw = storage.getString('tokenExpiresAt');
    return raw ? Number(raw) : null;
  })(),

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
    const expiresAt = payload.exp ? payload.exp * 1000 : null;

    // Persist — done synchronously, immediately upon receiving the refresh
    // response, so an app kill right after this call can never lose a
    // rotated token: MMKV writes land before any other async work resumes.
    storage.set('accessToken', access);
    storage.set('refreshToken', refresh);
    storage.set('sessionId', sessionId);

    storage.set('userId', payload.sub ?? '');
    storage.set(
      'branchId',
      payload.branchId?.trim() ?? '',
    );
    storage.set('role', payload.role ?? '');
    storage.set('tokenExpiresAt', expiresAt ? String(expiresAt) : '');

    // Update state
    set({
      accessToken: access,
      refreshToken: refresh,
      sessionId,
      tokenExpiresAt: expiresAt,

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
      tokenExpiresAt: null,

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
