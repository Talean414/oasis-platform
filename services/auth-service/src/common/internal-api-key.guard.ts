import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

// Internal-only guard for machine-to-machine endpoints. Verifies the shared
// x-internal-api-key header. AUTH_INTERNAL_API_KEY wins when set; otherwise
// falls back to EMPLOYEE_INTERNAL_API_KEY so existing deployments keep
// booting unchanged.
@Injectable()
export class InternalApiKeyGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-internal-api-key'];
    const expected =
      this.configService.get<string>('AUTH_INTERNAL_API_KEY') ||
      this.configService.get<string>('EMPLOYEE_INTERNAL_API_KEY');

    if (!apiKey || !expected || apiKey !== expected) {
      throw new UnauthorizedException('Invalid internal API key');
    }
    return true;
  }
}
