import { BadRequestException, NotFoundException } from '@nestjs/common';
import { connectTestPrisma } from './support/inventory-db';
import { PrismaService } from '../src/prisma/prisma.service';
import { DeliveryPackingService } from '../src/modules/products/services/delivery-packing.service';

describe('delivery packing profiles (real Postgres)', () => {
  let prisma: PrismaService;
  let service: DeliveryPackingService;
  let productId: string;
  let variantId: string;
  beforeAll(async () => {
    prisma = connectTestPrisma(); await prisma.$connect();
    service = new DeliveryPackingService(prisma);
    const product = await prisma.product.create({ data: { name: 'Parcel e2e' } }); productId = product.id;
    const variant = await prisma.productVariant.create({ data: { productId, sku: `PARCEL-${productId}`, size: '40', retailPrice: 1000, wholesalePrice: 500 } }); variantId = variant.id;
  });
  afterAll(async () => {
    if (variantId) { await prisma.$executeRaw`DELETE FROM "delivery_packing_profiles" WHERE "variantId"=${variantId}::uuid`; await prisma.productVariant.delete({ where: { id: variantId } }); }
    if (productId) await prisma.product.delete({ where: { id: productId } });
    await prisma.$disconnect();
  });
  it('reports missing data instead of inventing a weight, then records and updates it', async () => {
    expect(await service.get(variantId)).toMatchObject({ variantId, weightGrams: null, bulky: null });
    expect(await service.set(variantId, { weightGrams: 1200, bulky: false, updatedBy: 'admin' })).toMatchObject({ weightGrams: 1200, bulky: false, updatedBy: 'admin' });
    expect(await service.set(variantId, { weightGrams: 1900, bulky: true, updatedBy: 'admin-2' })).toMatchObject({ weightGrams: 1900, bulky: true, updatedBy: 'admin-2' });
    expect(await service.getMany({ variantIds: [variantId] })).toMatchObject([{ variantId, weightGrams: 1900, bulky: true }]);
    await expect(service.getMany({ variantIds: [variantId, variantId] })).rejects.toBeInstanceOf(BadRequestException);
  });
  it('stores complete dimensions, preserves them for legacy updates and permits explicit clearing', async () => {
    const dimensions = { lengthCm: 30, widthCm: 20, heightCm: 10 };
    expect(await service.set(variantId, { weightGrams: 900, bulky: true, dimensions, updatedBy: 'admin' })).toMatchObject(dimensions);
    expect(await service.getMany({ variantIds: [variantId] })).toMatchObject([dimensions]);
    expect(await service.set(variantId, { weightGrams: 1000, bulky: false, updatedBy: 'legacy' })).toMatchObject(dimensions);
    await expect(service.set(variantId, { weightGrams: 1000, bulky: false, dimensions: { lengthCm: 1 }, updatedBy: 'admin' })).rejects.toBeInstanceOf(BadRequestException);
    expect(await service.set(variantId, { weightGrams: 1000, bulky: false, dimensions: null, updatedBy: 'admin' })).toMatchObject({ lengthCm: null, widthCm: null, heightCm: null });
  });
  it('rejects bad inputs and nonexistent variants', async () => {
    await expect(service.set(variantId, { weightGrams: 0, bulky: false, updatedBy: 'admin' })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.set(variantId, { weightGrams: 1, bulky: false, updatedBy: 'admin', other: true })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.get('nope')).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.get('11111111-1111-4111-8111-111111111111')).rejects.toBeInstanceOf(NotFoundException);
  });
});
