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
  unreviewed?: Row[];
}

function build(opts: Opts = {}) {
  const branchId = opts.branchId ?? 'boutique';
  const subtotal = opts.subtotal ?? '2480.00';
  const order = {
    id: 'order-1',
    branchId,
    status: opts.orderStatus ?? 'PENDING',
    mpesaStkStatus: null,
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
    orderDiscount: {
      findMany: jest.fn(async () => opts.unreviewed ?? []),
      findUnique: jest.fn(async () => opts.discountRow ?? null),
      updateMany: jest.fn(async () => ({ count: opts.updateCount ?? 1 })),
      findUniqueOrThrow: jest.fn(async () => ({ id: 'disc-1', reviewedBy: 'mgr-1' })),
    },
    branchDiscountThreshold: { ...tx.branchDiscountThreshold, upsert: jest.fn(async ({ create }) => create) },
  };

  const logger: any = { info: jest.fn(), warn: jest.fn() };
  const svc = new DiscountsService(logger, prisma);
  return { svc, tx, prisma };
}

const manager = { requestingUserRole: 'MANAGER', requestingUserBranchId: 'boutique' };
const employeeRole = { requestingUserRole: 'EMPLOYEE', requestingUserBranchId: 'boutique' };

const lineRequest = (over: Row = {}) => ({
  scope: 'LINE' as const,
  orderItemId: 'item-1',
  kind: 'PERCENT' as const,
  value: '10',
  reason: 'Loyalty card',
  requestedBy: 'emp-1',
  ...employeeRole,
  ...over,
});

const orderRequest = (over: Row = {}) => ({
  scope: 'ORDER' as const,
  kind: 'PERCENT' as const,
  value: '10',
  reason: 'Staff sale',
  requestedBy: 'emp-1',
  ...employeeRole,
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
    order: { id: 'order-1', branchId: 'boutique', status: 'PENDING', mpesaStkStatus: null },
    ...over,
  });

  it('refuses an approval from a role that cannot approve', async () => {
    const { svc } = build({ discountRow: pending() });
    await expect(
      svc.decideDiscount('disc-1', { decision: 'APPROVED', decidedBy: 'mgr-1', ...employeeRole }),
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

describe('DiscountsService — review-after branches', () => {
  const reviewAfter = { maxPercent: '0', maxAmount: '0', reviewAfter: true };
  const applied = (over: Row = {}) => ({
    id: 'disc-1',
    orderId: 'order-1',
    scope: 'LINE',
    orderItemId: 'item-1',
    kind: 'AMOUNT',
    value: '400.00',
    amount: '400.00',
    status: 'APPROVED',
    reviewedAt: null,
    requestedBy: 'emp-1',
    decidedBy: 'emp-1',
    order: { branchId: 'boutique' },
    ...over,
  });

  it('applies a discount at once when the branch reviews afterwards, even above the limits', async () => {
    const { svc, tx } = build({ threshold: reviewAfter });
    const res = await svc.requestDiscount('order-1', lineRequest({ kind: 'AMOUNT', value: '400.00' }));
    expect(res.discount.status).toBe('APPROVED');
    expect(res.discount.withinThreshold).toBe(false);
    expect(tx.order.update).toHaveBeenCalled();
  });

  it('still waits for approval in an approve-first branch', async () => {
    const { svc, tx } = build({ threshold: { maxPercent: '0', maxAmount: '0', reviewAfter: false } });
    const res = await svc.requestDiscount('order-1', lineRequest({ kind: 'AMOUNT', value: '400.00' }));
    expect(res.discount.status).toBe('PENDING');
    expect(tx.order.update).not.toHaveBeenCalled();
  });

  it('lets a manager review an employee discount, and stores the reviewer', async () => {
    const { svc, prisma } = build({ discountRow: applied() });
    await svc.reviewDiscount('disc-1', { reviewedBy: 'mgr-1', reviewNote: 'Checked', ...manager });
    expect(prisma.orderDiscount.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'disc-1', reviewedAt: null, status: 'APPROVED' },
        data: expect.objectContaining({ reviewedBy: 'mgr-1', reviewNote: 'Checked' }),
      }),
    );
  });

  it("refuses a reviewer reviewing a discount they applied themselves", async () => {
    const { svc, prisma } = build({ discountRow: applied({ requestedBy: 'mgr-1', decidedBy: 'mgr-1' }) });
    await expect(svc.reviewDiscount('disc-1', { reviewedBy: 'mgr-1', ...manager })).rejects.toThrow(
      /applied yourself/,
    );
    expect(prisma.orderDiscount.updateMany).not.toHaveBeenCalled();
  });

  it('refuses a review from an employee', async () => {
    const { svc } = build({ discountRow: applied() });
    await expect(svc.reviewDiscount('disc-1', { reviewedBy: 'emp-2', ...employeeRole })).rejects.toThrow(ForbiddenException);
  });

  it('refuses to review a discount a manager approved (it was not applied at once)', async () => {
    const { svc } = build({ discountRow: applied({ decidedBy: 'mgr-9' }) });
    await expect(svc.reviewDiscount('disc-1', { reviewedBy: 'mgr-1', ...manager })).rejects.toThrow(ConflictException);
  });

  it('refuses a second review of the same discount (race lost)', async () => {
    const { svc } = build({ discountRow: applied(), updateCount: 0 });
    await expect(svc.reviewDiscount('disc-1', { reviewedBy: 'mgr-1', ...manager })).rejects.toThrow(
      /just reviewed by someone else/,
    );
  });

  it('lists only unreviewed discounts that an employee applied', async () => {
    const { svc } = build({
      unreviewed: [
        applied(),
        applied({ id: 'disc-2', decidedBy: 'mgr-9' }),
      ],
    });
    const rows = await svc.listUnreviewed({ requestingUserRole: 'MANAGER', requestingUserBranchId: 'boutique' });
    expect(rows.map((r: any) => r.id)).toEqual(['disc-1']);
  });

  it('lets a branch admin switch the branch to review-after', async () => {
    const { svc, prisma } = build();
    await svc.setThreshold('boutique', {
      maxPercent: '0',
      maxAmount: '0',
      reviewAfter: true,
      updatedBy: 'ba-1',
      requestingUserRole: 'BRANCH_ADMIN',
      requestingUserBranchId: 'boutique',
    });
    expect(prisma.branchDiscountThreshold.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ update: expect.objectContaining({ reviewAfter: true }) }),
    );
  });
});

describe('DiscountsService — 70% hard maximum', () => {
  it('refuses a single discount above 70%, even when the branch would allow it', async () => {
    const { svc } = build({ threshold: { maxPercent: '70', maxAmount: '999999', reviewAfter: true } });
    await expect(svc.requestDiscount('order-1', lineRequest({ value: '80' }))).rejects.toThrow(/cannot be more than 70%/);
  });

  it('allows exactly 70% on one line', async () => {
    const { svc } = build({ threshold: { maxPercent: '70', maxAmount: '999999', reviewAfter: true } });
    const res = await svc.requestDiscount('order-1', lineRequest({ value: '70' }));
    expect(res.discount.status).toBe('APPROVED');
  });

  it('refuses a sale whose discounts together pass 70%, though each one alone is under it', async () => {
    // 50% off the item (1240), then 45% of what remains (558): 1798 off a 2480 sale, over 70%.
    const { svc } = build({
      threshold: { maxPercent: '70', maxAmount: '999999', reviewAfter: true },
      discounts: [
        { id: 'd0', scope: 'LINE', orderItemId: 'item-1', kind: 'PERCENT', value: '50', status: 'APPROVED', amount: '1240.00', createdAt: new Date() },
      ],
    });
    await expect(svc.requestDiscount('order-1', orderRequest({ value: '45' }))).rejects.toThrow(/in total/);
  });

  it('refuses a threshold above 70%', async () => {
    const { svc } = build();
    await expect(
      svc.setThreshold('boutique', {
        maxPercent: '80',
        maxAmount: '500',
        updatedBy: 'ba-1',
        requestingUserRole: 'BRANCH_ADMIN',
        requestingUserBranchId: 'boutique',
      }),
    ).rejects.toThrow(BadRequestException);
  });
});
