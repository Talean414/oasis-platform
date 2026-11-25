import { ConfigService } from '@nestjs/config';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../src/prisma/prisma.service';
import { DeliveryService } from '../src/modules/delivery/delivery.service';

describe('delivery configuration (real Postgres)', () => {
  let prisma: PrismaService;
  let service: DeliveryService;
  let channelId: string;
  let branchId: string;
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('ORDER_TEST_DATABASE_URL must point to a test database');
    prisma = new PrismaService({ get: (key: string) => key === 'DATABASE_URL' ? url : undefined } as ConfigService);
    await prisma.$connect();
    service = new DeliveryService(prisma);
  });
  afterAll(async () => {
    if (branchId) {
      await prisma.$executeRaw`DELETE FROM "delivery_channel_rate_tiers" WHERE "branchId"=${branchId}::uuid`;
      await prisma.$executeRaw`DELETE FROM "delivery_channel_branches" WHERE "id"=${branchId}::uuid`;
    }
    if (channelId) await prisma.$executeRaw`DELETE FROM "delivery_channels" WHERE "id"=${channelId}::uuid`;
    await prisma.$disconnect();
  });
  it('creates and edits a channel and destination with explicit availability', async () => {
    const channel = await service.createChannel({ name: 'Test carrier', method: 'BUS', enabled: false, handlingFeeCents: 0 });
    channelId = channel.id;
    const branch = await service.createBranch(channelId, { name: 'Office', town: 'Test town', enabled: false });
    branchId = branch.id;
    await service.updateChannel(channelId, { name: 'Test carrier', method: 'BUS', enabled: true, handlingFeeCents: 1200 });
    await service.updateBranch(branchId, { name: 'Office', town: 'Test town', enabled: true });
    const result = (await service.list()).find((x) => x.id === channelId);
    expect(result.enabled).toBe(true);
    expect(result.branches[0].enabled).toBe(true);
  });
  it('replaces cards atomically and preserves the old card on invalid input', async () => {
    const tier = { minWeightGrams: 1, maxWeightGrams: 7000, bulky: false, feeCents: 25000 };
    await service.replaceTiers(branchId, [tier]);
    await expect(service.replaceTiers(branchId, [tier, { ...tier, minWeightGrams: 7000, maxWeightGrams: null }])).rejects.toBeInstanceOf(BadRequestException);
    const result = (await service.list()).find((x) => x.id === channelId);
    expect(result.branches[0].tiers).toHaveLength(1);
    expect(result.branches[0].tiers[0].feeCents).toBe(25000);
    await service.replaceTiers(branchId, [{ ...tier, feeCents: 31000 }]);
    expect((await service.list()).find((x) => x.id === channelId).branches[0].tiers[0].feeCents).toBe(31000);
  });
  it('uses enabled destinations and configured weights to estimate delivery', async () => {
    await service.replaceTiers(branchId, [{ minWeightGrams: 1, maxWeightGrams: 7000, bulky: false, feeCents: 25000 }]);
    expect(await service.estimate({ destinationId: branchId, weightGrams: 1000, bulky: false })).toMatchObject({ carrierFeeCents: 25000, handlingFeeCents: 1200, totalCents: 26200 });
    await expect(service.estimate({ destinationId: branchId, weightGrams: 8000, bulky: false })).rejects.toThrow();
    await service.updateBranch(branchId, { name: 'Office', town: 'Test town', enabled: false });
    await expect(service.estimate({ destinationId: branchId, weightGrams: 1000, bulky: false })).rejects.toThrow();
  });
  it('rejects malformed input and missing resources', async () => {
    await expect(service.createChannel({ name: '', method: 'BUS', enabled: true, handlingFeeCents: 0 })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.updateBranch('bad-id', {})).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.replaceTiers('11111111-1111-4111-8111-111111111111', [])).rejects.toBeInstanceOf(NotFoundException);
  });
});
