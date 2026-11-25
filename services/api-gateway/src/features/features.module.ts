import { Global, Module } from '@nestjs/common';
import { FeaturesController } from './features.controller';
import { FeatureGuard } from './feature.guard';
import { FeatureFlagsService } from './features.service';

@Global()
@Module({
  controllers: [FeaturesController],
  providers: [FeatureFlagsService, FeatureGuard],
  exports: [FeatureFlagsService, FeatureGuard],
})
export class FeaturesModule {}
