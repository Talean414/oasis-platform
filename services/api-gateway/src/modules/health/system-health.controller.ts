import { HttpService } from '@nestjs/axios';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

const HEALTH_TIMEOUT_MS = 3_000;

export interface ServiceHealth {
  name: string;
  status: 'up' | 'down';
  latencyMs: number | null;
  uptime: number | null;
  error?: string;
}

// Fan-out health check across every downstream service — powers the admin
// panel's System tab. Admin-only: it exposes internal topology.
@Controller('health/services')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SystemHealthController {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  @Get()
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async checkAll(): Promise<{ checkedAt: string; services: ServiceHealth[] }> {
    const services = this.configService.get<Record<string, string>>('services') ?? {};

    const results = await Promise.all(
      Object.entries(services)
        .filter(([, url]) => !!url)
        .map(async ([name, url]): Promise<ServiceHealth> => {
          const started = Date.now();
          try {
            const res = await firstValueFrom(
              this.httpService.get(`${url}/api/health`, { timeout: HEALTH_TIMEOUT_MS }),
            );
            return {
              name,
              status: 'up',
              latencyMs: Date.now() - started,
              uptime: typeof res.data?.uptime === 'number' ? res.data.uptime : null,
            };
          } catch (err: any) {
            return {
              name,
              status: 'down',
              latencyMs: null,
              uptime: null,
              error: err?.code ?? err?.message ?? 'unreachable',
            };
          }
        }),
    );

    return { checkedAt: new Date().toISOString(), services: results };
  }
}
