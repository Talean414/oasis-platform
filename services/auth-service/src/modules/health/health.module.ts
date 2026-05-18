import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { HealthController } from './health.controller';

@Module({
  imports: [PrismaModule], // explicit — not relying on @Global() magic
  controllers: [HealthController],
})
export class HealthModule {}
