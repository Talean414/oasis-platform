import { ConfigService } from '@nestjs/config';
import { BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../src/prisma/prisma.service';
import { StorefrontSettings, StorefrontSettingsService } from '../src/modules/delivery/storefront-settings.service';

describe('storefront settings (real Postgres)', () => {
  let prisma: PrismaService;
  let service: StorefrontSettingsService;
  let original: StorefrontSettings;
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    prisma = new PrismaService({ get: (key: string) => key === 'DATABASE_URL' ? url : undefined } as ConfigService);
    await prisma.$connect();
    service = new StorefrontSettingsService(prisma);
    original = await service.get();
  });
  afterAll(async () => {
    if (original) await prisma.$executeRaw`UPDATE "storefront_settings" SET "catalogueEnabled"=${original.catalogueEnabled}, "pickupEnabled"=${original.pickupEnabled}, "deliveryEnabled"=${original.deliveryEnabled}, "version"=${original.version}, "updatedBy"=${original.updatedBy}, "updatedAt"=${original.updatedAt} WHERE "branchId"='boutique'`;
    await prisma.$disconnect();
  });
  it('persists all preferences and audit actor, rejecting stale updates', async () => {
    const first = await service.get();
    const next = await service.update({ catalogueEnabled: true, pickupEnabled: false, deliveryEnabled: true, version: first.version, updatedBy: 'admin-test' });
    expect(next).toMatchObject({ catalogueEnabled: true, pickupEnabled: false, deliveryEnabled: true, updatedBy: 'admin-test', version: first.version + 1 });
    await expect(service.update({ catalogueEnabled: false, pickupEnabled: false, deliveryEnabled: false, version: first.version, updatedBy: 'other' })).rejects.toBeInstanceOf(ConflictException);
    expect((await service.get()).catalogueEnabled).toBe(true);
  });
  it('rejects malformed settings and unexpected fields', async () => {
    const current = await service.get();
    await expect(service.update({ catalogueEnabled: 'true', pickupEnabled: false, deliveryEnabled: false, version: current.version, updatedBy: 'admin' })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.update({ ...current, updatedBy: 'admin', extra: true })).rejects.toBeInstanceOf(BadRequestException);
  });
});
