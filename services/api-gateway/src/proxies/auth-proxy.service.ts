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
