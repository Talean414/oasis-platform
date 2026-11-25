import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseProxyService } from '../common/base-proxy.service';

@Injectable()
export class AuthProxyService extends BaseProxyService {
  private readonly baseUrl: string;

  constructor(
    httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    super(httpService);
    // Reads from validated config — never undefined, never hardcoded
    this.baseUrl = this.configService.getOrThrow<string>('services.auth');
  }

  private get internalHeaders(): Record<string, string> {
    return {
      'x-internal-api-key': this.configService.getOrThrow<string>(
        'internalApiKeys.auth',
      ),
    };
  }

  async internalSetUserStatus(userId: string, status: 'ACTIVE' | 'SUSPENDED' | 'INVITED' | 'DISABLED') {
    return this.post(`${this.baseUrl}/api/internal/users/${userId}/status`, { status }, this.internalHeaders);
  }

  async internalRevokeSessions(userId: string) {
    return this.post(`${this.baseUrl}/api/internal/users/${userId}/revoke-sessions`, {}, this.internalHeaders);
  }

  async internalResetPassword(userId: string, newPassword: string) {
    return this.post(`${this.baseUrl}/api/internal/users/${userId}/password`, { newPassword }, this.internalHeaders);
  }

  async register(dto: any) {
    return this.post(`${this.baseUrl}/api/auth/register`, dto);
  }

  async login(dto: any) {
    return this.post(`${this.baseUrl}/api/auth/login`, dto);
  }

  async refreshToken(refreshToken: string) {
    return this.post(`${this.baseUrl}/api/auth/refresh`, { refreshToken });
  }
}
