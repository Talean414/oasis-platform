import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { REQUIRE_FEATURE_KEY } from './feature.decorator';
import { FeatureFlagsService } from './features.service';

@Injectable()
export class FeatureGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly flags: FeatureFlagsService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const key = this.reflector.getAllAndOverride<string | undefined>(
      REQUIRE_FEATURE_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!key) return true;

    const req = context.switchToHttp().getRequest();
    if (this.flags.isEnabled(key, req.user?.branchId)) return true;

    // Same shape as an unknown route, plus a stable code the admin app can match on.
    throw new NotFoundException({
      statusCode: 404,
      error: 'FEATURE_DISABLED',
      feature: key,
      message: 'This feature is not enabled for your branch',
    });
  }
}
