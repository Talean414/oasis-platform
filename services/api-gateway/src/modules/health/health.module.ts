import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { SystemHealthController } from './system-health.controller';

@Module({
  imports: [HttpModule],
  controllers: [HealthController, SystemHealthController],
})
export class HealthModule {}
