import { ForbiddenException, BadRequestException } from '@nestjs/common';
import { OrdersService } from './orders.service';

// The audit reads the approval log (sales, voids, holds, manual approvals) and
// the payment rows in the window (cash taken, change, per till employee).

function build(events: any[] = [], payments: any[] = []) {
  const prisma = {
    orderApproval: { findMany: jest.fn(async () => events) },
    orderPayment: { findMany: jest.fn(async () => payments) },
  };
  const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };
  const svc = new OrdersService(logger as any, prisma as any, {} as any, {} as any);
  return { svc, prisma };
}

const order = (over: Record<string, unknown> = {}) => ({
  id: 'order-1',
  branchId: 'boutique',
  orderType: 'RETAIL',
  total: '2200.00',
  employeeId: 'emp-1',
  ...over,
});

const evt = (newStatus: string, reason: string | null, o = order(), previousStatus = 'PENDING') => ({
  createdAt: new Date('2026-11-16T10:00:00Z'),
  approvedBy: 'emp-1',
  previousStatus,
  newStatus,
  reason,
  order: o,
});

describe('OrdersService.getAudit', () => {
  it('scopes a branch admin to their own branch and ignores a branchId they pass', async () => {
    const { svc, prisma } = build();
    await svc.getAudit({
      branchId: 'kisii',
      requestingUserRole: 'BRANCH_ADMIN',
      requestingUserBranchId: 'boutique',
      from: '2026-11-16T00:00:00Z',
      to: '2026-11-16T23:59:59Z',
    });
    const where = (prisma.orderApproval.findMany as jest.Mock).mock.calls[0][0].where;
    expect(where.order).toEqual({ branchId: 'boutique' });
  });

  it('refuses a branch admin with no branch', async () => {
    const { svc } = build();
    await expect(
      svc.getAudit({ requestingUserRole: 'BRANCH_ADMIN' }),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('lets SUPER_ADMIN see all branches when no branchId is given', async () => {
    const { svc, prisma } = build();
    const res = await svc.getAudit({ requestingUserRole: 'SUPER_ADMIN' });
    expect((prisma.orderApproval.findMany as jest.Mock).mock.calls[0][0].where.order).toEqual({});
    expect(res.branchId).toBeNull();
  });

  it('refuses an unreadable date and a backwards range', async () => {
    const { svc } = build();
    await expect(
      svc.getAudit({ requestingUserRole: 'SUPER_ADMIN', from: 'not-a-date' }),
    ).rejects.toBeInstanceOf(BadRequestException);
    await expect(
      svc.getAudit({
        requestingUserRole: 'SUPER_ADMIN',
        from: '2026-11-17T00:00:00Z',
        to: '2026-11-16T00:00:00Z',
      }),
    ).rejects.toThrow('earlier than');
  });

  it('separates automatic sales from manual approvals, and records voids as exceptions', async () => {
    const { svc } = build(
      [
        evt('APPROVED', 'Sale completed on full payment at the till', order({ total: '2200.00' })),
        evt('APPROVED', 'size check', order({ id: 'order-2', total: '500.00' })),
        evt('REJECTED', 'customer changed mind', order({ id: 'order-3', total: '800.00' })),
        evt('ON_HOLD', 'waiting for a size', order({ id: 'order-4', total: '300.00' })),
      ],
      [],
    );
    const res = await svc.getAudit({ requestingUserRole: 'SUPER_ADMIN' });

    expect(res.sales).toHaveLength(2);
    expect(res.sales[0]).toMatchObject({ automatic: true });
    expect(res.sales[1]).toMatchObject({ automatic: false });
    expect(res.voids).toHaveLength(1);
    expect(res.holds).toHaveLength(1);
    expect(res.exceptions.map((x: any) => x.kind)).toEqual(['MANUAL_APPROVAL', 'VOID']);
    expect(res.summary.salesTotal).toBe('2700.00');
    expect(res.summary.voidTotal).toBe('800.00');
    expect(res.summary.holdCount).toBe(1);
  });

  it('totals cash by till employee from payments in the window, with change', async () => {
    const { svc } = build(
      [],
      [
        { recordedBy: 'emp-1', amountTendered: '1000.00', amountApplied: '1000.00', changeGiven: '0.00' },
        { recordedBy: 'emp-1', amountTendered: '2500.00', amountApplied: '1200.00', changeGiven: '1300.00' },
        { recordedBy: 'emp-2', amountTendered: '500.00', amountApplied: '500.00', changeGiven: '0.00' },
      ],
    );
    const res = await svc.getAudit({ requestingUserRole: 'SUPER_ADMIN' });
    expect(res.summary.cashTendered).toBe('4000.00');
    expect(res.summary.cashApplied).toBe('2700.00');
    expect(res.summary.changeGiven).toBe('1300.00');
    expect(res.summary.byCashier).toEqual([
      { employeeId: 'emp-1', paymentCount: 2, amountApplied: '2200.00' },
      { employeeId: 'emp-2', paymentCount: 1, amountApplied: '500.00' },
    ]);
  });
});
