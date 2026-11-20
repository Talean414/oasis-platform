import { parseFeatureFile, resolveFlag, ALL_OFF_FILE } from './feature-flags';

describe('feature-flags (inventory-service)', () => {
  const file = parseFeatureFile({
    version: 1,
    flags: {
      'sales.boutique_wholesale_free_pairing': {
        default: false,
        branches: { boutique: true },
      },
      'warehouse.global_ui': { default: true },
    },
  });

  it('resolves the default when no branch override exists', () => {
    expect(resolveFlag(file, 'warehouse.global_ui', 'kisii')).toBe(true);
  });

  it('applies the boutique branch override over the default', () => {
    expect(resolveFlag(file, 'sales.boutique_wholesale_free_pairing', 'boutique')).toBe(true);
    expect(resolveFlag(file, 'sales.boutique_wholesale_free_pairing', 'kisii')).toBe(false);
    expect(resolveFlag(file, 'sales.boutique_wholesale_free_pairing', 'oyugis')).toBe(false);
  });

  it('unknown flags are OFF', () => {
    expect(resolveFlag(file, 'nope.not_a_flag', 'boutique')).toBe(false);
  });

  it('rejects a malformed file', () => {
    expect(() => parseFeatureFile({ version: 2, flags: {} })).toThrow();
    expect(ALL_OFF_FILE.flags).toEqual({});
  });
});
