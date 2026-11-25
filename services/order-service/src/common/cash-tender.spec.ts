import { applyCashTender, balanceDueDecimal, parseKesToCents } from './cash-tender';

describe('parseKesToCents', () => {
  it.each([
    ['1000', 100000],
    ['1000.5', 100050],
    ['1000.50', 100050],
    ['0.01', 1],
    ['  2200 ', 220000],
  ])('reads %s as %i cents', (input, cents) => {
    expect(parseKesToCents(input)).toBe(cents);
  });

  it.each(['', 'abc', '-5', '10.505', '1,000', '1e3', '0', '0.00'])(
    'rejects %j',
    (input) => {
      expect(() => parseKesToCents(input)).toThrow();
    },
  );
});

describe('applyCashTender', () => {
  it('applies a partial cash payment and leaves the balance (2200, tender 1000)', () => {
    expect(
      applyCashTender({ totalCents: 220000, paidCents: 0, tenderedCents: 100000 }),
    ).toEqual({ appliedCents: 100000, changeCents: 0, balanceAfterCents: 120000 });
  });

  it('gives change when the tender exceeds the balance (balance 1200, tender 2500)', () => {
    expect(
      applyCashTender({ totalCents: 220000, paidCents: 100000, tenderedCents: 250000 }),
    ).toEqual({ appliedCents: 120000, changeCents: 130000, balanceAfterCents: 0 });
  });

  it('gives no change on an exact tender', () => {
    expect(
      applyCashTender({ totalCents: 220000, paidCents: 100000, tenderedCents: 120000 }),
    ).toEqual({ appliedCents: 120000, changeCents: 0, balanceAfterCents: 0 });
  });

  it('refuses a tender on an order that is already fully paid', () => {
    expect(() =>
      applyCashTender({ totalCents: 220000, paidCents: 220000, tenderedCents: 100 }),
    ).toThrow('already fully paid');
  });

  it('refuses a zero or fractional-cent tender', () => {
    expect(() =>
      applyCashTender({ totalCents: 220000, paidCents: 0, tenderedCents: 0 }),
    ).toThrow();
    expect(() =>
      applyCashTender({ totalCents: 220000, paidCents: 0, tenderedCents: 10.5 }),
    ).toThrow();
  });
});

describe('balanceDueDecimal', () => {
  it('formats the remaining balance and never goes negative', () => {
    expect(balanceDueDecimal(220000, 100000)).toBe('1200.00');
    expect(balanceDueDecimal(220000, 250000)).toBe('0.00');
  });
});
