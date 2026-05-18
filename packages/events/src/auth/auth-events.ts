export enum AuthEventType {
  LOGIN_SUCCESS = 'auth.login.success',

  LOGIN_FAILED = 'auth.login.failed',

  LOGOUT = 'auth.logout',

  SESSION_REVOKED = 'auth.session.revoked',

  TOKEN_REFRESHED = 'auth.token.refreshed',

  ACCOUNT_LOCKED = 'auth.account.locked',
}

export interface AuthAuditEvent {
  type: AuthEventType;

  userId?: string;

  branchId?: string;

  sessionId?: string;

  timestamp: string;

  metadata?: Record<string, unknown>;
}
