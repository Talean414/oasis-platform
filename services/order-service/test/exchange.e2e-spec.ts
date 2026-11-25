// Real-Postgres tests for the exchange flow (Step 8, D11: exchange only,
// never a refund). Requires ORDER_TEST_DATABASE_URL pointing at a database
// whose name contains "test". The suite truncates order tables before each
// test. Inventory-service and realtime are mocked — this suite verifies the
// order-service state machine, not the HTTP clients.

import { ConfigService } from '@nestjs/config';
import { OrderStatus } from '@oasis/prisma-order';
import { PrismaService } from '../src/prisma/prisma.service';
import { ExchangesService } from '../src/modules/exchanges/services/exchanges.service';

jest.setTimeout(120_000);

const logger = { info: () => undefined, warn: () => undefined, error: () => undefined };

const VARIANTS: Record<string, any> = {
  'var-air-max-42': {
    id: 'var-air-max-42',
    productId: 'prod-air-max',
    sku: 'TN-190-42',
    size: '42',
    wholesalePrice: '800.00',
    retailPrice: '1500.00',
    product: { id: 'prod-air-max', name: 'Tuned Air Max' },
  },
  'var-air-max-43': {
    id: 'var-air-max-43',
    productId: 'prod-air-max',
    sku: 'TN-190-43',
    size: '43',
    wholesalePrice: '800.00',
    retailPrice: '1500.00',
    product: { id: 'prod-air-max', name: 'Tuned Air Max' },
  },
  'var-premium-44': {
    id: 'var-premium-44',
    productId: 'prod-premium',
    sku: 'TN-PREMIUM-44',
    size: '44',
    wholesalePrice: '3000.00',
    retailPrice: '5200.00',
    product: { id: 'prod-premium', name: 'Tuned Premium' },
  },
};

describe('Exchanges (real Postgres)', () => {
  let prisma: PrismaService;
  let exchanges: ExchangesService;
  let inventory: {
    getVariant: jest.Mock;
    checkAvailability: jest.Mock;
    reserveInventory: jest.Mock;
    completeReservation: jest.Mock;
    releaseReservation: jest.Mock;
    restockForBranch: jest.Mock;
  };
  let realtime: { emitOrderCreated: jest.Mock; emitOrderStatusUpdate: jest.Mock };

  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url) throw new Error('ORDER_TEST_DATABASE_URL is required');
    if (!/test/i.test(new URL(url).pathname)) {
      throw new Error('Refusing to run: ORDER_TEST_DATABASE_URL must point at a database whose name contains "test"');
    }
    const config = { get: (k: string) => (k === 'DATABASE_URL' ? url : undefined) } as unknown as ConfigService;
    prisma = new PrismaService(config);
    await prisma.$connect();

    inventory = {
      getVariant: jest.fn(async (variantId: string) => {
        const variant = VARIANTS[variantId];
        if (!variant) {
          const err = new Error(`Variant ${variantId} not found`) as any;
          err.status = 404;
          throw err;
        }
        return variant;
      }),
      checkAvailability: jest.fn(async () => []),
      reserveInventory: jest.fn(async () => ({ id: `res-${Math.random().toString(36).slice(2)}` })),
      completeReservation: jest.fn(async () => undefined),
      releaseReservation: jest.fn(async () => undefined),
      restockForBranch: jest.fn(async () => undefined),
    };
    realtime = {
      emitOrderCreated: jest.fn().mockResolvedValue({}),
      emitOrderStatusUpdate: jest.fn().mockResolvedValue({}),
    };
    exchanges = new ExchangesService(logger as any, prisma, inventory as any, realtime as any);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await prisma.$executeRawUnsafe(
      'TRUNCATE "order_payments", "order_approvals", "order_items", "orders" RESTART IDENTITY CASCADE',
    );
    jest.clearAllMocks();
  });

  async function createCompletedOrder(overrides: Partial<{
    branchId: string;
    orderType: 'RETAIL' | 'WHOLESALE';
    status: OrderStatus;
    items: Array<{
      productId: string;
      productSku: string;
      productName: string;
      variantId: string | null;
      variantSku: string | null;
      size: string | null;
      quantity: number;
      selectedPrice: string;
      retailPrice?: string | null;
      total: string;
      exchangedQuantity?: number | null;
    }>;
  }> = {}) {
    const items = overrides.items ?? [
      {
        productId: 'prod-air-max',
        productSku: 'TN-190-42',
        productName: 'Tuned Air Max',
        variantId: 'var-air-max-42',
        variantSku: 'TN-190-42',
        size: '42',
        quantity: 2,
        selectedPrice: '1500.00',
        retailPrice: '1500.00',
        total: '3000.00',
      },
    ];
    return prisma.order.create({
      data: {
        branchId: overrides.branchId ?? 'boutique',
        employeeId: 'emp-1',
        orderType: overrides.orderType ?? 'RETAIL',
        status: overrides.status ?? OrderStatus.COMPLETED,
        subtotal: '3000.00',
        total: '3000.00',
        vatRate: '16',
        vatAmount: '413.79',
        reservationReference: '[]',
        notes: null,
        items: { create: items.map((i) => ({ ...i, wholesalePrice: '800.00' })) },
      } as any,
      include: { items: true },
    });
  }

  const identity = (overrides: Partial<{ role: string; branchId: string }> = {}) => ({
    employeeId: 'emp-2',
    recordedBy: 'user-2',
    requestingUserRole: overrides.role ?? 'EMPLOYEE',
    requestingUserBranchId: overrides.branchId ?? 'boutique',
  });

  const firstItem = (order: any) => order.items[0];

  it('exchanges a paid sale end to end: restock, zero-value replacement, audit trail', async () => {
    const order = await createCompletedOrder();
    const line = firstItem(order);

    const result = await exchanges.createExchange(
      order.id,
      {
        lines: [{ orderItemId: line.id, quantity: 1 }],
        items: [{ variantId: 'var-air-max-43', quantity: 1 }],
        reason: 'size does not fit',
        ...identity(),
      },
    );

    expect(result.exchange.originalOrderId).toBe(order.id);
    expect(result.exchange.replacementOrderId).toBeTruthy();
    expect(result.exchange.credit).toBe('1500.00');

    const replacement = await prisma.order.findUniqueOrThrow({
      where: { id: result.exchange.replacementOrderId },
      include: { items: true, orderApprovals: true, payments: true },
    });
    expect(replacement.status).toBe(OrderStatus.COMPLETED);
    expect(replacement.exchangeOfOrderId).toBe(order.id);
    expect(replacement.total.toString()).toBe('0');
    expect(replacement.subtotal.toString()).toBe('0');
    expect(replacement.items).toHaveLength(1);
    expect(replacement.items[0].selectedPrice.toString()).toBe('0');
    expect(replacement.items[0].variantId).toBe('var-air-max-43');
    expect(replacement.items[0].productName).toBe('Tuned Air Max');
    expect(replacement.payments).toHaveLength(0);
    expect(replacement.orderApprovals.map((a) => a.reason)).toContain('Stock exchanged; replacement order complete');

    const updatedLine = await prisma.orderItem.findUniqueOrThrow({ where: { id: line.id } });
    expect(updatedLine.exchangedQuantity).toBe(1);

    // Returned pair went back on the shelf, referencing the original order.
    expect(inventory.restockForBranch).toHaveBeenCalledTimes(1);
    expect(inventory.restockForBranch).toHaveBeenCalledWith(
      expect.objectContaining({
        branchId: 'boutique',
        variantId: 'var-air-max-42',
        quantity: 1,
        performedBy: 'user-2',
        referenceId: order.id,
      }),
    );

    // Replacement stock: reserved then completed, exactly once each.
    expect(inventory.reserveInventory).toHaveBeenCalledTimes(1);
    expect(inventory.reserveInventory).toHaveBeenCalledWith(
      expect.objectContaining({ branchId: 'boutique', variantId: 'var-air-max-43', quantity: 1 }),
    );
    expect(inventory.completeReservation).toHaveBeenCalledTimes(1);
    expect(inventory.releaseReservation).not.toHaveBeenCalled();
  });

  it('allows the second and final pair, then refuses a third exchange on the line', async () => {
    const order = await createCompletedOrder();
    const line = firstItem(order);
    const args = (quantity: number) => ({
      lines: [{ orderItemId: line.id, quantity }],
      items: [{ variantId: 'var-air-max-43', quantity }],
      ...identity(),
    });

    await exchanges.createExchange(order.id, args(1));
    await exchanges.createExchange(order.id, args(1));
    await expect(exchanges.createExchange(order.id, args(1))).rejects.toThrow('exchangeable');

    const finalLine = await prisma.orderItem.findUniqueOrThrow({ where: { id: line.id } });
    expect(finalLine.exchangedQuantity).toBe(2);
  });

  it('refuses an exchange larger than the remaining quantity on a line', async () => {
    const order = await createCompletedOrder();
    const line = firstItem(order);

    await expect(
      exchanges.createExchange(order.id, {
        lines: [{ orderItemId: line.id, quantity: 3 }],
        items: [{ variantId: 'var-air-max-43', quantity: 1 }],
        ...identity(),
      }),
    ).rejects.toThrow('exchangeable');
    expect(inventory.restockForBranch).not.toHaveBeenCalled();
    expect(await prisma.order.count()).toBe(1);
  });

  it('refuses a replacement whose value exceeds the exchange credit and writes nothing', async () => {
    const order = await createCompletedOrder({
      items: [
        {
          productId: 'prod-air-max',
          productSku: 'TN-190-42',
          productName: 'Tuned Air Max',
          variantId: 'var-air-max-42',
          variantSku: 'TN-190-42',
          size: '42',
          quantity: 1,
          selectedPrice: '1500.00',
          retailPrice: '1500.00',
          total: '1500.00',
        },
      ],
    });
    const line = firstItem(order);

    await expect(
      exchanges.createExchange(order.id, {
        lines: [{ orderItemId: line.id, quantity: 1 }],
        items: [{ variantId: 'var-premium-44', quantity: 1 }],
        ...identity(),
      }),
    ).rejects.toThrow('exceeds the exchange credit');

    expect(inventory.reserveInventory).not.toHaveBeenCalled();
    expect(inventory.restockForBranch).not.toHaveBeenCalled();
    expect(await prisma.order.count()).toBe(1);
    expect(
      (await prisma.orderItem.findUniqueOrThrow({ where: { id: line.id } })).exchangedQuantity,
    ).toBeNull();
  });

  it('refuses to exchange a sale that has not been paid', async () => {
    const order = await createCompletedOrder({ status: OrderStatus.PENDING });
    const line = firstItem(order);

    await expect(
      exchanges.createExchange(order.id, {
        lines: [{ orderItemId: line.id, quantity: 1 }],
        items: [{ variantId: 'var-air-max-43', quantity: 1 }],
        ...identity(),
      }),
    ).rejects.toThrow('paid sale');
    expect(inventory.restockForBranch).not.toHaveBeenCalled();
  });

  it('hides the sale from a caller outside its branch', async () => {
    const order = await createCompletedOrder({ branchId: 'boutique' });
    const line = firstItem(order);

    await expect(
      exchanges.createExchange(order.id, {
        lines: [{ orderItemId: line.id, quantity: 1 }],
        items: [{ variantId: 'var-air-max-43', quantity: 1 }],
        ...identity({ role: 'BRANCH_ADMIN', branchId: 'oyugis' }),
      }),
    ).rejects.toThrow('not found');

    // SUPER_ADMIN may exchange across branches on this endpoint.
    const across = await exchanges.createExchange(order.id, {
      lines: [{ orderItemId: line.id, quantity: 1 }],
      items: [{ variantId: 'var-air-max-43', quantity: 1 }],
      ...identity({ role: 'SUPER_ADMIN', branchId: 'oyugis' }),
    });
    expect(across.exchange.replacementOrderId).toBeTruthy();
  });

  it('refuses a line that predates per-size stock tracking', async () => {
    const order = await createCompletedOrder({
      items: [
        {
          productId: 'prod-air-max',
          productSku: 'TN-190',
          productName: 'Tuned Air Max',
          variantId: null,
          variantSku: null,
          size: null,
          quantity: 1,
          selectedPrice: '1500.00',
          retailPrice: '1500.00',
          total: '1500.00',
        },
      ],
    });
    const line = firstItem(order);

    await expect(
      exchanges.createExchange(order.id, {
        lines: [{ orderItemId: line.id, quantity: 1 }],
        items: [{ variantId: 'var-air-max-43', quantity: 1 }],
        ...identity(),
      }),
    ).rejects.toThrow('predates per-size stock');
    expect(inventory.restockForBranch).not.toHaveBeenCalled();
  });

  it('releases replacement reservations and records nothing when the restock fails', async () => {
    const order = await createCompletedOrder();
    const line = firstItem(order);
    inventory.restockForBranch.mockRejectedValueOnce(new Error('inventory unreachable'));

    await expect(
      exchanges.createExchange(order.id, {
        lines: [{ orderItemId: line.id, quantity: 1 }],
        items: [{ variantId: 'var-air-max-43', quantity: 1 }],
        ...identity(),
      }),
    ).rejects.toThrow('inventory unreachable');

    expect(inventory.releaseReservation).toHaveBeenCalledTimes(1);
    expect(await prisma.order.count()).toBe(1); // no replacement order recorded
    expect(
      (await prisma.orderItem.findUniqueOrThrow({ where: { id: line.id } })).exchangedQuantity,
    ).toBeNull();
  });

  it('allows an exchange onto cheaper goods without giving change', async () => {
    // Customer returns a 1500 pair, takes a cheaper one — the difference is
    // forfeited (exchange only, never a refund).
    const order = await createCompletedOrder({
      items: [
        {
          productId: 'prod-premium',
          productSku: 'TN-PREMIUM-44',
          productName: 'Tuned Premium',
          variantId: 'var-premium-44',
          variantSku: 'TN-PREMIUM-44',
          size: '44',
          quantity: 1,
          selectedPrice: '5200.00',
          retailPrice: '5200.00',
          total: '5200.00',
        },
      ],
    });
    const line = firstItem(order);

    const result = await exchanges.createExchange(order.id, {
      lines: [{ orderItemId: line.id, quantity: 1 }],
      items: [{ variantId: 'var-air-max-42', quantity: 1 }],
      ...identity(),
    });
    expect(result.exchange.credit).toBe('5200.00');
    expect(result.exchange.valueExchanged).toBe('1500.00');
    const replacement = await prisma.order.findUniqueOrThrow({ where: { id: result.exchange.replacementOrderId } });
    expect(replacement.total.toString()).toBe('0');
  });
});
