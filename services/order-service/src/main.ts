import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true, rawBody: true });

  app.useLogger(app.get(Logger));

  // Internal service — no CORS needed (only called by gateway or other services)
  app.setGlobalPrefix('api');

  // Enforce all DTOs — without this, class-validator decorators do nothing
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const port = process.env.PORT ?? 3004;
  await app.listen(port);

  const logger = app.get(Logger);
  logger.log(
    `Order service running on port ${port} [${process.env.NODE_ENV}]`,
    'Bootstrap',
  );
}

bootstrap();
