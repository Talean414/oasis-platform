import {
  BadRequestException,
  Body,
  Controller,
  NotFoundException,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { InternalApiKeyGuard } from '../../common/internal-api-key.guard';
import { PasswordService } from '../auth/services/password.service';
import { SessionsService } from '../sessions/services/sessions.service';
import { UsersService } from '../users/services/users.service';

type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'INVITED' | 'DISABLED';
const STATUSES: UserStatus[] = ['ACTIVE', 'SUSPENDED', 'INVITED', 'DISABLED'];

/**
 * Machine-to-machine endpoints for account lifecycle (suspend / reactivate /
 * terminate / password reset). Not reachable without the internal API key;
 * the gateway is the only caller and does its own role + branch checks.
 *
 * Session policy: any transition away from ACTIVE revokes every live session
 * for the user synchronously, so suspended staff are locked out within one
 * request instead of one access-token TTL.
 */
@Controller('internal')
@UseGuards(InternalApiKeyGuard)
export class InternalController {
  constructor(
    @InjectPinoLogger(InternalController.name)
    private readonly logger: PinoLogger,
    private readonly users: UsersService,
    private readonly sessions: SessionsService,
    private readonly passwords: PasswordService,
  ) {}

  @Post('users/:userId/status')
  async setStatus(
    @Param('userId') userId: string,
    @Body() body: { status?: string },
  ) {
    const status = body?.status as UserStatus;
    if (!STATUSES.includes(status)) {
      throw new BadRequestException(`status must be one of ${STATUSES.join(', ')}`);
    }
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    await this.users.setStatus(userId, status);
    let revoked = 0;
    if (status !== 'ACTIVE') {
      revoked = await this.sessions.revokeAllForUser(userId);
    }

    this.logger.info({ event: 'internal.user_status_changed', userId, status, sessionsRevoked: revoked });
    return { userId, status, sessionsRevoked: revoked };
  }

  @Post('users/:userId/revoke-sessions')
  async revokeAllSessions(@Param('userId') userId: string) {
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    const revoked = await this.sessions.revokeAllForUser(userId);
    this.logger.info({ event: 'internal.sessions_revoked', userId, sessionsRevoked: revoked });
    return { userId, sessionsRevoked: revoked };
  }

  @Post('users/:userId/password')
  async resetPassword(
    @Param('userId') userId: string,
    @Body() body: { newPassword?: string },
  ) {
    const newPassword = body?.newPassword;
    if (typeof newPassword !== 'string' || newPassword.length < 8) {
      throw new BadRequestException('newPassword must be a string of at least 8 characters');
    }
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    const passwordHash = await this.passwords.hash(newPassword);
    await this.users.setPassword(userId, passwordHash);
    const revoked = await this.sessions.revokeAllForUser(userId);

    this.logger.info({ event: 'internal.password_reset', userId, sessionsRevoked: revoked });
    return { userId, sessionsRevoked: revoked };
  }
}
