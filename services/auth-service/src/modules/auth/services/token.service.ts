import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions, JwtVerifyOptions } from '@nestjs/jwt';

export interface AccessTokenPayload {
  sub: string;
  sessionId: string;
  branchId: string;
  role: string;
}

export interface RefreshTokenPayload {
  sub: string;
  sessionId: string;
  branchId: string;
  tokenVersion: number;
}

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  private getKey(configPath: string): string {
    const key = this.configService.get<string>(configPath);
    if (!key) {
      // This is a server misconfiguration, not a user error
      throw new InternalServerErrorException(
        `JWT key missing at config path: ${configPath}`,
      );
    }
    return key;
  }

  async generateAccessToken(payload: AccessTokenPayload): Promise<string> {
    const options: JwtSignOptions = {
      secret: this.getKey('jwt.accessToken.privateKey'),
      expiresIn: this.configService.get<string>('jwt.accessToken.expiresIn') as any,
      algorithm: 'RS256',
    };
    return this.jwtService.signAsync(payload as object, options);
  }

  async generateRefreshToken(payload: RefreshTokenPayload): Promise<string> {
    const options: JwtSignOptions = {
      secret: this.getKey('jwt.refreshToken.privateKey'),
      expiresIn: this.configService.get<string>('jwt.refreshToken.expiresIn') as any,
      algorithm: 'RS256',
    };
    return this.jwtService.signAsync(payload as object, options);
  }

  // Now fully async — consistent with the rest of the service,
  // and errors are caught properly by NestJS exception handling
  async verifyRefreshToken(token: string): Promise<RefreshTokenPayload> {
    const options: JwtVerifyOptions = {
      secret: this.getKey('jwt.refreshToken.publicKey'),
      algorithms: ['RS256'],
    };
    try {
      return await this.jwtService.verifyAsync<RefreshTokenPayload>(
        token,
        options,
      );
    } catch (err: any) {
      if (err?.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Your login has expired. Please log in again.');
      }
      throw new UnauthorizedException('Refresh token is invalid. Please log in again.');
    }
  }
}
