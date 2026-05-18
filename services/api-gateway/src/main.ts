import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  // Pino as global logger
  app.useLogger(app.get(Logger));

  // CORS — locked to env-configured origin, not open to all
  const corsOrigin = process.env.CORS_ORIGIN;
  app.enableCors({
    origin: corsOrigin ?? false,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Global prefix — all routes become /api/...
  // GatewayController uses @Controller() with no prefix to avoid /api/api/
  app.setGlobalPrefix('api');

  // Validate and strip all incoming request bodies
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const port = process.env.PORT ?? 3000;
  await app.listen(port, '0.0.0.0');

  const logger = app.get(Logger);
  logger.log(
    `API Gateway running on port ${port} [${process.env.NODE_ENV}]`,
    'Bootstrap',
  );
}

bootstrap();
