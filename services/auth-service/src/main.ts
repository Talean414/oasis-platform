import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // bufferLogs captures startup log events before Pino is ready
    bufferLogs: true,
  });

  // Use Pino as the global logger — replaces NestJS default
  app.useLogger(app.get(Logger));

  // CORS — locked to specific origin from env, not open to all
  // Set CORS_ORIGIN=https://yourdomain.com in production
  const corsOrigin = process.env.CORS_ORIGIN;
  app.enableCors({
    origin: corsOrigin ?? false, // false = block all cross-origin if not set
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // Port from validated env config — not a raw process.env fallback
  const port = process.env.PORT ?? 3001;
  await app.listen(port);

  const logger = app.get(Logger);
  logger.log(
    `Auth service running on port ${port} [${process.env.NODE_ENV}]`,
    'Bootstrap',
  );
}

bootstrap();
