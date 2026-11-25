import {
  ALL_OFF_FILE,
  parseFeatureFile,
  resolveAllFlags,
  resolveFlag,
} from './feature-flags';

const file = parseFeatureFile({
  version: 1,
  flags: {
    'pos.checkout': { default: false, branches: { boutique: true } },
    'branches.multi_branch_ui': { default: false },
    'payments.mpesa_stk': { default: true, branches: { kisii: false } },
  },
});

describe('resolveFlag', () => {
  it('uses the branch override when one exists', () => {
    expect(resolveFlag(file, 'pos.checkout', 'boutique')).toBe(true);
  });

  it('falls back to the default for other branches', () => {
    expect(resolveFlag(file, 'pos.checkout', 'kisii')).toBe(false);
  });

  it('falls back to the default when there is no branch', () => {
    expect(resolveFlag(file, 'pos.checkout')).toBe(false);
  });

  it('lets a branch turn OFF a flag that is ON by default', () => {
    expect(resolveFlag(file, 'payments.mpesa_stk', 'kisii')).toBe(false);
    expect(resolveFlag(file, 'payments.mpesa_stk', 'boutique')).toBe(true);
  });

  it('treats unknown flags as OFF', () => {
    expect(resolveFlag(file, 'does.not_exist', 'boutique')).toBe(false);
  });

  it('keeps every flag OFF when no file has loaded', () => {
    expect(resolveFlag(ALL_OFF_FILE, 'pos.checkout', 'boutique')).toBe(false);
  });
});

describe('resolveAllFlags', () => {
  it('returns sorted keys resolved for the given branch', () => {
    expect(resolveAllFlags(file, 'boutique')).toEqual({
      'branches.multi_branch_ui': false,
      'payments.mpesa_stk': true,
      'pos.checkout': true,
    });
  });
});

describe('parseFeatureFile', () => {
  it('rejects a flag key that is not area.name', () => {
    expect(() =>
      parseFeatureFile({
        version: 1,
        flags: { checkout: { default: true } },
      }),
    ).toThrow();
  });

  it('rejects a non-boolean default', () => {
    expect(() =>
      parseFeatureFile({
        version: 1,
        flags: { 'pos.checkout': { default: 'yes' } },
      }),
    ).toThrow();
  });

  it('rejects an unsupported version', () => {
    expect(() => parseFeatureFile({ version: 2, flags: {} })).toThrow();
  });

  it('accepts the shipped config/features.json', () => {
    const shipped = JSON.parse(
      require('fs').readFileSync(
        require('path').resolve(__dirname, '../../../../config/features.json'),
        'utf8',
      ),
    );
    expect(() => parseFeatureFile(shipped)).not.toThrow();
  });
});
