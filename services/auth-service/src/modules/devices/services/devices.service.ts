import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class DevicesService {
  constructor(private readonly prisma: PrismaService) {}

  async findByFingerprint(fingerprint: string) {
    return this.prisma.device.findUnique({
      where: {
        fingerprint,
      },
    });
  }

  async createDevice(data: {
    userId: string;
    fingerprint: string;
    platform: string;
    deviceName?: string;
  }) {
    return this.prisma.device.create({
      data,
    });
  }

  async updateLastSeen(deviceId: string) {
    return this.prisma.device.update({
      where: {
        id: deviceId,
      },

      data: {
        lastSeenAt: new Date(),
      },
    });
  }
}
