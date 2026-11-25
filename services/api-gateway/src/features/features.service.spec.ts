import { ForbiddenException } from '@nestjs/common';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { FeatureFlagsService } from './features.service';

describe('FeatureFlagsService runtime overrides', () => {
  let root: string;
  let originalFeaturesFile: string | undefined;
  let originalOverridesFile: string | undefined;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'oasis-feature-flags-'));
    originalFeaturesFile = process.env.FEATURES_FILE;
    originalOverridesFile = process.env.FEATURE_OVERRIDES_FILE;
    process.env.FEATURES_FILE = join(root, 'features.json');
    process.env.FEATURE_OVERRIDES_FILE = join(root, 'overrides.json');
    writeFileSync(
      process.env.FEATURES_FILE,
      JSON.stringify({
        version: 1,
        flags: {
          'pos.discounts': { default: false, branches: { boutique: true } },
          'storefront.enabled': { default: false },
          'payments.mpesa_stk': {
            default: false,
            branches: { boutique: true },
          },
        },
      }),
    );
  });

  afterEach(() => {
    if (originalFeaturesFile === undefined) delete process.env.FEATURES_FILE;
    else process.env.FEATURES_FILE = originalFeaturesFile;
    if (originalOverridesFile === undefined)
      delete process.env.FEATURE_OVERRIDES_FILE;
    else process.env.FEATURE_OVERRIDES_FILE = originalOverridesFile;
    rmSync(root, { recursive: true, force: true });
  });

  it('writes branch overrides atomically and records an actor audit event', () => {
    const service = new FeatureFlagsService();
    const snapshot = service.updateBranchOverride(
      'pos.discounts',
      'boutique',
      false,
      'user-123',
      'admin@example.test',
      'boutique',
    );
    const persisted = JSON.parse(
      readFileSync(process.env.FEATURE_OVERRIDES_FILE!, 'utf8'),
    );

    expect(service.isEnabled('pos.discounts', 'boutique')).toBe(false);
    expect(persisted.overrides['pos.discounts'].branches.boutique).toBe(false);
    expect(persisted.audit).toHaveLength(1);
    expect(persisted.audit[0]).toMatchObject({
      actorUserId: 'user-123',
      actorEmail: 'admin@example.test',
      actorBranchId: 'boutique',
      flagKey: 'pos.discounts',
      branchId: 'boutique',
      previousEnabled: true,
      nextEnabled: false,
    });
    expect(snapshot.audit[0].actorUserId).toBe('user-123');
  });

  it('allows inheritance by deleting only the target runtime override', () => {
    const service = new FeatureFlagsService();
    service.updateBranchOverride(
      'pos.discounts',
      'boutique',
      false,
      'user-123',
      'admin@example.test',
      null,
    );
    service.updateBranchOverride(
      'pos.discounts',
      'boutique',
      null,
      'user-123',
      'admin@example.test',
      null,
    );

    expect(service.isEnabled('pos.discounts', 'boutique')).toBe(true);
    const persisted = JSON.parse(
      readFileSync(process.env.FEATURE_OVERRIDES_FILE!, 'utf8'),
    );
    expect(persisted.overrides).toEqual({});
    expect(persisted.audit).toHaveLength(2);
  });

  it('keeps storefront and online payment flags off despite stale enabled runtime overrides', () => {
    writeFileSync(
      process.env.FEATURE_OVERRIDES_FILE!,
      JSON.stringify({
        version: 1,
        overrides: {
          'storefront.enabled': { branches: { boutique: true } },
          'payments.mpesa_stk': { branches: { boutique: true } },
        },
        audit: [],
      }),
    );
    const service = new FeatureFlagsService();
    expect(service.isEnabled('storefront.enabled', 'boutique')).toBe(false);
    expect(service.isEnabled('payments.mpesa_stk', 'boutique')).toBe(false);
    expect(() =>
      service.updateBranchOverride(
        'storefront.enabled',
        'boutique',
        true,
        'user-123',
        'admin@example.test',
        null,
      ),
    ).toThrow(ForbiddenException);
    expect(() =>
      service.updateBranchOverride(
        'payments.mpesa_stk',
        'boutique',
        true,
        'user-123',
        'admin@example.test',
        null,
      ),
    ).toThrow(ForbiddenException);
  });

  it('rejects enabling flags outside the boutique launch branch', () => {
    const service = new FeatureFlagsService();
    expect(() =>
      service.updateBranchOverride(
        'pos.discounts',
        'kisii',
        true,
        'user-123',
        'admin@example.test',
        null,
      ),
    ).toThrow(ForbiddenException);
  });

  it('rejects unknown flags and branches', () => {
    const service = new FeatureFlagsService();
    expect(() =>
      service.updateBranchOverride(
        'missing.flag',
        'boutique',
        false,
        'user-123',
        'admin@example.test',
        null,
      ),
    ).toThrow('Unknown feature flag');
    expect(() =>
      service.updateBranchOverride(
        'pos.discounts',
        'unknown',
        false,
        'user-123',
        'admin@example.test',
        null,
      ),
    ).toThrow('Unknown branch');
  });
});
