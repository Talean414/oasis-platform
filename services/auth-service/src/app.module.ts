import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { LoggerModule } from 'nestjs-pino';
import configuration from './config/configuration';
import jwtConfig from './config/jwt.config';
import { MetricsModule } from './metrics.module';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    // 1. Config first — everything else depends on it
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration, jwtConfig],
    }),

    // 2. Structured logging via Pino
    // Log level from env so you can bump to 'debug' in prod without redeploying
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        pinoHttp: {
          level: config.get<string>('LOG_LEVEL') ?? 'info',
          transport:
            config.get('NODE_ENV') !== 'production'
              ? { target: 'pino-pretty', options: { singleLine: true } }
              : undefined,
          // In production: plain JSON — collected by your log aggregator (Loki)
          redact: {
            paths: ['req.headers.authorization', 'req.body.password', 'req.body.refreshToken'],
            remove: true,
          },
        },
      }),
    }),

    // 3. Rate limiting
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 10 }]),

    PrismaModule,
    HealthModule,
    AuthModule,
    MetricsModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
