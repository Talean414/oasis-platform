import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../modules/auth/decorators/current-user.decorator';
import { Roles } from '../modules/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../modules/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../modules/auth/guards/roles.guard';
import { FeatureFlagsService } from './features.service';

interface FeatureActor {
  userId: string;
  email?: string | null;
  branchId?: string | null;
}

@Controller('features')
@UseGuards(JwtAuthGuard, RolesGuard)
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

  /** Full flag inventory and recent change history; Super Admin only. */
  @Get('manage')
  @Roles('SUPER_ADMIN')
  adminSnapshot() {
    return this.flags.getAdminSnapshot();
  }

  /** Set a branch override, or pass null to inherit from the base config. */
  @Patch('manage/:key/:branchId')
  @Roles('SUPER_ADMIN')
  updateOverride(
    @Param('key') key: string,
    @Param('branchId') branchId: string,
    @Body() body: { enabled?: unknown },
    @CurrentUser() user: FeatureActor,
  ) {
    if (!body || !Object.prototype.hasOwnProperty.call(body, 'enabled')) {
      throw new BadRequestException(
        'enabled is required (boolean or null to inherit)',
      );
    }
    if (body.enabled !== null && typeof body.enabled !== 'boolean') {
      throw new BadRequestException(
        'enabled must be true, false, or null to inherit',
      );
    }
    return this.flags.updateBranchOverride(
      key,
      branchId,
      body.enabled,
      user.userId,
      user.email ?? null,
      user.branchId ?? null,
    );
  }
}
