import { create } from 'zustand';

export interface AdminAuthState {
  hydrated: boolean;

  accessToken: string | null;
  refreshToken: string | null;
  sessionId: string | null;
  userId: string | null;
  branchId: string | null;
  role: string | null;
  email: string | null;

  hydrate: () => void;

  setTokens: (
    access: string,
    refresh: string,
    sessionId: string,
  ) => void;

  clear: () => void;
}

function decodeJwt(token: string): Record<string, any> {
  try {
    return JSON.parse(
      atob(token.split('.')[1]),
    );
  } catch {
    return {};
  }
}

function persist(key: string, value: string) {
  localStorage.setItem(key, value);
}

function read(key: string): string | null {
  return localStorage.getItem(key);
}

export const useAdminAuthStore =
  create<AdminAuthState>((set) => ({
    hydrated: false,

    accessToken: null,
    refreshToken: null,
    sessionId: null,
    userId: null,
    branchId: null,
    role: null,
    email: null,

    hydrate: () => {
      if (typeof window === 'undefined') {
        return;
      }

      set({
        hydrated: true,

        accessToken: read(
          'admin_accessToken',
        ),

        refreshToken: read(
          'admin_refreshToken',
        ),

        sessionId: read(
          'admin_sessionId',
        ),

        userId: read('admin_userId'),

        branchId: read(
          'admin_branchId',
        ),

        role: read('admin_role'),

        email: read('admin_email'),
      });
    },

    setTokens: (
      access,
      refresh,
      sessionId,
    ) => {
      const payload = decodeJwt(access);

      persist(
        'admin_accessToken',
        access,
      );

      persist(
        'admin_refreshToken',
        refresh,
      );

      persist(
        'admin_sessionId',
        sessionId,
      );

      persist(
        'admin_userId',
        payload.sub ?? '',
      );

      persist(
        'admin_branchId',
        payload.branchId ?? '',
      );

      persist(
        'admin_role',
        payload.role ?? '',
      );

      set({
        accessToken: access,
        refreshToken: refresh,
        sessionId,

        userId:
          payload.sub ?? null,

        branchId:
          payload.branchId ?? null,

        role:
          payload.role ?? null,
      });
    },

    clear: () => {
      if (
        typeof window !==
        'undefined'
      ) {
        [
          'accessToken',
          'refreshToken',
          'sessionId',
          'userId',
          'branchId',
          'role',
          'email',
        ].forEach((k) =>
          localStorage.removeItem(
            `admin_${k}`,
          ),
        );
      }

      set({
        accessToken: null,
        refreshToken: null,
        sessionId: null,

        userId: null,
        branchId: null,
        role: null,
        email: null,
      });
    },
  }));
