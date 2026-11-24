import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { PrismaService } from '../src/prisma/prisma.service';
import { ProviderLedgerService } from '../src/modules/payments/services/provider-ledger.service';
import { runSerializable } from '../src/common/serializable-transaction.util';

describe('unwired provider ledger (real Postgres)', () => {
  let db: PrismaService; let ledger: ProviderLedgerService;
  const orderIds: string[] = []; const refs: string[] = [];
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    db = new PrismaService({ get: (key: string) => key === 'DATABASE_URL' ? url : undefined } as ConfigService);
    await db.$connect(); ledger = new ProviderLedgerService();
  });
  afterAll(async () => {
    for (const ref of refs) {
      await db.$executeRaw`DELETE FROM "mpesa_provider_allocations" WHERE "transactionId" IN (SELECT "id" FROM "mpesa_provider_transactions" WHERE "providerReference"=${ref})`;
      await db.$executeRaw`DELETE FROM "mpesa_provider_observations" WHERE "transactionId" IN (SELECT "id" FROM "mpesa_provider_transactions" WHERE "providerReference"=${ref})`;
      await db.$executeRaw`DELETE FROM "mpesa_provider_transactions" WHERE "providerReference"=${ref}`;
    }
    for (const id of orderIds) { await db.orderPayment.deleteMany({ where: { orderId: id } }); await db.order.delete({ where: { id } }); }
    await db.$disconnect();
  });
  async function createOrder() {
    const order = await db.order.create({ data: { branchId: 'boutique', employeeId: 'provider-ledger-test', orderType: 'RETAIL', status: 'PENDING', subtotal: '1000.00', total: '1000.00' } });
    orderIds.push(order.id); return order.id;
  }
  function createPayment(orderId: string) {
    return db.orderPayment.create({ data: { orderId, method: 'MPESA', amountTendered: '1000.00', amountApplied: '1000.00', changeGiven: '0', recordedBy: 'test' } });
  }
  function observation(ref: string, channel: 'SIGNED_IPN' | 'UNSIGNED_STK', eventKey: string, amountCents = 100000) { return { providerReference: ref, eventKey, channel, amountCents }; }

  it('deduplicates channels and allocates a provider transaction at most once', async () => {
    const ref = `test-${randomUUID()}`; refs.push(ref);
    const stk = observation(ref, 'UNSIGNED_STK', `stk-${randomUUID()}`);
    const ipn = observation(ref, 'SIGNED_IPN', `ipn-${randomUUID()}`);
    const x = await runSerializable(db, (tx) => ledger.observe(tx, stk));
    const orderA = await createOrder(); const orderB = await createOrder();
    const paymentA = await createPayment(orderA); const paymentB = await createPayment(orderB);
    await expect(runSerializable(db, (tx) => ledger.allocate(tx, x.transactionId, paymentA.id))).rejects.toThrow('Independent verification required');
    const y = await runSerializable(db, (tx) => ledger.observe(tx, ipn));
    expect(y.transactionId).toBe(x.transactionId);
    const result = await Promise.allSettled([
      runSerializable(db, (tx) => ledger.allocate(tx, x.transactionId, paymentA.id)),
      runSerializable(db, (tx) => ledger.allocate(tx, x.transactionId, paymentB.id)),
    ]);
    expect(result.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    const rows = await db.$queryRaw<{ paymentId: string }[]>`SELECT "paymentId" FROM "mpesa_provider_allocations" WHERE "transactionId"=${x.transactionId}::uuid`;
    expect(rows).toHaveLength(1);
    expect(await runSerializable(db, (tx) => ledger.allocate(tx, x.transactionId, rows[0].paymentId))).toMatchObject({ alreadyAllocated: true });
  });

  it('rejects conflicting amount and event mappings without overwriting', async () => {
    const ref = `test-${randomUUID()}`; const other = `test-${randomUUID()}`; refs.push(ref, other);
    const event = `ipn-${randomUUID()}`;
    const x = await runSerializable(db, (tx) => ledger.observe(tx, observation(ref, 'SIGNED_IPN', event)));
    expect(await runSerializable(db, (tx) => ledger.observe(tx, observation(ref, 'SIGNED_IPN', event)))).toEqual(x);
    await expect(runSerializable(db, (tx) => ledger.observe(tx, observation(ref, 'SIGNED_IPN', `other-${randomUUID()}`, 99999)))).rejects.toThrow();
    await expect(runSerializable(db, (tx) => ledger.observe(tx, observation(other, 'SIGNED_IPN', event)))).rejects.toThrow();
    const rows = await db.$queryRaw<{ amountCents: bigint }[]>`SELECT "amountCents" FROM "mpesa_provider_transactions" WHERE "id"=${x.transactionId}::uuid`;
    expect(rows[0].amountCents).toBe(100000n);
    expect(await db.$queryRaw<any[]>`SELECT "id" FROM "mpesa_provider_transactions" WHERE "providerReference"=${other}`).toHaveLength(0);
  });

  it('rolls back payment insertion when allocation fails', async () => {
    const ref = `test-${randomUUID()}`; refs.push(ref);
    const observed = await runSerializable(db, (tx) => ledger.observe(tx, observation(ref, 'UNSIGNED_STK', `stk-${randomUUID()}`)));
    const orderId = await createOrder();
    await expect(runSerializable(db, async (tx) => {
      const payment = await tx.orderPayment.create({ data: { orderId, method: 'MPESA', amountTendered: '1000', amountApplied: '1000', changeGiven: '0', recordedBy: 'test' } });
      await ledger.allocate(tx, observed.transactionId, payment.id);
    })).rejects.toThrow();
    expect(await db.orderPayment.count({ where: { orderId } })).toBe(0);
  });
});
