import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findByPhoneNumber(phoneNumber: string) {
    return this.prisma.user.findUnique({
      where: { phoneNumber },
    });
  }

  async createUser(data: {
    email: string;
    passwordHash: string;
    phoneNumber?: string;
  }) {
    return this.prisma.user.create({
      data,
    });
  }

  async incrementFailedLoginAttempts(userId: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        failedLoginAttempts: {
          increment: 1,
        },
      },
    });
  }

  /**
   * Enforces account locking with a specific expiration date
   */
  async lockUser(userId: string, until: Date) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        lockedUntil: until,
      },
    });
  }

  /**
   * Resets both the counter and the lock status
   */
  async resetFailedAttempts(userId: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
      },
    });
  }

  async findById(userId: string) {
    return this.prisma.user.findUnique({ where: { id: userId } });
  }

  async setStatus(userId: string, status: 'ACTIVE' | 'SUSPENDED' | 'INVITED' | 'DISABLED') {
    return this.prisma.user.update({
      where: { id: userId },
      data: { status },
    });
  }

  async setPassword(userId: string, passwordHash: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash,
        failedLoginAttempts: 0,
        lockedUntil: null,
      },
    });
  }
}
