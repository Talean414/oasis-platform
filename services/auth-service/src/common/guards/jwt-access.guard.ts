import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAccessGuard extends AuthGuard('jwt-access') {
  // Override handleRequest so JWT errors become clean 401s with
  // a consistent message, not raw Passport exceptions leaking internals.
  handleRequest<TUser = any>(
    err: any,
    user: TUser,
    info: any,
  ): TUser {
    if (err || !user) {
      throw new UnauthorizedException(
        info?.message ?? 'Invalid or expired token',
      );
    }
    return user;
  }

  // Required for async guards in NestJS
  canActivate(context: ExecutionContext) {
    return super.canActivate(context);
  }
}
