import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  app.useLogger(app.get(Logger));

  // HTTP routes get the /api prefix — WebSocket routes are unaffected
  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const port = process.env.PORT ?? 3006;
  await app.listen(port);

  const logger = app.get(Logger);
  logger.log(
    `Realtime service running on port ${port} [${process.env.NODE_ENV}]`,
    'Bootstrap',
  );
}

bootstrap();
