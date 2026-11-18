// Money is handled in integer cents so that sums never drift. Floating-point
// addition of prices such as 0.1 + 0.2 gives 0.30000000000000004, and those
// errors add up over a basket. The database stores Decimal(12,2).

/** Converts a KES amount (number or decimal string) to integer cents. */
export function toCents(amount: number | string): number {
  const cents = Math.round(Number(amount) * 100);
  if (!Number.isFinite(cents)) {
    throw new Error(`Invalid amount: ${amount}`);
  }
  return cents;
}

/** Formats integer cents as a 2-decimal string for a Decimal(12,2) column. */
export function centsToDecimal(cents: number): string {
  return (cents / 100).toFixed(2);
}

export interface PricedLine {
  selectedPrice: number | string;
  quantity: number;
}

/** Total in cents for one line: unit price × quantity, exact. */
export function lineTotalCents(line: PricedLine): number {
  return toCents(line.selectedPrice) * line.quantity;
}

/** Subtotal in cents for a basket, exact. */
export function subtotalCents(lines: readonly PricedLine[]): number {
  return lines.reduce((sum, line) => sum + lineTotalCents(line), 0);
}
