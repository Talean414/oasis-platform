import 'reflect-metadata';
import { GUARDS_METADATA } from '@nestjs/common/constants';
import { ROLES_KEY } from '../modules/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../modules/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../modules/auth/guards/roles.guard';
import { FeaturesController } from './features.controller';

describe('FeaturesController authorization metadata', () => {
  it('requires JWT and role guards for management routes', () => {
    expect(Reflect.getMetadata(GUARDS_METADATA, FeaturesController)).toEqual([
      JwtAuthGuard,
      RolesGuard,
    ]);
    expect(
      Reflect.getMetadata(
        ROLES_KEY,
        FeaturesController.prototype.adminSnapshot,
      ),
    ).toEqual(['SUPER_ADMIN']);
    expect(
      Reflect.getMetadata(
        ROLES_KEY,
        FeaturesController.prototype.updateOverride,
      ),
    ).toEqual(['SUPER_ADMIN']);
  });
});
