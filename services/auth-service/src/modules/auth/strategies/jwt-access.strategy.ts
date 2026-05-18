import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import {
  ExtractJwt,
  Strategy,
  StrategyOptions,
} from 'passport-jwt';

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(
  Strategy,
  'jwt-access',
) {
  constructor(configService: ConfigService) {
    const publicKey = configService.get<string>(
      'jwt.accessToken.publicKey',
    );

    if (!publicKey) {
      throw new Error(
        'JWT access public key is not configured',
      );
    }

    const options: StrategyOptions = {
      jwtFromRequest:
        ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: publicKey,
      algorithms: ['RS256'],
    };

    super(options);
  }

  async validate(payload: any) {
    if (!payload?.sub || !payload?.sessionId) {
      throw new UnauthorizedException(
        'Malformed token payload',
      );
    }

    return {
      userId: payload.sub,
      sessionId: payload.sessionId,
      branchId: payload.branchId,
      role: payload.role,
    };
  }
}
