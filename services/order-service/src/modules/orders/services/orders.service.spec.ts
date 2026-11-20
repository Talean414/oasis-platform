import { ConflictException } from '@nestjs/common';
import { OrdersService } from './orders.service';

// Verifies the money path: the stored total is the exact sum of the server
// prices, not a floating-point approximation.
describe('OrdersService.createOrder — totals', () => {
  it('stores an exact subtotal and line totals for a basket with awkward decimals', async () => {
    const variants: Record<string, { wholesalePrice: string; retailPrice: string }> = {
      'v-a': { wholesalePrice: '1234.56', retailPrice: '1234.56' },
      'v-b': { wholesalePrice: '0.10', retailPrice: '0.10' },
      'v-c': { wholesalePrice: '0.20', retailPrice: '0.20' },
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
        { variantId: 'v-b', productId: 'p-2', productName: 'Sock', size: 'M', quantity: 1, selectedPrice: 0.1 },
        { variantId: 'v-c', productId: 'p-2', productName: 'Sock', size: 'L', quantity: 1, selectedPrice: 0.2 },
      ],
    } as any);

    // 3 × 1234.56 + 0.10 + 0.20 = 3703.68 + 0.30 = 3703.98
    expect(created[0].subtotal).toBe('3703.98');
    expect(created[0].total).toBe('3703.98');
    expect(created[0].items.create.map((i: any) => i.total)).toEqual(['3703.68', '0.10', '0.20']);

    // Prices include 16% VAT: 3703.98 × 16 / 116 = 510.89 is the VAT inside the total.
    expect(created[0].vatRate).toBe(16);
    expect(created[0].vatAmount).toBe('510.89');
  });
  it('refuses the sale when a price has changed since it was shown in the employee app, and creates nothing', async () => {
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
        items: [{ variantId: 'v-a', productId: 'p-1', productName: 'TN 190', size: '40', quantity: 1, selectedPrice: 1000 }],
      } as any),
    ).rejects.toThrow(ConflictException);

    expect(prisma.order.create).not.toHaveBeenCalled();
    expect(inventory.reserveInventory).not.toHaveBeenCalled();
  });
});
