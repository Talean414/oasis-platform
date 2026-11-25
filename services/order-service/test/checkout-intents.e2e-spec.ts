import { ConfigService } from '@nestjs/config';
import { randomBytes, randomUUID } from 'crypto';
import { BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../src/prisma/prisma.service';
import { CheckoutIntentsService } from '../src/modules/checkout/checkout-intents.service';
import { CheckoutGuestAccessService } from '../src/modules/checkout/checkout-guest-access.service';

describe('internal checkout intent foundation (real Postgres)', () => {
  let prisma: PrismaService; let service: CheckoutIntentsService;
  const keys: string[] = [];
  const variantId = randomUUID();
  const destinationId = randomUUID();
  const draft = { items: [{ variantId, quantity: 2 }], recipient: { fullName: ' Jane Doe ', phone: '0712 345 678', addressNote: ' Near shop ' }, fulfilment: { method: 'DELIVERY' as const, destinationId } };
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    prisma = new PrismaService({ get: (key: string) => key === 'DATABASE_URL' ? url : undefined } as ConfigService);
    await prisma.$connect(); service = new CheckoutIntentsService(prisma);
  });
  afterAll(async () => {
    for (const key of keys) await prisma.$executeRaw`DELETE FROM "storefront_checkout_intents" WHERE "idempotencyKey"=${key}::uuid`;
    await prisma.$disconnect();
  });
  it('persists a validated draft exactly once under concurrent retries', async () => {
    const key = randomUUID(); keys.push(key);
    const [first, second] = await Promise.all([service.prepare(key, draft), service.prepare(key, draft)]);
    expect(first.id).toBe(second.id); expect(first.status).toBe('DRAFT');
    const rows = await prisma.$queryRaw<{ request: any }[]>`SELECT "request" FROM "storefront_checkout_intents" WHERE "idempotencyKey"=${key}::uuid`;
    expect(rows).toHaveLength(1);
    expect(rows[0].request.recipient).toEqual({ fullName: 'Jane Doe', phone: '254712345678', addressNote: 'Near shop' });
  });
  it('rejects key reuse with a different payload and expired drafts', async () => {
    const key = randomUUID(); keys.push(key);
    await service.prepare(key, draft);
    await expect(service.prepare(key, { ...draft, items: [{ variantId, quantity: 3 }] })).rejects.toBeInstanceOf(ConflictException);
    await prisma.$executeRaw`UPDATE "storefront_checkout_intents" SET "createdAt"=now()-interval '2 days', "expiresAt"=now()-interval '1 day' WHERE "idempotencyKey"=${key}::uuid`;
    await expect(service.prepare(key, draft)).rejects.toBeInstanceOf(ConflictException);
    expect(await service.redactExpired()).toBeGreaterThanOrEqual(1);
    const rows = await prisma.$queryRaw<{ request: unknown; status: string }[]>`SELECT "request", "status" FROM "storefront_checkout_intents" WHERE "idempotencyKey"=${key}::uuid`;
    expect(rows).toEqual([{ request: null, status: 'EXPIRED' }]);
    await expect(service.prepare(key, draft)).rejects.toBeInstanceOf(ConflictException);
  });
  it('binds guest capabilities atomically and supports safe retries without storing the secret', async () => {
    const guest = new CheckoutGuestAccessService(prisma, service); const key = randomUUID(); keys.push(key);
    const secret = randomBytes(32).toString('base64url'); const other = randomBytes(32).toString('base64url');
    const [a, b] = await Promise.all([guest.prepare(key, secret, draft), guest.prepare(key, secret, draft)]);
    expect(a.id).toBe(b.id);
    expect(await guest.authorize(a.id, secret)).toEqual({ intentId: a.id, status: 'DRAFT' });
    await expect(guest.authorize(a.id, other)).rejects.toThrow('Checkout unavailable');
    await expect(guest.authorize(randomUUID(), secret)).rejects.toThrow('Checkout unavailable');
    await expect(guest.authorize(a.id, secret + '=')).rejects.toThrow('Checkout unavailable');
    await expect(guest.prepare(key, other, draft)).rejects.toBeInstanceOf(ConflictException);
    await expect(service.prepare(key, draft)).rejects.toBeInstanceOf(ConflictException);
    const rows = await prisma.$queryRaw<{ guestCapabilityHash: string; request: unknown }[]>`SELECT "guestCapabilityHash", "request" FROM "storefront_checkout_intents" WHERE "id"=${a.id}::uuid`;
    expect(rows[0].guestCapabilityHash).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(rows)).not.toContain(secret);
    await prisma.$executeRaw`UPDATE "storefront_checkout_intents" SET "createdAt"=now()-interval '2 days', "expiresAt"=now()-interval '1 day' WHERE "id"=${a.id}::uuid`;
    await expect(guest.authorize(a.id, secret)).rejects.toThrow('Checkout unavailable');
    await service.redactExpired();
    await expect(guest.authorize(a.id, secret)).rejects.toThrow('Checkout unavailable');
  });
  it('allows only one credential to win concurrent creation for the same key', async () => {
    const guest = new CheckoutGuestAccessService(prisma, service); const key = randomUUID(); keys.push(key);
    const first = randomBytes(32).toString('base64url'); const second = randomBytes(32).toString('base64url');
    const attempts = await Promise.allSettled([guest.prepare(key, first, draft), guest.prepare(key, second, draft)]);
    expect(attempts.filter((attempt) => attempt.status === 'fulfilled')).toHaveLength(1);
    const winner = attempts[0].status === 'fulfilled' ? attempts[0].value : (attempts[1] as PromiseFulfilledResult<{ id: string }>).value;
    const winningSecret = attempts[0].status === 'fulfilled' ? first : second;
    const losingSecret = attempts[0].status === 'fulfilled' ? second : first;
    expect((await guest.authorize(winner.id, winningSecret)).status).toBe('DRAFT');
    await expect(guest.authorize(winner.id, losingSecret)).rejects.toThrow('Checkout unavailable');
  });
  it('refuses guest binding to an existing internal intent or a cancelled draft', async () => {
    const guest = new CheckoutGuestAccessService(prisma, service); const key = randomUUID(); keys.push(key);
    const intent = await service.prepare(key, draft); const secret = randomBytes(32).toString('base64url');
    await expect(guest.prepare(key, secret, draft)).rejects.toBeInstanceOf(ConflictException);
    await expect(guest.authorize(intent.id, secret)).rejects.toThrow('Checkout unavailable');
    const key2 = randomUUID(); keys.push(key2);
    const second = await guest.prepare(key2, secret, draft);
    await prisma.$executeRaw`UPDATE "storefront_checkout_intents" SET "status"='CANCELLED', "request"=NULL WHERE "id"=${second.id}::uuid`;
    await expect(guest.authorize(second.id, secret)).rejects.toThrow('Checkout unavailable');
  });
  it('rejects invalid recipient, duplicated variants and client-supplied prices', async () => {
    await expect(service.prepare(randomUUID(), { ...draft, recipient: { ...draft.recipient, phone: '+14155552671' } })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.prepare(randomUUID(), { ...draft, items: [draft.items[0], draft.items[0]] })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.prepare(randomUUID(), { ...draft, total: 1 })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.prepare(randomUUID(), { ...draft, fulfilment: { method: 'DELIVERY' } })).rejects.toBeInstanceOf(BadRequestException);
  });
});
