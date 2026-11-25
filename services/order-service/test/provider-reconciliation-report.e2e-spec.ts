import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { PrismaService } from '../src/prisma/prisma.service';
import { ProviderReconciliationReportService } from '../src/modules/payments/services/provider-reconciliation-report.service';
import { ProviderLedgerService } from '../src/modules/payments/services/provider-ledger.service';
import { runSerializable } from '../src/common/serializable-transaction.util';

describe('unregistered provider reconciliation report (real Postgres)', () => {
  let db: PrismaService; let report: ProviderReconciliationReportService;
  const branch = `test-${randomUUID()}`; const otherBranch = `test-${randomUUID()}`;
  const ids: string[] = []; const ref = `test-${randomUUID()}`;
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    db = new PrismaService({ get: (k: string) => k === 'DATABASE_URL' ? url : undefined } as ConfigService); await db.$connect();
    report = new ProviderReconciliationReportService(db);
  });
  afterAll(async () => {
    await db.$executeRaw`DELETE FROM "mpesa_provider_allocations" WHERE "transactionId" IN (SELECT "id" FROM "mpesa_provider_transactions" WHERE "providerReference"=${ref})`;
    await db.$executeRaw`DELETE FROM "mpesa_provider_observations" WHERE "transactionId" IN (SELECT "id" FROM "mpesa_provider_transactions" WHERE "providerReference"=${ref})`;
    await db.$executeRaw`DELETE FROM "mpesa_provider_transactions" WHERE "providerReference"=${ref}`;
    for (const id of ids) { await db.orderPayment.deleteMany({ where: { orderId: id } }); await db.order.delete({ where: { id } }); }
    await db.$disconnect();
  });
  async function payment(b: string, method: 'MPESA' | 'CASH') {
    const order = await db.order.create({ data: { branchId: b, employeeId: 'report-test', orderType: 'RETAIL', subtotal: '1000', total: '1000', mpesaPhone: '254700000000', mpesaCheckoutRequestId: randomUUID() } });
    ids.push(order.id);
    return db.orderPayment.create({ data: { orderId: order.id, method, amountTendered: '1000', amountApplied: '1000', changeGiven: '0', recordedBy: method === 'MPESA' ? 'mpesa-stk' : 'test' } });
  }
  it('lists only unlinked M-Pesa payments for the specified branch with stable pagination', async () => {
    const one = await payment(branch, 'MPESA'); const two = await payment(branch, 'MPESA');
    const linked = await payment(branch, 'MPESA'); const outside = await payment(otherBranch, 'MPESA'); const cash = await payment(branch, 'CASH');
    const ledger = new ProviderLedgerService();
    await runSerializable(db, async (tx) => {
      const observed = await ledger.observe(tx, { providerReference: ref, eventKey: randomUUID(), channel: 'SIGNED_IPN', amountCents: 100000 });
      await ledger.allocate(tx, observed.transactionId, linked.id);
    });
    const first = await report.listUnlinkedPayments({ branchId: branch, limit: 1 });
    expect(first.items).toHaveLength(1); expect(first.nextPaymentId).toBe(first.items[0].paymentId);
    const second = await report.listUnlinkedPayments({ branchId: branch, limit: 1, afterPaymentId: first.nextPaymentId });
    expect(second.items).toHaveLength(1); expect(second.nextPaymentId).toBeNull();
    expect([first.items[0].paymentId, second.items[0].paymentId].sort()).toEqual([one.id, two.id].sort());
    const serialized = JSON.stringify([first, second]);
    expect(serialized).not.toContain(outside.id); expect(serialized).not.toContain(linked.id); expect(serialized).not.toContain(cash.id);
    expect(serialized).not.toContain('254700000000'); expect(serialized).not.toContain(ref);
    expect(first.items[0]).toMatchObject({ recordedBy: 'mpesa-stk', amountTendered: '1000.00', amountApplied: '1000.00' });
  });
  it('reports unresolved till prompts only in the selected branch without customer phone numbers', async () => {
    const make = async (b: string, employeeId: string, state: string) => {
      const order = await db.order.create({ data: { branchId: b, employeeId, orderType: 'RETAIL', subtotal: '1000', total: '1000', mpesaPhone: '254700000000', mpesaStkStatus: state } });
      ids.push(order.id); return order;
    };
    const first = await make(branch, 'test', 'UNKNOWN'); const second = await make(branch, 'test', 'SENDING');
    const outside = await make(otherBranch, 'test', 'PENDING'); const web = await make(branch, 'web-checkout', 'UNKNOWN');
    const page = await report.listUnresolvedPrompts({ branchId: branch, limit: 1 });
    const page2 = await report.listUnresolvedPrompts({ branchId: branch, limit: 1, afterOrderId: page.nextOrderId });
    expect([page.items[0].orderId, page2.items[0].orderId].sort()).toEqual([first.id, second.id].sort());
    expect(JSON.stringify([page, page2])).not.toContain(outside.id);
    expect(JSON.stringify([page, page2])).not.toContain(web.id);
    expect(JSON.stringify([page, page2])).not.toContain('254700000000');
    await expect(report.listUnresolvedPrompts({ branchId: branch, afterOrderId: 'bad' })).rejects.toThrow();
  });
  it('requires an explicit valid branch, bounded limit and valid cursor', async () => {
    for (const input of [{}, { branchId: ' ' }, { branchId: branch, limit: 101 }, { branchId: branch, afterPaymentId: 'bad' }, { branchId: branch, extra: true }]) {
      await expect(report.listUnlinkedPayments(input)).rejects.toThrow('Invalid reconciliation report request');
    }
  });
});
