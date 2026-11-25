import { OrderStatus } from '@oasis/prisma-order';
import { canTransition, transitionRefusedMessage } from './order-status';

describe('order status transitions', () => {
  it('lets a pending order be approved, held, rejected or cancelled', () => {
    expect(canTransition(OrderStatus.PENDING, OrderStatus.APPROVED)).toBe(true);
    expect(canTransition(OrderStatus.PENDING, OrderStatus.ON_HOLD)).toBe(true);
    expect(canTransition(OrderStatus.PENDING, OrderStatus.REJECTED)).toBe(true);
    expect(canTransition(OrderStatus.PENDING, OrderStatus.CANCELLED)).toBe(true);
  });

  it('lets a held order be resumed or decided', () => {
    expect(canTransition(OrderStatus.ON_HOLD, OrderStatus.PENDING)).toBe(true);
    expect(canTransition(OrderStatus.ON_HOLD, OrderStatus.APPROVED)).toBe(true);
    expect(canTransition(OrderStatus.ON_HOLD, OrderStatus.REJECTED)).toBe(true);
  });

  it('never lets an approved order be rejected (its stock is already sold)', () => {
    expect(canTransition(OrderStatus.APPROVED, OrderStatus.REJECTED)).toBe(false);
    expect(canTransition(OrderStatus.APPROVED, OrderStatus.CANCELLED)).toBe(false);
    expect(canTransition(OrderStatus.APPROVED, OrderStatus.PENDING)).toBe(false);
  });

  it('never lets a rejected order be approved later (would re-take stock)', () => {
    expect(canTransition(OrderStatus.REJECTED, OrderStatus.APPROVED)).toBe(false);
    expect(canTransition(OrderStatus.REJECTED, OrderStatus.PENDING)).toBe(false);
  });

  it('treats rejected, cancelled and completed as final', () => {
    for (const from of [OrderStatus.REJECTED, OrderStatus.CANCELLED, OrderStatus.COMPLETED]) {
      for (const to of Object.values(OrderStatus)) {
        expect(canTransition(from, to)).toBe(false);
      }
    }
  });

  it('refuses a no-op change such as approving an approved order', () => {
    expect(canTransition(OrderStatus.APPROVED, OrderStatus.APPROVED)).toBe(false);
    expect(canTransition(OrderStatus.PENDING, OrderStatus.PENDING)).toBe(false);
  });

  it('explains a refusal in plain words for staff', () => {
    expect(transitionRefusedMessage(OrderStatus.APPROVED, OrderStatus.REJECTED)).toBe(
      'This order is APPROVED. It cannot be changed to REJECTED.',
    );
    expect(transitionRefusedMessage(OrderStatus.REJECTED, OrderStatus.APPROVED)).toBe(
      'This order is already REJECTED and can no longer be changed.',
    );
  });
});
