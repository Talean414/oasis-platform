import { Module } from '@nestjs/common';
import { SystemControlController } from './system-control.controller';

@Module({
  controllers: [SystemControlController],
})
export class SystemModule {}
