import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(configService: ConfigService) {
    // Key from ConfigService (env var → configuration.ts → jwt.accessPublicKey)
    // NOT from filesystem — that was the Docker crash bug
    const publicKey = configService.get<string>('jwt.accessPublicKey');
    if (!publicKey) {
      throw new Error('JWT access public key is not configured in api-gateway');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: publicKey,
      algorithms: ['RS256'],
    });
  }

  async validate(payload: any) {
    if (!payload?.sub || !payload?.sessionId) {
      throw new UnauthorizedException('Malformed token payload');
    }

    // Attached to request.user — available in all controllers via @CurrentUser()
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
      branchId: payload.branchId,
      sessionId: payload.sessionId,
    };
  }
}
