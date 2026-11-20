import { OrderStatus } from '@oasis/prisma-order';

// Allowed order status changes. Anything not listed is refused.
//
// Terminal states can't change. This matters for stock: once an order is
// APPROVED its reservations are consumed, and once it is REJECTED or
// CANCELLED its stock is back on the shelf. Reopening either would double-
// count stock.
export const ORDER_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  [OrderStatus.PENDING]: [
    OrderStatus.APPROVED,
    OrderStatus.ON_HOLD,
    OrderStatus.REJECTED,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.ON_HOLD]: [
    OrderStatus.PENDING,
    OrderStatus.APPROVED,
    OrderStatus.REJECTED,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.APPROVED]: [OrderStatus.COMPLETED],
  [OrderStatus.REJECTED]: [],
  [OrderStatus.CANCELLED]: [],
  [OrderStatus.COMPLETED]: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return ORDER_TRANSITIONS[from].includes(to);
}

/** Message shown to staff when a change is refused. Says what happened. */
export function transitionRefusedMessage(from: OrderStatus, to: OrderStatus): string {
  if (ORDER_TRANSITIONS[from].length === 0) {
    return `This order is already ${from} and can no longer be changed.`;
  }
  return `This order is ${from}. It cannot be changed to ${to}.`;
}

/** Approval reason written when a sale auto-completes on full payment. KEPT FOR COMPATIBILITY — historical audit rows store this exact text (the business has no till hardware; read 'till' as the point of sale). The audit uses it to tell automatic completions from manual approvals. */
export const SALE_COMPLETED_REASON = 'Sale completed on full payment at the till';

/** Approval-trail reason when stock has moved and the sale is complete. */
export const SALE_COMPLETE_REASON = 'Stock moved; sale complete';
