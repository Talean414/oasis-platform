import { Injectable } from '@nestjs/common';
import { BranchRole } from '@oasis/prisma-auth';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class SessionsService {
  constructor(private readonly prisma: PrismaService) {}

  async createSession(data: {
    userId: string;
    deviceId: string;
    branchId: string;
    role: BranchRole;       // typed — was `any`
    refreshTokenHash: string;
    ipAddress?: string;
    userAgent?: string;
    expiresAt: Date;
  }) {
    return this.prisma.session.create({ data });
  }

  async findSessionById(sessionId: string) {
    return this.prisma.session.findUnique({ where: { id: sessionId } });
  }

  async revokeSession(sessionId: string) {
    return this.prisma.session.update({
      where: { id: sessionId },
      data: { revokedAt: new Date() },
    });
  }

  async updateRefreshToken(sessionId: string, refreshTokenHash: string) {
    return this.prisma.session.update({
      where: { id: sessionId },
      data: { refreshTokenHash },
    });
  }

  async rotateRefreshToken(
    sessionId: string,
    refreshTokenHash: string,
    previousRefreshTokenHash: string,
  ) {
    return this.prisma.session.update({
      where: { id: sessionId },
      data: {
        refreshTokenHash,
        previousRefreshTokenHash,
        rotatedAt: new Date(),
        tokenVersion: { increment: 1 },
      },
    });
  }

  async updateLastUsed(sessionId: string) {
    return this.prisma.session.update({
      where: { id: sessionId },
      data: { lastUsedAt: new Date() },
    });
  }
}
