import { Module } from '@nestjs/common';

import { PackagingController } from './controllers/packaging.controller';

import { PackagingService } from './services/packaging.service';

@Module({
  controllers: [PackagingController],

  providers: [PackagingService],

  exports: [PackagingService],
})
export class PackagingModule {}
