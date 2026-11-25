import { centsToDecimal } from './order-totals';

// Supermarket-style cash tender.
//
// The customer hands over an amount. Only what is still owed is applied to the
// order; any excess is change. Example: total 2200.
//   tender 1000 -> applied 1000, change 0,    balance 1200
//   tender 2500 -> applied 1200, change 1300, balance 0
// Everything is integer cents, so there is no rounding drift.

const AMOUNT_PATTERN = /^\d+(\.\d{1,2})?$/;

/**
 * Parses a KES amount typed in the employee app at the point of sale ("1000", "1000.5", "1000.50") into
 * integer cents. Anything else is rejected rather than guessed at.
 */
export function parseKesToCents(input: string): number {
  if (typeof input !== 'string' || !AMOUNT_PATTERN.test(input.trim())) {
    throw new Error('Enter an amount in KES, for example 1000 or 1000.50');
  }
  const [whole, fraction = ''] = input.trim().split('.');
  const cents = Number(whole) * 100 + Number((fraction + '00').slice(0, 2));
  if (!Number.isSafeInteger(cents) || cents <= 0) {
    throw new Error('The amount tendered must be more than zero');
  }
  return cents;
}

export interface CashTenderResult {
  appliedCents: number;
  changeCents: number;
  balanceAfterCents: number;
}

/**
 * Applies a cash tender against the balance still owed on an order.
 * Callers must check that a balance remains before calling.
 */
export function applyCashTender(params: {
  totalCents: number;
  paidCents: number;
  tenderedCents: number;
}): CashTenderResult {
  const { totalCents, paidCents, tenderedCents } = params;
  const balanceCents = totalCents - paidCents;
  if (balanceCents <= 0) {
    throw new Error('This order is already fully paid');
  }
  if (!Number.isInteger(tenderedCents) || tenderedCents <= 0) {
    throw new Error('The amount tendered must be more than zero');
  }
  const appliedCents = Math.min(tenderedCents, balanceCents);
  return {
    appliedCents,
    changeCents: tenderedCents - appliedCents,
    balanceAfterCents: balanceCents - appliedCents,
  };
}

/** Amount shown in the employee app and on receipts, as a 2-decimal KES string. */
export function balanceDueDecimal(totalCents: number, paidCents: number): string {
  return centsToDecimal(Math.max(totalCents - paidCents, 0));
}
