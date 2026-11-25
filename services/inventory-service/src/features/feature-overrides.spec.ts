import { applyFeatureOverrides } from './feature-overrides';
import { parseFeatureFile, resolveFlag } from './feature-flags';

describe('inventory runtime feature overrides', () => {
  it('merges branch overrides but keeps storefront and payment locks fail-closed', () => {
    const base = parseFeatureFile({
      version: 1,
      flags: {
        'inventory.cogs': { default: false, branches: { boutique: true } },
        'storefront.enabled': { default: false },
        'payments.mpesa_stk': { default: false, branches: { boutique: false } },
      },
    });
    const effective = applyFeatureOverrides(base, {
      version: 1,
      overrides: {
        'inventory.cogs': { branches: { boutique: false, kisii: true } },
        'storefront.enabled': { branches: { boutique: true } },
        'payments.mpesa_stk': { branches: { boutique: true } },
      },
      audit: [],
    });

    expect(resolveFlag(effective, 'inventory.cogs', 'boutique')).toBe(false);
    expect(resolveFlag(effective, 'inventory.cogs', 'kisii')).toBe(true);
    expect(resolveFlag(effective, 'storefront.enabled', 'boutique')).toBe(
      false,
    );
    expect(resolveFlag(effective, 'payments.mpesa_stk', 'boutique')).toBe(
      false,
    );
  });

  it('rejects overrides for flags absent from the tracked base file', () => {
    const base = parseFeatureFile({ version: 1, flags: {} });
    expect(() =>
      applyFeatureOverrides(base, {
        version: 1,
        overrides: { 'unknown.flag': { branches: { boutique: true } } },
        audit: [],
      }),
    ).toThrow('Runtime override refers to unknown feature flag');
  });
});
