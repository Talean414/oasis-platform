import { BadRequestException, ConflictException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { DiscountsService } from './discounts.service';

type Row = Record<string, any>;

interface Opts {
  status?: string;
  orderStatus?: string;
  subtotal?: string;
  paid?: string | null;
  discounts?: Row[];
  threshold?: Row | null;
  updateCount?: number;
  discountRow?: Row | null;
  branchId?: string;
}

function build(opts: Opts = {}) {
  const branchId = opts.branchId ?? 'boutique';
  const subtotal = opts.subtotal ?? '2480.00';
  const order = {
    id: 'order-1',
    branchId,
    status: opts.orderStatus ?? 'PENDING',
    subtotal,
    total: subtotal,
    discountTotal: '0.00',
    vatRate: '16',
    vatAmount: '0.00',
    discounts: opts.discounts ?? [],
    items: [{ id: 'item-1', total: '2480.00' }],
  };

  const tx: any = {
    order: {
      findUnique: jest.fn(async () => order),
      findUniqueOrThrow: jest.fn(async () => ({ ...order })),
      update: jest.fn(async () => ({})),
    },
    orderDiscount: {
      create: jest.fn(async ({ data }) => ({ id: 'disc-new', createdAt: new Date(), ...data })),
      updateMany: jest.fn(async () => ({ count: opts.updateCount ?? 1 })),
      findUnique: jest.fn(async () => opts.discountRow ?? null),
      findUniqueOrThrow: jest.fn(async () => ({ id: 'disc-1', status: 'APPROVED' })),
      update: jest.fn(async () => ({})),
    },
    orderPayment: {
      aggregate: jest.fn(async () => ({ _sum: { amountApplied: opts.paid ?? null } })),
    },
    branchDiscountThreshold: {
      findUnique: jest.fn(async () => opts.threshold ?? null),
    },
  };

  const prisma: any = {
    $transaction: jest.fn(async (fn: any) => fn(tx)),
    order: tx.order,
    orderDiscount: { findMany: jest.fn(async () => []) },
    branchDiscountThreshold: { ...tx.branchDiscountThreshold, upsert: jest.fn(async ({ create }) => create) },
  };

  const logger: any = { info: jest.fn(), warn: jest.fn() };
  const svc = new DiscountsService(logger, prisma);
  return { svc, tx, prisma };
}

const manager = { requestingUserRole: 'MANAGER', requestingUserBranchId: 'boutique' };
const cashier = { requestingUserRole: 'EMPLOYEE', requestingUserBranchId: 'boutique' };

const lineRequest = (over: Row = {}) => ({
  scope: 'LINE' as const,
  orderItemId: 'item-1',
  kind: 'PERCENT' as const,
  value: '10',
  reason: 'Loyalty card',
  requestedBy: 'emp-1',
  ...cashier,
  ...over,
});

const orderRequest = (over: Row = {}) => ({
  scope: 'ORDER' as const,
  kind: 'PERCENT' as const,
  value: '10',
  reason: 'Staff sale',
  requestedBy: 'emp-1',
  ...cashier,
  ...over,
});

describe('DiscountsService.requestDiscount', () => {
  it('queues a discount for approval when no threshold is set (default is zero)', async () => {
    const { svc, tx } = build();
    const res = await svc.requestDiscount('order-1', lineRequest());
    expect(res.discount.status).toBe('PENDING');
    expect(res.discount.withinThreshold).toBe(false);
    expect(tx.order.update).not.toHaveBeenCalled();
  });

  it('applies at once when inside both the percent and KES limits', async () => {
    const { svc, tx } = build({ threshold: { maxPercent: '10', maxAmount: '500' } });
    const res = await svc.requestDiscount('order-1', lineRequest({ value: '5' }));
    expect(res.discount.status).toBe('APPROVED');
    expect(tx.order.update).toHaveBeenCalled();
  });

  it('needs approval when the percent is inside the limit but the KES amount is over it', async () => {
    // 10% of 2480 is 248 KES; the KES cap is 100, so it must wait.
    const { svc } = build({ threshold: { maxPercent: '10', maxAmount: '100' } });
    const res = await svc.requestDiscount('order-1', lineRequest({ value: '10' }));
    expect(res.discount.status).toBe('PENDING');
  });

  it('needs approval when the KES amount is inside the limit but the percent is over it', async () => {
    // 300 KES on a 2480 line is about 12%; the percent cap is 5, so it must wait.
    const { svc } = build({ threshold: { maxPercent: '5', maxAmount: '500' } });
    const res = await svc.requestDiscount('order-1', lineRequest({ kind: 'AMOUNT', value: '300.00' }));
    expect(res.discount.status).toBe('PENDING');
  });

  it('refuses once cash has been taken on the sale', async () => {
    const { svc } = build({ paid: '100.00' });
    await expect(svc.requestDiscount('order-1', lineRequest())).rejects.toThrow(ConflictException);
  });

  it('refuses a second whole-sale discount on the same sale', async () => {
    const { svc } = build({
      discounts: [{ id: 'd0', scope: 'ORDER', orderItemId: null, kind: 'PERCENT', value: '5', status: 'APPROVED', amount: '124.00', createdAt: new Date() }],
    });
    await expect(svc.requestDiscount('order-1', orderRequest())).rejects.toThrow(/already has a whole-sale discount/);
  });

  it('refuses a second discount on the same line', async () => {
    const { svc } = build({
      discounts: [{ id: 'd0', scope: 'LINE', orderItemId: 'item-1', kind: 'PERCENT', value: '5', status: 'PENDING', amount: '124.00', createdAt: new Date() }],
    });
    await expect(svc.requestDiscount('order-1', lineRequest())).rejects.toThrow(ConflictException);
  });

  it('refuses while another discount on the sale is still waiting', async () => {
    const { svc } = build({
      discounts: [{ id: 'd0', scope: 'LINE', orderItemId: 'item-2', kind: 'PERCENT', value: '5', status: 'PENDING', amount: '1.00', createdAt: new Date() }],
    });
    await expect(svc.requestDiscount('order-1', orderRequest())).rejects.toThrow(/already waiting/);
  });

  it('refuses a sale that is no longer open', async () => {
    const { svc } = build({ orderStatus: 'COMPLETED' });
    await expect(svc.requestDiscount('order-1', lineRequest())).rejects.toThrow(ConflictException);
  });

  it('refuses a reason that is too short', async () => {
    const { svc } = build();
    await expect(svc.requestDiscount('order-1', lineRequest({ reason: 'ok' }))).rejects.toThrow(BadRequestException);
  });

  it('hides orders from another branch', async () => {
    const { svc } = build({ branchId: 'kisii' });
    await expect(svc.requestDiscount('order-1', lineRequest())).rejects.toThrow(NotFoundException);
  });
});

describe('DiscountsService.decideDiscount', () => {
  const pending = (over: Row = {}) => ({
    id: 'disc-1',
    orderId: 'order-1',
    requestedBy: 'emp-1',
    status: 'PENDING',
    order: { id: 'order-1', branchId: 'boutique', status: 'PENDING' },
    ...over,
  });

  it('refuses an approval from a role that cannot approve', async () => {
    const { svc } = build({ discountRow: pending() });
    await expect(
      svc.decideDiscount('disc-1', { decision: 'APPROVED', decidedBy: 'mgr-1', ...cashier }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('refuses a manager approving their own request', async () => {
    const { svc } = build({ discountRow: pending({ requestedBy: 'mgr-1' }) });
    await expect(
      svc.decideDiscount('disc-1', { decision: 'APPROVED', decidedBy: 'mgr-1', ...manager }),
    ).rejects.toThrow(/can't approve a discount you asked for/);
  });

  it('refuses a decision on a discount that is already decided (race lost)', async () => {
    const { svc, tx } = build({ discountRow: pending(), updateCount: 0 });
    await expect(
      svc.decideDiscount('disc-1', { decision: 'APPROVED', decidedBy: 'mgr-1', ...manager }),
    ).rejects.toThrow(/just decided by someone else/);
    expect(tx.order.update).not.toHaveBeenCalled();
  });

  it('refuses an already-decided discount before writing', async () => {
    const { svc, tx } = build({ discountRow: pending({ status: 'REJECTED' }) });
    await expect(
      svc.decideDiscount('disc-1', { decision: 'APPROVED', decidedBy: 'mgr-1', ...manager }),
    ).rejects.toThrow(/already rejected/);
    expect(tx.orderDiscount.updateMany).not.toHaveBeenCalled();
  });

  it('applies the discount to the order total when approved', async () => {
    const { svc, tx } = build({ discountRow: pending({ scope: 'ORDER', kind: 'PERCENT', value: '10', amount: '0.00' }) });
    // In the database the claim has already marked the discount APPROVED
    // before the totals are recalculated, so the read sees it approved.
    tx.order.findUniqueOrThrow.mockResolvedValueOnce({
      id: 'order-1',
      branchId: 'boutique',
      status: 'PENDING',
      subtotal: '2480.00',
      total: '2480.00',
      vatRate: '16',
      items: [{ id: 'item-1', total: '2480.00' }],
      discounts: [
        { id: 'disc-1', scope: 'ORDER', orderItemId: null, kind: 'PERCENT', value: '10', status: 'APPROVED', amount: '0.00', createdAt: new Date() },
      ],
    });
    await svc.decideDiscount('disc-1', { decision: 'APPROVED', decidedBy: 'branch-admin-1', requestingUserRole: 'BRANCH_ADMIN', requestingUserBranchId: 'boutique' });
    expect(tx.orderDiscount.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'disc-1', status: 'PENDING' } }),
    );
    expect(tx.order.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ discountTotal: '248.00', total: '2232.00' }) }),
    );
  });

  it('leaves the order total alone when rejected', async () => {
    const { svc, tx } = build({ discountRow: pending() });
    await svc.decideDiscount('disc-1', { decision: 'REJECTED', decidedBy: 'mgr-1', ...manager });
    expect(tx.order.update).not.toHaveBeenCalled();
  });

  it('refuses to decide once cash has been taken', async () => {
    const { svc } = build({ discountRow: pending(), paid: '50.00' });
    await expect(
      svc.decideDiscount('disc-1', { decision: 'APPROVED', decidedBy: 'mgr-1', ...manager }),
    ).rejects.toThrow(/Cash has already been taken/);
  });
});

describe('DiscountsService.setThreshold', () => {
  it('lets a branch admin set their own branch threshold', async () => {
    const { svc, prisma } = build();
    await svc.setThreshold('boutique', {
      maxPercent: '10',
      maxAmount: '500',
      updatedBy: 'ba-1',
      requestingUserRole: 'BRANCH_ADMIN',
      requestingUserBranchId: 'boutique',
    });
    expect(prisma.branchDiscountThreshold.upsert).toHaveBeenCalled();
  });

  it('refuses a manager setting the threshold', async () => {
    const { svc } = build();
    await expect(
      svc.setThreshold('boutique', { maxPercent: '10', maxAmount: '500', updatedBy: 'm', ...manager }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('refuses a branch admin setting another branch threshold', async () => {
    const { svc } = build();
    await expect(
      svc.setThreshold('kisii', {
        maxPercent: '10',
        maxAmount: '500',
        updatedBy: 'ba-1',
        requestingUserRole: 'BRANCH_ADMIN',
        requestingUserBranchId: 'boutique',
      }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('refuses a percent over 100', async () => {
    const { svc } = build();
    await expect(
      svc.setThreshold('boutique', {
        maxPercent: '150',
        maxAmount: '500',
        updatedBy: 'ba-1',
        requestingUserRole: 'BRANCH_ADMIN',
        requestingUserBranchId: 'boutique',
      }),
    ).rejects.toThrow(BadRequestException);
  });
});
