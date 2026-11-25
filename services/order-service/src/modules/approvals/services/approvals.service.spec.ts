import { ConflictException, ForbiddenException } from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { ApprovalsService } from './approvals.service';

function build(
  orderStatus: OrderStatus,
  opts: { claimCount?: number; reservations?: string[]; paid?: string; total?: string } = {},
) {
  const order = {
    id: 'order-1',
    branchId: 'boutique',
    employeeId: 'emp-1',
    status: orderStatus,
    mpesaStkStatus: null,
    total: opts.total ?? '0',
    reservationReference: JSON.stringify(opts.reservations ?? ['res-1', 'res-2']),
  };
  const prisma: any = {
    order: {
      findUnique: jest.fn().mockResolvedValue(order),
      updateMany: jest.fn().mockResolvedValue({ count: opts.claimCount ?? 1 }),
      findUniqueOrThrow: jest.fn().mockResolvedValue({ ...order, items: [] }),
    },
    orderPayment: {
      aggregate: jest.fn().mockResolvedValue({ _sum: { amountApplied: opts.paid ?? null } }),
    },
    orderApproval: { create: jest.fn().mockResolvedValue({}) },
  };
  prisma.$transaction = jest.fn((fn: (tx: unknown) => unknown) => fn(prisma));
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
  reason: 'test reason',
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

describe('ApprovalsService payment gate (S4)', () => {
  it('refuses to approve while a balance remains, and touches no status or stock', async () => {
    const { svc, prisma, inventory } = build(OrderStatus.PENDING, {
      total: '2200.00',
      paid: '1000.00',
      reservations: ['res-1'],
    });

    await expect(
      svc.updateOrderStatus('order-1', decide(OrderStatus.APPROVED)),
    ).rejects.toThrow('Balance due: 1200.00 KES');

    expect(prisma.order.updateMany).not.toHaveBeenCalled();
    expect(inventory.completeReservation).not.toHaveBeenCalled();
  });

  it('approves once the order is paid in full', async () => {
    const { svc, prisma, inventory } = build(OrderStatus.PENDING, {
      total: '2200.00',
      paid: '2200.00',
      reservations: ['res-1'],
    });

    await svc.updateOrderStatus('order-1', decide(OrderStatus.APPROVED));

    expect(prisma.order.updateMany).toHaveBeenCalledWith({
      where: { id: 'order-1', status: OrderStatus.PENDING },
      data: { status: OrderStatus.APPROVED },
    });
    expect(inventory.completeReservation).toHaveBeenCalledWith('res-1');
  });

  it('refuses to reject or cancel once cash has been taken, since refunds are not built yet', async () => {
    const { svc, prisma } = build(OrderStatus.PENDING, { total: '2200.00', paid: '1000.00' });

    await expect(
      svc.updateOrderStatus('order-1', decide(OrderStatus.REJECTED)),
    ).rejects.toThrow('Refunds are not available yet');
    await expect(
      svc.updateOrderStatus('order-1', decide(OrderStatus.CANCELLED)),
    ).rejects.toThrow('cannot be cancelled');

    expect(prisma.order.updateMany).not.toHaveBeenCalled();
  });
});

describe('ApprovalsService — admin-only voids and approvals', () => {
  it.each([
    ['approve', OrderStatus.APPROVED],
    ['reject', OrderStatus.REJECTED],
    ['cancel', OrderStatus.CANCELLED],
  ])('refuses an employee trying to %s an order, and touches nothing', async (_name, status) => {
    const { svc, prisma, inventory } = build(OrderStatus.PENDING, { total: '500.00', reservations: ['res-1'] });
    await expect(
      svc.updateOrderStatus('order-1', decide(status, { requestingUserRole: 'EMPLOYEE' })),
    ).rejects.toThrow('Only a branch admin');
    expect(prisma.order.updateMany).not.toHaveBeenCalled();
    expect(inventory.releaseReservation).not.toHaveBeenCalled();
  });

  it('refuses a void with no reason', async () => {
    const { svc, prisma } = build(OrderStatus.PENDING, { total: '500.00', reservations: ['res-1'] });
    await expect(
      svc.updateOrderStatus('order-1', decide(OrderStatus.REJECTED, { reason: '   ' })),
    ).rejects.toThrow('A reason is required to void an order.');
    expect(prisma.order.updateMany).not.toHaveBeenCalled();
  });

  it('lets a branch admin void an unpaid order with a reason', async () => {
    const { svc, inventory } = build(OrderStatus.PENDING, { total: '500.00', reservations: ['res-1'] });
    await svc.updateOrderStatus(
      'order-1',
      decide(OrderStatus.REJECTED, { reason: 'customer changed mind' }),
    );
    expect(inventory.releaseReservation).toHaveBeenCalled();
  });
});
