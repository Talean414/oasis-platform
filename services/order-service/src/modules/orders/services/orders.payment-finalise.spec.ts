import { ServiceUnavailableException } from '@nestjs/common';
import { OrdersService } from './orders.service';

// Supermarket model (S4 follow-up): when cash clears the balance, the sale
// that took it completes the sale. Stock moves after the money is committed.

function build(opts: { total: string; alreadyPaid?: string; reservationIds?: string[]; completeFails?: boolean; completeWriteFails?: boolean }) {
  const payments: { amountApplied: string }[] = [];
  if (opts.alreadyPaid) payments.push({ amountApplied: opts.alreadyPaid });
  const tx = {
    order: {
      findUnique: jest.fn(async () => ({
        id: 'order-1',
        branchId: 'boutique',
        status: 'PENDING',
        mpesaStkStatus: null,
        total: opts.total,
        reservationReference: JSON.stringify(opts.reservationIds ?? ['res-1', 'res-2']),
      })),
      updateMany: jest.fn(async () => ({ count: 1 })),
    },
    orderPayment: {
      aggregate: jest.fn(async () => ({
        _sum: { amountApplied: payments.length ? payments.reduce((a, p) => a + Number(p.amountApplied), 0).toFixed(2) : null },
      })),
      create: jest.fn(async ({ data }) => ({ id: 'pay-1', ...data })),
    },
    orderApproval: { create: jest.fn(async () => ({})) },
    orderDiscount: { findFirst: jest.fn(async () => null) },
  };
  const prisma = {
    $transaction: jest.fn(async (fn: any) => fn(tx)),
    // The completion write happens after stock moves, outside the payment transaction.
    order: {
      updateMany: jest.fn(async () => {
        if (opts.completeWriteFails) throw new Error('db blip');
        return { count: 1 };
      }),
    },
    orderApproval: { create: jest.fn(async () => ({})) },
  };
  const inventory = {
    completeReservation: jest.fn(async () => {
      if (opts.completeFails) throw new Error('inventory down');
      return {};
    }),
  };
  const realtime = { emitOrderStatusUpdate: jest.fn().mockResolvedValue({}) };
  const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };
  const svc = new OrdersService(logger as any, prisma as any, inventory as any, realtime as any);
  return { svc, tx, inventory, realtime, logger, prisma };
}

const dto = (amountTendered: string) =>
  ({
    method: 'CASH',
    amountTendered,
    recordedBy: 'emp-1',
    requestingUserBranchId: 'boutique',
    requestingUserRole: 'EMPLOYEE',
  }) as any;

describe('OrdersService.recordCashPayment — auto-finalise', () => {
  it('leaves a part-paid order PENDING and moves no stock', async () => {
    const { svc, tx, inventory } = build({ total: '2200.00' });
    const res = await svc.recordCashPayment('order-1', dto('1000'));

    expect(res.order.status).toBe('PENDING');
    expect(res.order.balanceDue).toBe('1200.00');
    expect(tx.order.updateMany).not.toHaveBeenCalled();
    expect(inventory.completeReservation).not.toHaveBeenCalled();
  });

  it('completes the sale and consumes stock when cash clears the balance', async () => {
    const { svc, tx, inventory, realtime } = build({ total: '2200.00', alreadyPaid: '1000.00' });
    const res = await svc.recordCashPayment('order-1', dto('2500'));

    expect(res.order.status).toBe('COMPLETED');
    expect(res.order.balanceDue).toBe('0.00');
    expect(res.change).toBe('1300.00');
    expect(tx.order.updateMany).toHaveBeenCalledWith({
      where: { id: 'order-1', status: 'PENDING' },
      data: { status: 'APPROVED' },
    });
    expect(tx.orderApproval.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ approvedBy: 'emp-1', newStatus: 'APPROVED' }),
    });
    expect(inventory.completeReservation.mock.calls.map((c: any[]) => c[0])).toEqual(['res-1', 'res-2']);
    expect(realtime.emitOrderStatusUpdate).toHaveBeenCalledWith('boutique', 'COMPLETED', expect.anything());
  });

  it('keeps the payment and tells the employee app not to take it again if stock cannot move', async () => {
    const { svc, tx, inventory } = build({ total: '2200.00', alreadyPaid: '1000.00', completeFails: true });

    await expect(svc.recordCashPayment('order-1', dto('1200'))).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    // The money is committed: the payment row and the completed status were written.
    expect(tx.orderPayment.create).toHaveBeenCalled();
    expect(tx.order.updateMany).toHaveBeenCalled();
    expect(inventory.completeReservation).toHaveBeenCalled();
  });

  it('marks the sale COMPLETED only after stock has moved, guarded on APPROVED', async () => {
    const { svc, inventory, prisma } = build({ total: '2200.00', alreadyPaid: '1000.00' });
    await svc.recordCashPayment('order-1', dto('2500'));
    expect(inventory.completeReservation).toHaveBeenCalled();
    expect((prisma as any).order.updateMany).toHaveBeenCalledWith({
      where: { id: 'order-1', status: 'APPROVED' },
      data: { status: 'COMPLETED' },
    });
    expect((prisma as any).orderApproval.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ previousStatus: 'APPROVED', newStatus: 'COMPLETED' }),
    });
  });

  it('keeps the sale APPROVED and logs for review if the completion write fails after stock moved', async () => {
    const { svc, logger, realtime } = build({ total: '2200.00', alreadyPaid: '1000.00', completeWriteFails: true });
    const res = await svc.recordCashPayment('order-1', dto('2500'));
    expect(res.order.status).toBe('APPROVED');
    expect(logger.error).toHaveBeenCalledWith(
      expect.objectContaining({ event: 'order.sale_complete_failed' }),
      expect.any(String),
    );
    expect(realtime.emitOrderStatusUpdate).toHaveBeenCalledWith('boutique', 'APPROVED', expect.anything());
  });
});
