import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { StringValue } from 'ms';

import { AuditService } from '../../common/audit/audit.service';

import { DevicesService } from '../devices/services/devices.service';
import { SessionsService } from '../sessions/services/sessions.service';
import { UsersService } from '../users/services/users.service';

import { AuthController } from './controllers/auth.controller';
import { InternalController } from '../internal/internal.controller';

import { AuthService } from './services/auth.service';
import { EmployeeClientService } from './services/employee-client.service';
import { PasswordService } from './services/password.service';
import { TokenService } from './services/token.service';

import { JwtAccessStrategy } from './strategies/jwt-access.strategy';

@Module({
  imports: [
    // JwtModule uses ConfigService — no more filesystem key reads
    JwtModule.registerAsync({
      inject: [ConfigService],

      useFactory: (config: ConfigService) => ({
        privateKey:
          config.get<string>(
            'jwt.accessToken.privateKey',
          )!,

        publicKey:
          config.get<string>(
            'jwt.accessToken.publicKey',
          )!,

        signOptions: {
          algorithm: 'RS256',

          expiresIn:
            (
              config.get<StringValue>(
                'jwt.accessToken.expiresIn',
              ) ?? '15m'
            ) as StringValue,
        },
      }),
    }),

    HttpModule.register({
      timeout: 5000,
      maxRedirects: 3,
    }),
  ],

  controllers: [AuthController, InternalController],

  providers: [
    AuthService,
    PasswordService,
    UsersService,
    TokenService,
    DevicesService,
    SessionsService,
    JwtAccessStrategy,
    AuditService,
    EmployeeClientService,
  ],
})
export class AuthModule {}
