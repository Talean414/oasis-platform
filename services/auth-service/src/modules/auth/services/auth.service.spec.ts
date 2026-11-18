import { UnauthorizedException } from '@nestjs/common';
import { AuthService, formatLocalTime } from './auth.service';

// Account-lockout rules for login(), tested with mocked dependencies.
// Rules under test: 5 failed passwords lock the account for 15 minutes; a
// locked account is refused even with the correct password; a successful
// login clears the counter and the lock.

const LOCK_MS = 15 * 60 * 1000;

function build() {
  const users = {
    findByEmail: jest.fn(),
    incrementFailedLoginAttempts: jest.fn(),
    lockUser: jest.fn().mockResolvedValue({}),
    resetFailedAttempts: jest.fn().mockResolvedValue({}),
  };
  const passwords = {
    verify: jest.fn(),
    hashRefreshToken: jest.fn().mockResolvedValue('hash'),
  };
  const employees = {
    validateBranchAccess: jest.fn().mockResolvedValue({
      found: true,
      assignment: { role: 'EMPLOYEE' },
    }),
  };
  const devices = {
    findByFingerprint: jest.fn().mockResolvedValue({ id: 'dev-1' }),
    createDevice: jest.fn(),
    updateLastSeen: jest.fn().mockResolvedValue({}),
  };
  const sessions = {
    createSession: jest.fn().mockResolvedValue({ id: 'sess-1', tokenVersion: 0 }),
    updateRefreshToken: jest.fn().mockResolvedValue({}),
    findSessionById: jest.fn(),
    revokeSession: jest.fn().mockResolvedValue({}),
    rotateRefreshToken: jest.fn().mockResolvedValue({}),
  };
  const tokens = {
    generateAccessToken: jest.fn().mockResolvedValue('access'),
    generateRefreshToken: jest.fn().mockResolvedValue('refresh'),
    verifyRefreshToken: jest.fn(),
  };
  const audit = { emit: jest.fn() };
  const config = { get: jest.fn().mockReturnValue('7d') };
  const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };

  const svc = new AuthService(
    logger as any,
    users as any,
    passwords as any,
    tokens as any,
    devices as any,
    sessions as any,
    audit as any,
    employees as any,
    config as any,
  );
  return { svc, users, passwords, employees, sessions, tokens, audit };
}

const dto = {
  email: 'staff@shopoasis.ke',
  password: 'correct-horse',
  branchId: 'boutique',
  deviceFingerprint: 'fp-1',
  platform: 'android',
} as any;

const activeUser = (over: Record<string, unknown> = {}) => ({
  id: 'user-1',
  email: dto.email,
  passwordHash: 'stored-hash',
  failedLoginAttempts: 0,
  lockedUntil: null,
  ...over,
});

describe('AuthService.login — lockout rules', () => {
  it('rejects an unknown email without touching any counter', async () => {
    const { svc, users } = build();
    users.findByEmail.mockResolvedValue(null);

    await expect(svc.login(dto)).rejects.toBeInstanceOf(UnauthorizedException);
    expect(users.incrementFailedLoginAttempts).not.toHaveBeenCalled();
  });

  it('counts a wrong password and does not lock after 4 failures', async () => {
    const { svc, users, passwords } = build();
    users.findByEmail.mockResolvedValue(activeUser());
    passwords.verify.mockResolvedValue(false);
    users.incrementFailedLoginAttempts.mockResolvedValue({ failedLoginAttempts: 4 });

    await expect(svc.login(dto)).rejects.toThrow('Invalid credentials');
    expect(users.incrementFailedLoginAttempts).toHaveBeenCalledWith('user-1');
    expect(users.lockUser).not.toHaveBeenCalled();
  });

  it('locks the account for 15 minutes on the 5th failed password', async () => {
    const { svc, users, passwords } = build();
    users.findByEmail.mockResolvedValue(activeUser({ failedLoginAttempts: 4 }));
    passwords.verify.mockResolvedValue(false);
    users.incrementFailedLoginAttempts.mockResolvedValue({ failedLoginAttempts: 5 });

    const before = Date.now();
    await expect(svc.login(dto)).rejects.toThrow('Invalid credentials');

    expect(users.lockUser).toHaveBeenCalledTimes(1);
    const [userId, until] = users.lockUser.mock.calls[0];
    expect(userId).toBe('user-1');
    expect(until.getTime()).toBeGreaterThanOrEqual(before + LOCK_MS);
    expect(until.getTime()).toBeLessThanOrEqual(Date.now() + LOCK_MS);
  });

  it('refuses a locked account even with the correct password, without checking it', async () => {
    const { svc, users, passwords } = build();
    users.findByEmail.mockResolvedValue(
      activeUser({ lockedUntil: new Date(Date.now() + 60_000) }),
    );

    await expect(svc.login(dto)).rejects.toThrow(/^Account temporarily locked\. Try again after \d{2}:\d{2}$/);
    expect(passwords.verify).not.toHaveBeenCalled();
    expect(users.resetFailedAttempts).not.toHaveBeenCalled();
  });

  it('allows a login attempt again once the lock has expired', async () => {
    const { svc, users, passwords } = build();
    users.findByEmail.mockResolvedValue(
      activeUser({ lockedUntil: new Date(Date.now() - 1_000) }),
    );
    passwords.verify.mockResolvedValue(true);

    await expect(svc.login(dto)).resolves.toMatchObject({ accessToken: 'access' });
    expect(passwords.verify).toHaveBeenCalled();
  });

  it('resets the failed-attempt counter when the lock expires', async () => {
    const { svc, users, passwords } = build();
    users.findByEmail.mockResolvedValue(
      activeUser({ failedLoginAttempts: 5, lockedUntil: new Date(Date.now() - 1_000) }),
    );
    passwords.verify.mockResolvedValue(false);
    users.incrementFailedLoginAttempts.mockResolvedValue({ failedLoginAttempts: 1 });

    await expect(svc.login(dto)).rejects.toThrow('Invalid credentials');

    expect(users.resetFailedAttempts).toHaveBeenCalledWith('user-1');
    // reset must happen before the new failure is counted
    const resetOrder = users.resetFailedAttempts.mock.invocationCallOrder[0];
    const incrementOrder = users.incrementFailedLoginAttempts.mock.invocationCallOrder[0];
    expect(resetOrder).toBeLessThan(incrementOrder);
    // one wrong password after the wait is a count of 1, not a new lock
    expect(users.lockUser).not.toHaveBeenCalled();
  });

  it('does not reset the counter while the lock is still active', async () => {
    const { svc, users } = build();
    users.findByEmail.mockResolvedValue(
      activeUser({ failedLoginAttempts: 5, lockedUntil: new Date(Date.now() + 60_000) }),
    );

    await expect(svc.login(dto)).rejects.toThrow('Account temporarily locked');
    expect(users.resetFailedAttempts).not.toHaveBeenCalled();
  });

  it('clears the counter and the lock after a successful login', async () => {
    const { svc, users, passwords } = build();
    users.findByEmail.mockResolvedValue(activeUser({ failedLoginAttempts: 3 }));
    passwords.verify.mockResolvedValue(true);

    await svc.login(dto);
    expect(users.resetFailedAttempts).toHaveBeenCalledWith('user-1');
  });

  it('refuses a correct password when the user has no active branch assignment', async () => {
    const { svc, users, passwords, employees } = build();
    users.findByEmail.mockResolvedValue(activeUser());
    passwords.verify.mockResolvedValue(true);
    employees.validateBranchAccess.mockResolvedValue({ found: false });

    await expect(svc.login(dto)).rejects.toThrow('No active branch assignment');
  });
});

describe('AuthService.login — lock message shows when the lock ends', () => {
  it('tells the staff member the exact time to try again (Kenya time)', async () => {
    const { svc, users } = build();
    const until = new Date(Date.now() + 15 * 60 * 1000);
    users.findByEmail.mockResolvedValue(activeUser({ lockedUntil: until }));

    await expect(svc.login(dto)).rejects.toThrow(
      `Account temporarily locked. Try again after ${formatLocalTime(until)}`,
    );
  });

  it('formats times on the Nairobi clock, 24-hour', () => {
    // 10:00 UTC is 13:00 in Nairobi (UTC+3, no DST)
    expect(formatLocalTime(new Date('2026-11-16T10:00:00Z'))).toBe('13:00');
    // 21:30 UTC is 00:30 the next day in Nairobi
    expect(formatLocalTime(new Date('2026-11-16T21:30:00Z'))).toBe('00:30');
  });
});

describe('AuthService.refreshToken — replay detection', () => {
  const payload = (tokenVersion: number) => ({
    sub: 'user-1',
    sessionId: 'sess-1',
    branchId: 'boutique',
    tokenVersion,
  });
  const liveSession = (over: Record<string, unknown> = {}) => ({
    id: 'sess-1',
    userId: 'user-1',
    branchId: 'boutique',
    tokenVersion: 3,
    refreshTokenHash: 'stored-hash',
    revokedAt: null,
    ...over,
  });

  it('rejects an old refresh token whose version is behind the session', async () => {
    const { svc, tokens, sessions, passwords, audit } = build();
    tokens.verifyRefreshToken.mockResolvedValue(payload(2)); // session is at 3
    sessions.findSessionById.mockResolvedValue(liveSession());

    await expect(svc.refreshToken('old-token')).rejects.toThrow('Refresh token expired');

    // the replay is recorded as a security event
    expect(audit.emit).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'auth.security.token_replay_detected',
        userId: 'user-1',
        sessionId: 'sess-1',
        severity: 'error',
      }),
    );
    // nothing is rotated and no hash is compared for a replayed token
    expect(sessions.rotateRefreshToken).not.toHaveBeenCalled();
    expect(passwords.verify).not.toHaveBeenCalled();
  });

  it('rotates to the next version on a valid, current refresh token', async () => {
    const { svc, tokens, sessions, passwords } = build();
    tokens.verifyRefreshToken.mockResolvedValue(payload(3));
    sessions.findSessionById.mockResolvedValue(liveSession());
    passwords.verify.mockResolvedValue(true);

    const result = await svc.refreshToken('current-token');

    expect(result).toEqual({ accessToken: 'access', refreshToken: 'refresh' });
    expect(tokens.generateRefreshToken).toHaveBeenCalledWith(
      expect.objectContaining({ tokenVersion: 4 }),
    );
    expect(sessions.rotateRefreshToken).toHaveBeenCalledWith('sess-1', 'hash');
  });

  it('rejects a current-version token whose hash does not match the session', async () => {
    const { svc, tokens, sessions, passwords } = build();
    tokens.verifyRefreshToken.mockResolvedValue(payload(3));
    sessions.findSessionById.mockResolvedValue(liveSession());
    passwords.verify.mockResolvedValue(false);

    await expect(svc.refreshToken('forged-token')).rejects.toThrow('Invalid refresh token');
    expect(sessions.rotateRefreshToken).not.toHaveBeenCalled();
  });

  it('rejects a revoked session even with a valid-looking token', async () => {
    const { svc, tokens, sessions } = build();
    tokens.verifyRefreshToken.mockResolvedValue(payload(3));
    sessions.findSessionById.mockResolvedValue(liveSession({ revokedAt: new Date() }));

    await expect(svc.refreshToken('token')).rejects.toThrow('Invalid or revoked session');
  });

  it('rejects an unknown session', async () => {
    const { svc, tokens, sessions } = build();
    tokens.verifyRefreshToken.mockResolvedValue(payload(3));
    sessions.findSessionById.mockResolvedValue(null);

    await expect(svc.refreshToken('token')).rejects.toThrow('Invalid or revoked session');
  });

  it('revokes the session when the branch assignment has gone', async () => {
    const { svc, tokens, sessions, passwords, employees } = build();
    tokens.verifyRefreshToken.mockResolvedValue(payload(3));
    sessions.findSessionById.mockResolvedValue(liveSession());
    passwords.verify.mockResolvedValue(true);
    employees.validateBranchAccess.mockResolvedValue({ found: false });

    await expect(svc.refreshToken('token')).rejects.toThrow(
      'Branch assignment changed — please log in again',
    );
    expect(sessions.revokeSession).toHaveBeenCalledWith('sess-1');
    expect(sessions.rotateRefreshToken).not.toHaveBeenCalled();
  });
});
