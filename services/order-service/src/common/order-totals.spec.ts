import { centsToDecimal, subtotalCents, toCents, lineTotalCents } from './order-totals';

describe('order totals in integer cents', () => {
  it('adds 0.1 + 0.2 exactly (floats give 0.30000000000000004)', () => {
    expect(0.1 + 0.2).not.toBe(0.3); // the bug this avoids
    expect(subtotalCents([{ selectedPrice: 0.1, quantity: 1 }, { selectedPrice: 0.2, quantity: 1 }])).toBe(30);
  });

  it('keeps a multi-size basket exact to the cent', () => {
    // 1234.56 × 3 + 999.99 × 2 + 0.07 × 13
    const total = subtotalCents([
      { selectedPrice: '1234.56', quantity: 3 },
      { selectedPrice: '999.99', quantity: 2 },
      { selectedPrice: '0.07', quantity: 13 },
    ]);
    expect(total).toBe(370368 + 199998 + 91);
    expect(centsToDecimal(total)).toBe('5704.57');
  });

  it('converts decimal strings from the database without drift', () => {
    expect(toCents('19.99')).toBe(1999);
    expect(toCents('0.10')).toBe(10);
  });

  it('computes a line total from the unit price', () => {
    expect(lineTotalCents({ selectedPrice: '2500.00', quantity: 2 })).toBe(500000);
  });

  it('formats cents as a 2-decimal string', () => {
    expect(centsToDecimal(5)).toBe('0.05');
    expect(centsToDecimal(120000)).toBe('1200.00');
  });

  it('rejects a non-numeric amount instead of writing NaN', () => {
    expect(() => toCents('abc')).toThrow('Invalid amount');
  });
});
