import { ExecutionContext, NotFoundException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { FeatureGuard } from './feature.guard';
import { FeatureFlagsService } from './features.service';

class Handler {}

function ctx(branchId: string | undefined): ExecutionContext {
  return {
    getHandler: () => Handler.prototype.constructor,
    getClass: () => Handler,
    switchToHttp: () => ({
      getRequest: () => ({ user: branchId ? { branchId } : undefined }),
    }),
  } as unknown as ExecutionContext;
}

describe('FeatureGuard', () => {
  const flags = {
    isEnabled: jest.fn(
      (key: string, branchId?: string) =>
        key === 'pos.checkout' && branchId === 'boutique',
    ),
  } as unknown as FeatureFlagsService;

  const guardFor = (key: string | undefined) => {
    const reflector = {
      getAllAndOverride: jest.fn(() => key),
    } as unknown as Reflector;
    return new FeatureGuard(reflector, flags);
  };

  it('allows routes that have no feature requirement', () => {
    expect(guardFor(undefined).canActivate(ctx('kisii'))).toBe(true);
  });

  it('allows the request when the feature is ON for the branch', () => {
    expect(guardFor('pos.checkout').canActivate(ctx('boutique'))).toBe(true);
  });

  it('returns 404 FEATURE_DISABLED when the feature is OFF for the branch', () => {
    let thrown: unknown;
    try {
      guardFor('pos.checkout').canActivate(ctx('kisii'));
    } catch (e) {
      thrown = e;
    }
    expect(thrown).toBeInstanceOf(NotFoundException);
    expect((thrown as NotFoundException).getResponse()).toMatchObject({
      statusCode: 404,
      error: 'FEATURE_DISABLED',
      feature: 'pos.checkout',
    });
  });
});
