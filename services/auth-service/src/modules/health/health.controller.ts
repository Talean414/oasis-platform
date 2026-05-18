import {
  Controller,
  Get,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../prisma/prisma.service';

@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    @InjectPinoLogger(HealthController.name)
    private readonly logger: PinoLogger,
  ) {}

  @Get()
  async health() {
    let dbConnected = false;

    try {
      await this.prisma.$queryRaw`SELECT 1`;
      dbConnected = true;
    } catch (error) {
      // Structured log — shows up in Pino/Grafana properly
      this.logger.error({ event: 'health.db.unreachable', error }, 'Database health check failed');
    }

    const payload = {
      status: dbConnected ? 'ok' : 'degraded',
      service: 'auth-service',
      database: dbConnected ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      pid: process.pid,
    };

    // Return 503 when DB is down so Docker/orchestrator health checks
    // know the service is unhealthy and can stop routing traffic to it
    if (!dbConnected) {
      throw new HttpException(payload, HttpStatus.SERVICE_UNAVAILABLE);
    }

    return payload;
  }
}
