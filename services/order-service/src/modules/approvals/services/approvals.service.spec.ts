import { ConflictException, ForbiddenException } from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { ApprovalsService } from './approvals.service';

function build(orderStatus: OrderStatus, opts: { claimCount?: number; reservations?: string[] } = {}) {
  const order = {
    id: 'order-1',
    branchId: 'boutique',
    employeeId: 'emp-1',
    status: orderStatus,
    reservationReference: JSON.stringify(opts.reservations ?? ['res-1', 'res-2']),
  };
  const prisma = {
    order: {
      findUnique: jest.fn().mockResolvedValue(order),
      updateMany: jest.fn().mockResolvedValue({ count: opts.claimCount ?? 1 }),
      findUniqueOrThrow: jest.fn().mockResolvedValue({ ...order, items: [] }),
    },
    orderApproval: { create: jest.fn().mockResolvedValue({}) },
  };
  const inventory = {
    completeReservation: jest.fn().mockResolvedValue({}),
    releaseReservation: jest.fn().mockResolvedValue({}),
  };
  const realtime = { emitOrderStatusUpdate: jest.fn().mockResolvedValue({}) };
  const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };

  const svc = new ApprovalsService(
    logger as any,
    prisma as any,
    inventory as any,
    realtime as any,
  );
  return { svc, prisma, inventory };
}

const decide = (status: OrderStatus, extra: Record<string, unknown> = {}) => ({
  status,
  approvedBy: 'mgr-1',
  requestingUserRole: 'BRANCH_ADMIN',
  requestingUserBranchId: 'boutique',
  ...extra,
}) as any;

describe('ApprovalsService.updateOrderStatus', () => {
  it('refuses to reject an approved order, and touches no stock or status', async () => {
    const { svc, prisma, inventory } = build(OrderStatus.APPROVED);

    await expect(svc.updateOrderStatus('order-1', decide(OrderStatus.REJECTED))).rejects.toBeInstanceOf(
      ConflictException,
    );
    await expect(svc.updateOrderStatus('order-1', decide(OrderStatus.REJECTED))).rejects.toThrow(
      'This order is APPROVED. It cannot be changed to REJECTED.',
    );
    expect(prisma.order.updateMany).not.toHaveBeenCalled();
    expect(inventory.releaseReservation).not.toHaveBeenCalled();
  });

  it('refuses to approve a rejected order, so stock is not taken twice', async () => {
    const { svc, prisma, inventory } = build(OrderStatus.REJECTED);

    await expect(svc.updateOrderStatus('order-1', decide(OrderStatus.APPROVED))).rejects.toThrow(
      'This order is already REJECTED and can no longer be changed.',
    );
    expect(inventory.completeReservation).not.toHaveBeenCalled();
    expect(prisma.order.updateMany).not.toHaveBeenCalled();
  });

  it('approves a pending order: claims it, consumes each reservation, records history', async () => {
    const { svc, prisma, inventory } = build(OrderStatus.PENDING);

    await svc.updateOrderStatus('order-1', decide(OrderStatus.APPROVED));

    expect(prisma.order.updateMany).toHaveBeenCalledWith({
      where: { id: 'order-1', status: OrderStatus.PENDING },
      data: { status: OrderStatus.APPROVED },
    });
    expect(inventory.completeReservation.mock.calls).toEqual([['res-1'], ['res-2']]);
    expect(prisma.orderApproval.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        previousStatus: OrderStatus.PENDING,
        newStatus: OrderStatus.APPROVED,
      }),
    });
  });

  it('rejects a pending order: releases each reservation (stock goes back)', async () => {
    const { svc, inventory } = build(OrderStatus.PENDING);

    await svc.updateOrderStatus('order-1', decide(OrderStatus.REJECTED, { reason: 'size sold out' }));

    expect(inventory.releaseReservation.mock.calls).toEqual([['res-1'], ['res-2']]);
    expect(inventory.completeReservation).not.toHaveBeenCalled();
  });

  it('holds an order without moving any stock', async () => {
    const { svc, inventory } = build(OrderStatus.PENDING);

    await svc.updateOrderStatus('order-1', decide(OrderStatus.ON_HOLD));

    expect(inventory.completeReservation).not.toHaveBeenCalled();
    expect(inventory.releaseReservation).not.toHaveBeenCalled();
  });

  it('gives a clear message when two admins act at the same moment', async () => {
    const { svc, inventory, prisma } = build(OrderStatus.PENDING, { claimCount: 0 });

    await expect(svc.updateOrderStatus('order-1', decide(OrderStatus.APPROVED))).rejects.toThrow(
      'This order was just changed by someone else. Refresh and try again.',
    );
    expect(inventory.completeReservation).not.toHaveBeenCalled();
    expect(prisma.orderApproval.create).not.toHaveBeenCalled();
  });

  it('restores the status and records no history when stock cannot move', async () => {
    const { svc, inventory, prisma } = build(OrderStatus.PENDING);
    inventory.completeReservation
      .mockResolvedValueOnce({})
      .mockRejectedValueOnce(new Error('inventory down'));

    await expect(svc.updateOrderStatus('order-1', decide(OrderStatus.APPROVED))).rejects.toThrow(
      'inventory down',
    );

    // second updateMany is the revert, back to PENDING
    expect(prisma.order.updateMany).toHaveBeenLastCalledWith({
      where: { id: 'order-1', status: OrderStatus.APPROVED },
      data: { status: OrderStatus.PENDING },
    });
    expect(prisma.orderApproval.create).not.toHaveBeenCalled();
  });

  it('refuses a branch admin acting on another branch, before any change', async () => {
    const { svc, prisma } = build(OrderStatus.PENDING);

    await expect(
      svc.updateOrderStatus('order-1', decide(OrderStatus.APPROVED, { requestingUserBranchId: 'kisii' })),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(prisma.order.updateMany).not.toHaveBeenCalled();
  });
});
