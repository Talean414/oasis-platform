import { Controller, Get, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../modules/auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../modules/auth/guards/jwt-auth.guard';
import { FeatureFlagsService } from './features.service';

@Controller('features')
@UseGuards(JwtAuthGuard)
export class FeaturesController {
  constructor(private readonly flags: FeatureFlagsService) {}

  /** Resolved flags for the caller's branch. The admin and staff apps use this to hide screens. */
  @Get()
  list(@CurrentUser() user: { branchId?: string }) {
    return {
      branchId: user.branchId ?? null,
      flags: this.flags.resolveAll(user.branchId),
    };
  }
}
