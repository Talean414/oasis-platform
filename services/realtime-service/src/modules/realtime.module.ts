import { Module } from '@nestjs/common';
import { RealtimeGateway } from '../gateways/realtime.gateway';
import { HealthController } from './health/health.controller';
import { RealtimeController } from './realtime/realtime.controller';
import { RealtimeService } from './realtime/realtime.service';

@Module({
  controllers: [RealtimeController, HealthController],
  providers: [
    RealtimeService,
    RealtimeGateway,
  ],
  exports: [RealtimeService],
})
export class RealtimeModule {}
