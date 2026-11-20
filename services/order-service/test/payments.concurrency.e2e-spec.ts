// Real-Postgres tests for cash tender and the payment gate on approval (S4).
//
// Requires ORDER_TEST_DATABASE_URL pointing at a database whose name contains
// "test". The suite truncates order tables before each test.

import { ConfigService } from '@nestjs/config';
import { DEFAULT_VAT_RATE_PERCENT, vatFromInclusiveCents } from '../src/common/vat';
import { toCents } from '../src/common/order-totals';
import { OrderStatus } from '@oasis/prisma-order';
import { PrismaService } from '../src/prisma/prisma.service';
import { ApprovalsService } from '../src/modules/approvals/services/approvals.service';
import { OrdersService } from '../src/modules/orders/services/orders.service';

const ITERATIONS = 25;
jest.setTimeout(120_000);

const logger = { info: () => undefined, warn: () => undefined, error: () => undefined };

describe('Cash payments and approval gate (real Postgres)', () => {
  let prisma: PrismaService;
  let orders: OrdersService;
  let approvals: ApprovalsService;

  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url) throw new Error('ORDER_TEST_DATABASE_URL is required');
    if (!/test/i.test(new URL(url).pathname)) {
      throw new Error('Refusing to run: ORDER_TEST_DATABASE_URL must point at a database whose name contains "test"');
    }
    const config = { get: (k: string) => (k === 'DATABASE_URL' ? url : undefined) } as unknown as ConfigService;
    prisma = new PrismaService(config);
    await prisma.$connect();

    const inventory = { completeReservation: jest.fn(), releaseReservation: jest.fn() };
    const realtime = {
      emitOrderCreated: jest.fn().mockResolvedValue({}),
      emitOrderStatusUpdate: jest.fn().mockResolvedValue({}),
    };
    orders = new OrdersService(logger as any, prisma, inventory as any, realtime as any);
    approvals = new ApprovalsService(logger as any, prisma, inventory as any, realtime as any);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await prisma.$executeRawUnsafe(
      'TRUNCATE "order_payments", "order_approvals", "order_items", "orders" RESTART IDENTITY CASCADE',
    );
  });

  async function createOrder(total: string) {
    // VAT is stored as the service stores it: extracted from the inclusive total.
    const vatCents = vatFromInclusiveCents(toCents(total), DEFAULT_VAT_RATE_PERCENT);
    return prisma.order.create({
      data: {
        branchId: 'boutique',
        employeeId: 'emp-1',
        orderType: 'RETAIL',
        subtotal: total,
        total,
        vatRate: DEFAULT_VAT_RATE_PERCENT,
        vatAmount: (vatCents / 100).toFixed(2),
        status: OrderStatus.PENDING,
        reservationReference: '[]',
      },
    });
  }

  const cash = (amountTendered: string, requestingUserBranchId = 'boutique') => ({
    method: 'CASH' as const,
    amountTendered,
    recordedBy: 'emp-1',
    requestingUserRole: 'EMPLOYEE',
    requestingUserBranchId,
  });

  const approve = () =>
    ({
      status: OrderStatus.APPROVED,
      approvedBy: 'mgr-1',
      requestingUserRole: 'BRANCH_ADMIN',
      requestingUserBranchId: 'boutique',
    }) as any;

  async function appliedTotal(orderId: string) {
    const rows = await prisma.orderPayment.findMany({ where: { orderId } });
    return rows.reduce((sum, r) => sum + Number(r.amountApplied), 0);
  }

  // ─── The worked example from the cash-tender flow ───────────────────────

  it('takes a part payment, gives change on the balance, and blocks approval until paid', async () => {
    const order = await createOrder('2200.00');

    const first = await orders.recordCashPayment(order.id, cash('1000'));
    expect(first.payment.amountApplied.toString()).toBe('1000');
    expect(first.change).toBe('0.00');
    expect(first.order.balanceDue).toBe('1200.00');

    // Not paid in full, so approval (which consumes stock) is refused.
    await expect(approvals.updateOrderStatus(order.id, approve())).rejects.toThrow(
      'Balance due: 1200.00 KES',
    );
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe(
      OrderStatus.PENDING,
    );

    // The customer pays 2500 for the 1200 balance: 1300 change.
    const second = await orders.recordCashPayment(order.id, cash('2500'));
    expect(second.payment.amountApplied.toString()).toBe('1200');
    expect(second.change).toBe('1300.00');
    expect(second.order.balanceDue).toBe('0.00');

    // Clearing the balance completes the sale automatically, once stock has moved. No admin step.
    expect(second.order.status).toBe(OrderStatus.COMPLETED);
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe(
      OrderStatus.COMPLETED,
    );
  });

  it('refuses a payment from another branch and a payment on an approved order', async () => {
    const order = await createOrder('500.00');
    await expect(orders.recordCashPayment(order.id, cash('500', 'kisii'))).rejects.toThrow(
      'another branch',
    );

    // Paying in full completes the sale, so the next payment is refused.
    await orders.recordCashPayment(order.id, cash('500'));
    await expect(orders.recordCashPayment(order.id, cash('100'))).rejects.toThrow(
      'pending or on-hold',
    );
  });

  // ─── Payment vs. approval ───────────────────────────────────────────────

  it(`approval and a final payment never let an order go out underpaid (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await prisma.$executeRawUnsafe(
        'TRUNCATE "order_payments", "order_approvals", "order_items", "orders" RESTART IDENTITY CASCADE',
      );
      const order = await createOrder('2200.00');
      await orders.recordCashPayment(order.id, cash('1000'));

      await Promise.allSettled([
        orders.recordCashPayment(order.id, cash('1200')),
        approvals.updateOrderStatus(order.id, approve()),
      ]);

      const final = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      const paid = await appliedTotal(order.id);
      // Approved means paid in full. Otherwise the final payment either landed
      // (2200, and approval was refused as an order that's now paid, or it ran
      // first and was refused as unpaid) or it was refused (1000).
      // A completed sale is one that was paid in full and whose stock moved.
      if (final.status === OrderStatus.APPROVED || final.status === OrderStatus.COMPLETED) {
        expect(paid).toBe(2200);
      } else {
        expect(final.status).toBe(OrderStatus.PENDING);
        expect([1000, 2200]).toContain(paid);
      }
    }
  });

  // ─── Two employees tendering the same balance ───────────────────────────

  it(`two employees tendering the full amount cannot overpay the order (${ITERATIONS}x)`, async () => {
    for (let i = 0; i < ITERATIONS; i++) {
      await prisma.$executeRawUnsafe(
        'TRUNCATE "order_payments", "order_approvals", "order_items", "orders" RESTART IDENTITY CASCADE',
      );
      const order = await createOrder('2200.00');

      const results = await Promise.allSettled([
        orders.recordCashPayment(order.id, cash('2200')),
        orders.recordCashPayment(order.id, cash('2200')),
      ]);

      expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
      expect(await appliedTotal(order.id)).toBe(2200);

      const rows = await prisma.orderPayment.findMany({ where: { orderId: order.id } });
      const changeGiven = rows.reduce((sum, r) => sum + Number(r.changeGiven), 0);
      expect(changeGiven).toBe(0);
    }
  });
  // ─── Audit ──────────────────────────────────────────────────────────────

  it('audit shows the day: a cash-tender sale with change, a void, a hold, cash per employee, and branch scope', async () => {
    const sale = await createOrder('2200.00');
    await orders.recordCashPayment(sale.id, cash('2500'));

    const voided = await createOrder('500.00');
    await approvals.updateOrderStatus(voided.id, {
      ...approve(),
      status: OrderStatus.REJECTED,
      reason: 'customer changed mind',
    });

    const held = await createOrder('800.00');
    await approvals.updateOrderStatus(held.id, { ...approve(), status: OrderStatus.ON_HOLD, reason: 'size check' });

    const window = {
      from: new Date(Date.now() - 3600_000).toISOString(),
      to: new Date(Date.now() + 3600_000).toISOString(),
    };
    const report = await orders.getAudit({
      ...window,
      requestingUserRole: 'BRANCH_ADMIN',
      requestingUserBranchId: 'boutique',
    });

    expect(report.summary.salesCount).toBe(1);
    expect(report.sales[0]).toMatchObject({ automatic: true, orderId: sale.id });
    expect(report.voids).toHaveLength(1);
    expect(report.holds).toHaveLength(1);
    expect(report.exceptions.map((x: any) => x.kind)).toEqual(['VOID']);
    expect(report.summary.cashTendered).toBe('2500.00');
    expect(report.summary.cashApplied).toBe('2200.00');
    expect(report.summary.changeGiven).toBe('300.00');
    expect(report.summary.byCashier).toEqual([
      { employeeId: 'emp-1', paymentCount: 1, amountApplied: '2200.00' },
    ]);

    // Another branch's admin sees none of it.
    const other = await orders.getAudit({
      ...window,
      requestingUserRole: 'BRANCH_ADMIN',
      requestingUserBranchId: 'kisii',
    });
    expect(other.summary.salesCount).toBe(0);
    expect(other.voids).toHaveLength(0);
  });
  // ─── Receipts (VAT-inclusive) ───────────────────────────────────────────

  it('issues a receipt only once the sale is complete, with VAT inside the total', async () => {
    const row = await createOrder('2200.00');
    const scope = { requestingUserRole: 'EMPLOYEE', requestingUserBranchId: 'boutique' };

    await expect(orders.getReceipt(row.id, scope)).rejects.toThrow('issued once a sale is complete');

    await orders.recordCashPayment(row.id, cash('2500'));
    const receipt = await orders.getReceipt(row.id, scope);
    expect(receipt.totals).toEqual({ vatRate: '16.00', net: '1896.55', vat: '303.45', discount: '0.00', total: '2200.00' });
    expect(receipt.payments[0]).toMatchObject({ tendered: '2500.00', applied: '2200.00', change: '300.00' });

    // Another branch's admin gets the same answer as for a missing order.
    await expect(
      orders.getReceipt(row.id, { requestingUserRole: 'BRANCH_ADMIN', requestingUserBranchId: 'kisii' }),
    ).rejects.toThrow('not found');
  });
});
