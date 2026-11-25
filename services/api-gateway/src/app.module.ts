import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { LoggerModule } from 'nestjs-pino';
import configuration from './config/configuration';
import { MetricsModule } from './metrics.module';
import { AuthModule } from './modules/auth/auth.module';
import { FeaturesModule } from './features/features.module';
import { GatewayModule } from './modules/gateway/gateway.module';
import { HealthModule } from './modules/health/health.module';
import { SystemModule } from './modules/system/system.module';

@Module({
  imports: [
    // 1. Config first — everything reads from this
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),

    // 2. Structured logging
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        pinoHttp: {
          level: config.get<string>('logLevel') ?? 'info',
          transport:
            config.get('NODE_ENV') !== 'production'
              ? { target: 'pino-pretty', options: { singleLine: true } }
              : undefined,
          redact: {
            paths: [
              'req.headers.authorization',
              'req.body.password',
              'req.body.refreshToken',
              'req.body.proof',
            ],
            remove: true,
          },
        },
      }),
    }),

    // 3. Global rate limiting
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 60 }]),

    FeaturesModule,
    AuthModule,
    GatewayModule,
    HealthModule,
    SystemModule,
    MetricsModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
