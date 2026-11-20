import { ConflictException } from '@nestjs/common';
import { OrdersService } from './orders.service';

// Verifies the money path: the stored total is the exact sum of the server
// prices, not a floating-point approximation.
describe('OrdersService.createOrder — totals', () => {
  it('stores an exact subtotal and line totals for a basket with awkward decimals', async () => {
    const variants: Record<string, { wholesalePrice: string; retailPrice: string }> = {
      'v-a': { wholesalePrice: '1234.56', retailPrice: '1234.56' },
      'v-b': { wholesalePrice: '100.10', retailPrice: '100.10' },
      'v-c': { wholesalePrice: '200.20', retailPrice: '200.20' },
    };
    const created: any[] = [];
    const prisma = {
      order: {
        create: jest.fn(async ({ data }) => {
          created.push(data);
          return { id: 'order-1', ...data, items: [] };
        }),
      },
    };
    const inventory = {
      getVariant: jest.fn(async (id: string) => variants[id]),
      checkAvailability: jest.fn().mockResolvedValue([]),
      reserveInventory: jest.fn().mockResolvedValue({ id: 'res-x' }),
      releaseReservation: jest.fn().mockResolvedValue({}),
    };
    const realtime = { emitOrderCreated: jest.fn().mockResolvedValue({}) };
    const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };

    const svc = new OrdersService(logger as any, prisma as any, inventory as any, realtime as any);

    await svc.createOrder({
      branchId: 'boutique',
      employeeId: 'emp-1',
      orderType: 'RETAIL',
      items: [
        { variantId: 'v-a', productId: 'p-1', productName: 'TN 190', size: '40', quantity: 3, selectedPrice: 1234.56 },
        { variantId: 'v-b', productId: 'p-2', productName: 'Sock', size: 'M', quantity: 1, selectedPrice: 100.1 },
        { variantId: 'v-c', productId: 'p-2', productName: 'Sock', size: 'L', quantity: 1, selectedPrice: 200.2 },
      ],
    } as any);

    // 3 × 1234.56 + 100.10 + 200.20 = 3703.68 + 300.30 = 4003.98
    expect(created[0].subtotal).toBe('4003.98');
    expect(created[0].total).toBe('4003.98');
    expect(created[0].items.create.map((i: any) => i.total)).toEqual(['3703.68', '100.10', '200.20']);

    // Prices include 16% VAT: 4003.98 × 16 / 116 = 552.27 is the VAT inside the total.
    expect(created[0].vatRate).toBe(16);
    expect(created[0].vatAmount).toBe('552.27');
  });
  it('accepts a negotiated RETAIL price inside the 50% floor and logs the override', async () => {
    const created: any[] = [];
    const prisma = {
      order: {
        create: jest.fn(async ({ data }: any) => {
          created.push(data);
          return { id: 'order-1', ...data, items: [] };
        }),
      },
    };
    const inventory = {
      getVariant: jest.fn(async () => ({ wholesalePrice: '1200.00', retailPrice: '1200.00' })),
      checkAvailability: jest.fn().mockResolvedValue([]),
      reserveInventory: jest.fn().mockResolvedValue({ id: 'res-1' }),
      releaseReservation: jest.fn().mockResolvedValue({}),
    };
    const realtime = { emitOrderCreated: jest.fn().mockResolvedValue({}) };
    const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };
    const svc = new OrdersService(logger as any, prisma as any, inventory as any, realtime as any);

    await svc.createOrder({
      branchId: 'boutique',
      employeeId: 'emp-1',
      orderType: 'RETAIL',
      items: [{ variantId: 'v-a', productId: 'p-1', productName: 'TN 190', size: '40', quantity: 1, selectedPrice: 1000, overrideReason: 'customer offered 1000' }],
    } as any);

    expect(prisma.order.create).toHaveBeenCalled();
    // Charged price is the NEGOTIATED price — the server must not overwrite it.
    expect(created[0].items.create[0].selectedPrice).toBe(1000);
    expect(created[0].items.create[0].retailPrice).toBe(1200); // listed snapshot
    expect(created[0].items.create[0].overrideReason).toBe('customer offered 1000');
    const audit = logger.info.mock.calls.find((c: any[]) => c[0]?.event === 'price.override');
    expect(audit).toBeTruthy();
    expect(audit[0].listedPrice).toBe(1200);
    expect(audit[0].chargedPrice).toBe(1000);
  });

  it('refuses a RETAIL price below the 50% floor and creates nothing', async () => {
    const prisma = { order: { create: jest.fn() } };
    const inventory = {
      getVariant: jest.fn(async () => ({ wholesalePrice: '1200.00', retailPrice: '1200.00' })),
      checkAvailability: jest.fn().mockResolvedValue([]),
      reserveInventory: jest.fn(),
      releaseReservation: jest.fn(),
    };
    const realtime = { emitOrderCreated: jest.fn() };
    const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };
    const svc = new OrdersService(logger as any, prisma as any, inventory as any, realtime as any);

    await expect(
      svc.createOrder({
        branchId: 'boutique',
        employeeId: 'emp-1',
        orderType: 'RETAIL',
        // floor = ceil(1200 × 0.5) = 600; 500 < 600 → rejected
        items: [{ variantId: 'v-a', productId: 'p-1', productName: 'TN 190', size: '40', quantity: 1, selectedPrice: 500 }],
      } as any),
    ).rejects.toThrow(/50% floor/);

    expect(prisma.order.create).not.toHaveBeenCalled();
    expect(inventory.reserveInventory).not.toHaveBeenCalled();
  });

  it('refuses a RETAIL price above the listed price and creates nothing', async () => {
    const prisma = { order: { create: jest.fn() } };
    const inventory = {
      getVariant: jest.fn(async () => ({ wholesalePrice: '1200.00', retailPrice: '1200.00' })),
      checkAvailability: jest.fn().mockResolvedValue([]),
      reserveInventory: jest.fn(),
      releaseReservation: jest.fn(),
    };
    const realtime = { emitOrderCreated: jest.fn() };
    const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };
    const svc = new OrdersService(logger as any, prisma as any, inventory as any, realtime as any);

    await expect(
      svc.createOrder({
        branchId: 'boutique',
        employeeId: 'emp-1',
        orderType: 'RETAIL',
        items: [{ variantId: 'v-a', productId: 'p-1', productName: 'TN 190', size: '40', quantity: 1, selectedPrice: 1300 }],
      } as any),
    ).rejects.toThrow(/Above the listed price/);

    expect(prisma.order.create).not.toHaveBeenCalled();
  });

  it('still refuses a WHOLESALE order when the shown price no longer matches, and creates nothing', async () => {
    const prisma = { order: { create: jest.fn() } };
    const inventory = {
      getVariant: jest.fn(async () => ({ wholesalePrice: '1200.00', retailPrice: '1800.00' })),
      checkAvailability: jest.fn().mockResolvedValue([]),
      reserveInventory: jest.fn(),
      releaseReservation: jest.fn(),
    };
    const realtime = { emitOrderCreated: jest.fn() };
    const logger = { info: jest.fn(), warn: jest.fn(), error: jest.fn() };
    const svc = new OrdersService(logger as any, prisma as any, inventory as any, realtime as any);

    await expect(
      svc.createOrder({
        branchId: 'kisii',
        employeeId: 'emp-1',
        orderType: 'WHOLESALE',
        items: [{ variantId: 'v-a', productId: 'p-1', productName: 'TN 190', size: '40', quantity: 1, selectedPrice: 1000 }],
      } as any),
    ).rejects.toThrow(ConflictException);

    expect(prisma.order.create).not.toHaveBeenCalled();
    expect(inventory.reserveInventory).not.toHaveBeenCalled();
  });
});
