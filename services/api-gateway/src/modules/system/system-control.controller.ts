import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Post,
  ServiceUnavailableException,
  UseGuards,
} from '@nestjs/common';
import axios from 'axios';
import * as fs from 'fs';
import { PinoLogger } from 'nestjs-pino';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

const DOCKER_SOCKET = '/var/run/docker.sock';
const DOCKER_API = 'http://localhost/v1.41';

// Service key (as used by /health/services) → container name.
// The gateway itself is deliberately NOT controllable from here: restarting
// it would kill the request mid-flight and lock the admin out of the panel
// that would un-stick it. Gateway restarts stay an SSH/CI operation.
const CONTAINERS: Record<string, string> = {
  auth: 'oasis-auth',
  employees: 'oasis-employee',
  inventory: 'oasis-inventory',
  orders: 'oasis-order',
  pricing: 'oasis-pricing',
  realtime: 'oasis-realtime',
  notifications: 'oasis-notification',
};

const ACTIONS = ['restart', 'stop', 'start'] as const;
type Action = (typeof ACTIONS)[number];

interface AuthUser {
  userId: string;
  email: string;
  role: string;
}

// Service lifecycle control for the admin panel's System tab. Requires the
// host Docker socket mounted into the gateway container (docker-compose
// mounts /var/run/docker.sock) — if it isn't, endpoints degrade to 503 and
// the UI hides the controls.
@Controller('system')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SystemControlController {
  constructor(private readonly logger: PinoLogger) {
    this.logger.setContext(SystemControlController.name);
  }

  private get dockerAvailable(): boolean {
    return fs.existsSync(DOCKER_SOCKET);
  }

  private docker(method: 'get' | 'post', path: string) {
    return axios.request({
      method,
      url: `${DOCKER_API}${path}`,
      socketPath: DOCKER_SOCKET,
      timeout: 30_000,
      // Docker returns 204/304 on lifecycle calls — treat only 5xx/4xx as errors.
      validateStatus: (s) => s < 400,
    });
  }

  // Container states — lets the UI show a stopped service as "stopped"
  // (with a start button) instead of an anonymous health-check failure.
  @Get('containers')
  @Roles('SUPER_ADMIN')
  async listContainers() {
    if (!this.dockerAvailable) {
      return { dockerAvailable: false, containers: [] };
    }
    const names = Object.values(CONTAINERS);
    const filters = JSON.stringify({ name: names });
    const res = await this.docker(
      'get',
      `/containers/json?all=true&filters=${encodeURIComponent(filters)}`,
    );
    const byName = new Map<string, any>();
    for (const c of res.data) {
      const name = (c.Names?.[0] ?? '').replace(/^\//, '');
      byName.set(name, c);
    }
    return {
      dockerAvailable: true,
      containers: Object.entries(CONTAINERS).map(([key, containerName]) => {
        const c = byName.get(containerName);
        return {
          name: key,
          containerName,
          state: c?.State ?? 'missing', // running | exited | restarting | …
          status: c?.Status ?? null, // human string e.g. "Up 3 days (healthy)"
        };
      }),
    };
  }

  @Post('services/:name/:action')
  @Roles('SUPER_ADMIN')
  async controlService(
    @Param('name') name: string,
    @Param('action') action: string,
    @CurrentUser() user: AuthUser,
  ) {
    const containerName = CONTAINERS[name];
    if (!containerName) {
      throw new BadRequestException(`Unknown or non-controllable service "${name}"`);
    }
    if (!ACTIONS.includes(action as Action)) {
      throw new BadRequestException(`Action must be one of: ${ACTIONS.join(', ')}`);
    }
    if (!this.dockerAvailable) {
      throw new ServiceUnavailableException(
        'Docker socket is not mounted into the gateway — service control is disabled on this deployment',
      );
    }

    // Every lifecycle action is security-relevant — always log who did what.
    this.logger.warn(
      { event: 'system.service.control', service: name, action, by: user.userId, email: user.email },
      `${action} ${containerName} requested by ${user.email}`,
    );

    const suffix = action === 'stop' || action === 'restart' ? '?t=10' : '';
    try {
      await this.docker('post', `/containers/${containerName}/${action}${suffix}`);
    } catch (err: any) {
      const status = err?.response?.status;
      // 304 = already in desired state — treat as success.
      if (status !== 304) {
        this.logger.error(
          { event: 'system.service.control.failed', service: name, action, status, error: err?.message },
        );
        throw new ServiceUnavailableException(
          `Docker ${action} failed for ${containerName}: ${err?.response?.data?.message ?? err?.message}`,
        );
      }
    }

    return { ok: true, service: name, action };
  }
}
