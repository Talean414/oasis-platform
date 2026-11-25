import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import ms, { StringValue } from 'ms';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { AuditService } from '../../../common/audit/audit.service';
import { DevicesService } from '../../devices/services/devices.service';
import { SessionsService } from '../../sessions/services/sessions.service';
import { UsersService } from '../../users/services/users.service';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import { LoginResponse } from '../types/login-response.type';
import { EmployeeClientService } from './employee-client.service';
import { PasswordService } from './password.service';
import { TokenService } from './token.service';

// How long the token rotated out just before stays usable, to absorb a
// refresh reply lost on a weak connection. Replays after this are revoked.
export const REFRESH_GRACE_MS = 30_000;

// Shown to staff so they know when a lock ends. Internal system: exact times
// are intentional. Kenya time (Africa/Nairobi, UTC+3), 24-hour clock.
export function formatLocalTime(date: Date): string {
  return date.toLocaleTimeString('en-GB', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

@Injectable()
export class AuthService {
  constructor(
    @InjectPinoLogger(AuthService.name)
    private readonly logger: PinoLogger,
    private readonly usersService: UsersService,
    private readonly passwordService: PasswordService,
    private readonly tokenService: TokenService,
    private readonly devicesService: DevicesService,
    private readonly sessionsService: SessionsService,
    private readonly auditService: AuditService,
    private readonly employeeClientService: EmployeeClientService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(dto.email);
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    // phoneNumber is unique at the DB level too (users_phoneNumber_key) —
    // without this check, a collision (e.g. reusing another employee's
    // phone number by mistake) surfaces as a raw, uncaught Prisma unique-
    // constraint error instead of a clean rejection, which the gateway then
    // reports as a generic "downstream service encountered an error" 502
    // with no indication of what actually went wrong.
    if (dto.phoneNumber) {
      const existingPhone = await this.usersService.findByPhoneNumber(dto.phoneNumber);
      if (existingPhone) {
        throw new BadRequestException('Phone number already in use by another account');
      }
    }

    const passwordHash = await this.passwordService.hash(dto.password);

    let user;
    try {
      user = await this.usersService.createUser({
        email: dto.email,
        passwordHash,
        phoneNumber: dto.phoneNumber,
      });
    } catch (err: any) {
      // Defensive fallback for a race condition between the check above and
      // this insert (two concurrent registrations with the same phone/email).
      if (err?.code === 'P2002') {
        throw new BadRequestException('Email or phone number already in use by another account');
      }
      throw err;
    }

    this.logger.info({ event: 'auth.register.success', userId: user.id });

    return { id: user.id, email: user.email };
  }

  async login(dto: LoginDto, ip?: string): Promise<LoginResponse> {
    // 1. User lookup
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) {
      this.logger.warn({ event: 'auth.login.failed', reason: 'user_not_found', ip });
      this.auditService.emit({
        type: 'auth.login.failed',
        ip,
        severity: 'warn',
        metadata: { email: dto.email, reason: 'user_not_found' },
      });
      throw new UnauthorizedException('Invalid credentials');
    }

    // 1b. Lifecycle gate — suspended/disabled/invited accounts cannot log in.
    // Generic message on purpose: the response must not reveal account state
    // to whoever is trying to get in. The precise reason stays in the logs.
    if (user.status !== 'ACTIVE') {
      this.logger.warn({ event: 'auth.login.blocked_by_status', userId: user.id, status: user.status, ip });
      this.auditService.emit({
        type: 'auth.login.blocked_by_status',
        userId: user.id,
        ip,
        severity: 'warn',
        metadata: { status: user.status },
      });
      throw new UnauthorizedException('Invalid credentials');
    }

    // 2. Account lockout check
    if (user.lockedUntil) {
      if (user.lockedUntil > new Date()) {
        this.logger.warn({
          event: 'auth.login.blocked_by_lockout',
          userId: user.id,
          ip,
        });
        this.auditService.emit({
          type: 'auth.login.blocked_by_lockout',
          userId: user.id,
          ip,
          severity: 'warn',
        });
        throw new UnauthorizedException(
          `Account temporarily locked. Try again after ${formatLocalTime(user.lockedUntil)}`,
        );
      }
      // The lock has expired. Start a fresh count, like a phone lock screen,
      // so one wrong password after the wait does not lock the account again.
      await this.usersService.resetFailedAttempts(user.id);
      this.logger.info({ event: 'auth.account.lock_expired', userId: user.id, ip });
    }

    // 3. Password verification
    const validPassword = await this.passwordService.verify(
      user.passwordHash,
      dto.password,
    );

    // 4. Failed password handling
    if (!validPassword) {
      const updatedUser = await this.usersService.incrementFailedLoginAttempts(user.id);

      if (updatedUser.failedLoginAttempts >= 5) {
        await this.usersService.lockUser(
          user.id,
          new Date(Date.now() + 15 * 60 * 1000),
        );
        this.logger.warn({ event: 'auth.account.locked', userId: user.id, ip });
      }

      this.auditService.emit({
        type: 'auth.login.failed',
        userId: user.id,
        ip,
        severity: 'warn',
        metadata: {
          reason: 'invalid_password',
          attemptCount: updatedUser.failedLoginAttempts,
        },
      });
      throw new UnauthorizedException('Invalid credentials');
    }

    // 5. Reset failed attempts
    await this.usersService.resetFailedAttempts(user.id);

    // 6. Validate branch assignment
    const assignment = await this.employeeClientService.validateBranchAccess(
      user.id,
      dto.branchId,
    );
    if (!assignment.found) {
      throw new UnauthorizedException('No active branch assignment');
    }

    // 7. Audit success
    this.logger.info({ event: 'auth.login.success', userId: user.id, branchId: dto.branchId, ip });
    this.auditService.emit({
      type: 'auth.login.success',
      userId: user.id,
      branchId: dto.branchId,
      ip,
      severity: 'info',
    });

    // 8. Device context
    let device = await this.devicesService.findByFingerprint(dto.deviceFingerprint);
    if (!device) {
      device = await this.devicesService.createDevice({
        userId: user.id,
        fingerprint: dto.deviceFingerprint,
        platform: dto.platform,
      });
    }
    await this.devicesService.updateLastSeen(device.id);

    // 9. Session expiry from config
    const refreshTtl = this.configService.get<StringValue>('REFRESH_TOKEN_TTL') ?? '7d';
    const expiresAt = new Date(Date.now() + ms(refreshTtl));

    const session = await this.sessionsService.createSession({
      userId: user.id,
      deviceId: device.id,
      branchId: dto.branchId,
      role: assignment.assignment.role,  // ← fixed
      refreshTokenHash: '',
      expiresAt,
    });

    // 10. Generate tokens
    const accessToken = await this.tokenService.generateAccessToken({
      sub: user.id,
      sessionId: session.id,
      branchId: dto.branchId,
      role: assignment.assignment.role,  // ← fixed
    });

    const refreshToken = await this.tokenService.generateRefreshToken({
      sub: user.id,
      sessionId: session.id,
      branchId: dto.branchId,
      tokenVersion: session.tokenVersion,
    });

    // 11. Hash and store refresh token
    const refreshTokenHash = await this.passwordService.hashRefreshToken(refreshToken);
    await this.sessionsService.updateRefreshToken(session.id, refreshTokenHash);

    return {
      accessToken,
      refreshToken,
      sessionId: session.id,
      user: { id: user.id, email: user.email },
    };
  }

  async refreshToken(refreshToken: string) {
    const payload = await this.tokenService.verifyRefreshToken(refreshToken);

    const session = await this.sessionsService.findSessionById(payload.sessionId);
    if (!session) {
      throw new UnauthorizedException('Session not found. Please log in again.');
    }
    if (session.revokedAt) {
      throw new UnauthorizedException('This session was logged out. Please log in again.');
    }

    // Lifecycle gate — if the account was suspended/terminated since this
    // session was created, kill the session instead of rotating it. The
    // internal lifecycle endpoint already revokes all sessions synchronously;
    // this is defense in depth for any that slipped through.
    const sessionUser = await this.usersService.findById(session.userId);
    if (!sessionUser || sessionUser.status !== 'ACTIVE') {
      await this.sessionsService.revokeSession(session.id);
      this.logger.warn({
        event: 'auth.refresh.blocked_by_status',
        sessionId: session.id,
        userId: session.userId,
        status: sessionUser?.status ?? 'missing',
      });
      throw new UnauthorizedException('Please log in again.');
    }

    if (payload.tokenVersion === session.tokenVersion) {
      // The current token. Its hash must match the one stored on the session.
      const validRefreshToken = await this.passwordService.verify(
        session.refreshTokenHash,
        refreshToken,
      );
      if (!validRefreshToken) {
        throw new UnauthorizedException('Refresh token is invalid. Please log in again.');
      }
    } else {
      // An older token. Accepted only as the token rotated out just before
      // (a reply lost on a weak connection) and only within the grace window.
      // Anything else is a replay: revoke the session so a stolen token stops
      // working for the attacker too.
      const withinGrace =
        session.rotatedAt !== null &&
        Date.now() - session.rotatedAt.getTime() <= REFRESH_GRACE_MS;
      const isPreviousVersion =
        payload.tokenVersion === session.tokenVersion - 1 &&
        session.previousRefreshTokenHash !== null;
      const isLostReply =
        withinGrace &&
        isPreviousVersion &&
        (await this.passwordService.verify(session.previousRefreshTokenHash!, refreshToken));

      if (!isLostReply) {
        await this.sessionsService.revokeSession(session.id);
        this.logger.error({
          event: 'auth.refresh.replay_attack',
          sessionId: session.id,
          userId: session.userId,
        });
        this.auditService.emit({
          type: 'auth.security.token_replay_detected',
          userId: session.userId,
          sessionId: session.id,
          severity: 'error',
        });
        throw new UnauthorizedException(
          'Your session was closed because an old refresh token was reused. Please log in again.',
        );
      }

      this.logger.info({
        event: 'auth.refresh.lost_reply_grace',
        sessionId: session.id,
        userId: session.userId,
      });
    }

    // Re-validate the branch assignment on every refresh so a reassignment
    // (or removal) takes effect within one access-token TTL instead of
    // persisting until the session expires. If the assignment is gone, the
    // session is revoked and the client must log in again under its new branch.
    const assignment = await this.employeeClientService.validateBranchAccess(
      payload.sub,
      session.branchId,
    );
    if (!assignment.found) {
      await this.sessionsService.revokeSession(session.id);
      this.logger.info({
        event: 'auth.refresh.branch_assignment_gone',
        sessionId: session.id,
        userId: session.userId,
        branchId: session.branchId,
      });
      throw new UnauthorizedException(
        'Branch assignment changed — please log in again',
      );
    }

    const newAccessToken = await this.tokenService.generateAccessToken({
      sub: payload.sub,
      sessionId: session.id,
      branchId: session.branchId,
      role: assignment.assignment.role,
    });

    const newRefreshToken = await this.tokenService.generateRefreshToken({
      sub: payload.sub,
      sessionId: session.id,
      branchId: session.branchId,
      tokenVersion: session.tokenVersion + 1,
    });

    const newRefreshTokenHash = await this.passwordService.hashRefreshToken(newRefreshToken);
    await this.sessionsService.rotateRefreshToken(
      session.id,
      newRefreshTokenHash,
      session.refreshTokenHash,
    );

    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
  }

  async logout(sessionId: string, ip?: string) {
    await this.sessionsService.revokeSession(sessionId);
    this.logger.info({ event: 'auth.logout', sessionId, ip });
    this.auditService.emit({ type: 'auth.logout', sessionId, ip });
    return { success: true };
  }
}
