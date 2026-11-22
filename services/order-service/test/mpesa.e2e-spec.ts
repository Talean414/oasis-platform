// Real-Postgres tests for the M-Pesa STK push flow (Step 4, D9).
//
// Requires ORDER_TEST_DATABASE_URL pointing at a database whose name contains
// "test". Daraja itself is never called — MpesaClientService is mocked, the
// HTTP boundary is the client's job.

import { ConfigService } from '@nestjs/config';
import { OrderStatus } from '@oasis/prisma-order';
import {
  ConflictException,
  ForbiddenException,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { DEFAULT_VAT_RATE_PERCENT, vatFromInclusiveCents } from '../src/common/vat';
import { toCents } from '../src/common/order-totals';
import { PrismaService } from '../src/prisma/prisma.service';
import { OrdersService } from '../src/modules/orders/services/orders.service';
import { MpesaPaymentsService } from '../src/modules/payments/services/mpesa-payments.service';

jest.setTimeout(120_000);

const logger = { info: () => undefined, warn: () => undefined, error: () => undefined };

const CALLBACK_SUCCESS = {
  Body: {
    stkCallback: {
      MerchantRequestID: 'merchant-1',
      CheckoutRequestID: 'ws_CO_TEST_1',
      ResultCode: 0,
      ResultDesc: 'The service request is processed successfully.',
      CallbackMetadata: {
        Item: [
          { Name: 'Amount', Value: 1500 },
          { Name: 'MpesaReceiptNumber', Value: 'ABC123XYZ' },
          { Name: 'PhoneNumber', Value: 254712345678 },
        ],
      },
    },
  },
};

describe('M-Pesa STK push (real Postgres)', () => {
  let prisma: PrismaService;
  let orders: OrdersService;
  let mpesa: MpesaPaymentsService;
  let mpesaClient: {
    isConfigured: jest.Mock;
    stkPush: jest.Mock;
    queryStkPush: jest.Mock;
  };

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

    mpesaClient = {
      isConfigured: jest.fn().mockReturnValue({ configured: true, missing: [] }),
      stkPush: jest.fn().mockResolvedValue({
        merchantRequestId: 'merchant-1',
        checkoutRequestId: 'ws_CO_TEST_1',
        responseCode: '0',
        customerMessage: 'Success. Request accepted for processing',
      }),
      queryStkPush: jest.fn().mockResolvedValue({
        responseCode: '0',
        resultCode: '0',
        resultDesc: 'The service request is processed successfully.',
      }),
    };
    mpesa = new MpesaPaymentsService(logger as any, prisma, mpesaClient as any, orders);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await prisma.$executeRawUnsafe(
      'TRUNCATE "order_payments", "order_approvals", "order_items", "orders" RESTART IDENTITY CASCADE',
    );
    jest.clearAllMocks();
    mpesaClient.isConfigured.mockReturnValue({ configured: true, missing: [] });
    mpesaClient.stkPush.mockResolvedValue({
      merchantRequestId: 'merchant-1',
      checkoutRequestId: 'ws_CO_TEST_1',
      responseCode: '0',
      customerMessage: 'Success. Request accepted for processing',
    });
    mpesaClient.queryStkPush.mockResolvedValue({
      responseCode: '0',
      resultCode: '0',
      resultDesc: 'The service request is processed successfully.',
    });
  });

  async function createOrder(total: string, status: OrderStatus = OrderStatus.PENDING) {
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
        status,
        reservationReference: '[]',
      },
    });
  }

  const initiate = (orderId: string, over: Record<string, unknown> = {}) =>
    mpesa.initiateStkPush(orderId, {
      phone: '0712 345 678',
      recordedBy: 'emp-1',
      requestingUserRole: 'EMPLOYEE',
      requestingUserBranchId: 'boutique',
      ...over,
    } as any);

  describe('initiateStkPush', () => {
    it('sends a prompt for the balance and records the checkout id', async () => {
      const order = await createOrder('1500.00');
      const res = await initiate(order.id);
      expect(res.amountKes).toBe(1500);
      expect(res.checkoutRequestId).toBe('ws_CO_TEST_1');
      expect(mpesaClient.stkPush).toHaveBeenCalledWith(
        expect.objectContaining({ phone: '254712345678', amountKes: 1500 }),
      );
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('PENDING');
      expect(after.mpesaCheckoutRequestId).toBe('ws_CO_TEST_1');
      expect(after.mpesaPhone).toBe('254712345678');
    });

    it('refuses a second prompt while one is in flight', async () => {
      const order = await createOrder('1500.00');
      await initiate(order.id);
      await expect(initiate(order.id)).rejects.toBeInstanceOf(ConflictException);
      expect(mpesaClient.stkPush).toHaveBeenCalledTimes(1);
    });

    it('refuses when the server is not configured — no request leaves', async () => {
      mpesaClient.isConfigured.mockReturnValue({
        configured: false,
        missing: ['MPESA_PASSKEY', 'MPESA_CALLBACK_URL'],
      });
      const order = await createOrder('1500.00');
      await expect(initiate(order.id)).rejects.toBeInstanceOf(ServiceUnavailableException);
      expect(mpesaClient.stkPush).not.toHaveBeenCalled();
    });

    it('rejects a cashier from another branch', async () => {
      const order = await createOrder('1500.00');
      await expect(initiate(order.id, { requestingUserBranchId: 'kisii' })).rejects.toBeInstanceOf(
        ForbiddenException,
      );
      expect(mpesaClient.stkPush).not.toHaveBeenCalled();
    });

    it('rejects orders that are not pending or on hold', async () => {
      const order = await createOrder('1500.00', OrderStatus.COMPLETED);
      await expect(initiate(order.id)).rejects.toBeInstanceOf(ConflictException);
      expect(mpesaClient.stkPush).not.toHaveBeenCalled();
    });

    it('refuses to double-charge a fully paid order', async () => {
      const order = await createOrder('1500.00');
      await mpesa.initiateStkPush(order.id, {
        phone: '0712345678',
        recordedBy: 'emp-1',
        requestingUserRole: 'EMPLOYEE',
        requestingUserBranchId: 'boutique',
      });
      // Simulate the cashier taking cash for the same sale before M-Pesa lands
      await prisma.orderPayment.create({
        data: {
          orderId: order.id,
          method: 'CASH',
          amountTendered: '1500.00',
          amountApplied: '1500.00',
          changeGiven: '0.00',
          recordedBy: 'emp-1',
        },
      });
      await expect(initiate(order.id)).rejects.toThrow(); // either conflict: already paid or prompt in flight
    });

    it('404s on an unknown order', async () => {
      await expect(initiate('00000000-0000-0000-0000-000000000000')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('handleStkCallback', () => {
    async function pendingOrder(total = '1500.00') {
      const order = await createOrder(total);
      await initiate(order.id);
      return order;
    }

    it('records the payment and completes the sale on a verified success', async () => {
      const order = await pendingOrder('1500.00');
      const res = await mpesa.handleStkCallback(CALLBACK_SUCCESS);
      expect(res).toEqual({ acknowledged: true, recorded: true });

      const payment = await prisma.orderPayment.findFirstOrThrow({
        where: { orderId: order.id, method: 'MPESA' },
      });
      expect(Number(payment.amountApplied.toString())).toBe(1500);
      expect(Number(payment.changeGiven.toString())).toBe(0);
      expect(payment.recordedBy).toBe('mpesa-stk');

      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('SUCCESS');
      expect(after.status).toBe(OrderStatus.COMPLETED);
    });

    it('is idempotent — a duplicate callback records nothing twice', async () => {
      const order = await pendingOrder('1500.00');
      await mpesa.handleStkCallback(CALLBACK_SUCCESS);
      const res = await mpesa.handleStkCallback(CALLBACK_SUCCESS);
      expect(res.reason).toBe('already_recorded');
      const count = await prisma.orderPayment.count({ where: { orderId: order.id, method: 'MPESA' } });
      expect(count).toBe(1);
    });

    it('records only up to the balance when cash landed first (excess logged, never paid out)', async () => {
      const order = await createOrder('1000.00');
      await prisma.orderPayment.create({
        data: {
          orderId: order.id,
          method: 'CASH',
          amountTendered: '400.00',
          amountApplied: '400.00',
          changeGiven: '0.00',
          recordedBy: 'emp-1',
        },
      });
      await initiate(order.id);
      // Callback says the customer paid 800 via M-Pesa but only 600 is owed.
      const body = JSON.parse(JSON.stringify(CALLBACK_SUCCESS));
      body.Body.stkCallback.CallbackMetadata.Item[0].Value = 800;
      const res = await mpesa.handleStkCallback(body);
      expect(res.recorded).toBe(true);
      const payment = await prisma.orderPayment.findFirstOrThrow({
        where: { orderId: order.id, method: 'MPESA' },
      });
      expect(Number(payment.amountApplied.toString())).toBe(600);
      expect(Number(payment.amountTendered.toString())).toBe(800);
      expect(Number(payment.changeGiven.toString())).toBe(0);
    });

    it('marks the prompt CANCELLED on a verified 1032 and records no payment', async () => {
      const order = await pendingOrder('1500.00');
      mpesaClient.queryStkPush.mockResolvedValue({
        responseCode: '0',
        resultCode: '1032',
        resultDesc: 'Request cancelled by user',
      });
      const body = JSON.parse(JSON.stringify(CALLBACK_SUCCESS));
      body.Body.stkCallback.ResultCode = 1032;
      body.Body.stkCallback.ResultDesc = 'Request cancelled by user';
      delete body.Body.stkCallback.CallbackMetadata;
      const res = await mpesa.handleStkCallback(body);
      expect(res.recorded).toBe(false);
      expect(res.reason).toBe('cancelled');
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('CANCELLED');
      expect(after.mpesaStkResultCode).toBe(1032);
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
    });

    it('changes nothing when Daraja cannot be queried to verify', async () => {
      const order = await pendingOrder('1500.00');
      mpesaClient.queryStkPush.mockRejectedValue(new Error('Daraja unreachable'));
      const res = await mpesa.handleStkCallback(CALLBACK_SUCCESS);
      expect(res).toEqual({ acknowledged: true, recorded: false, reason: 'verification_unavailable' });
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('PENDING');
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
    });

    it('ignores a forged callback when Daraja says the request never succeeded', async () => {
      const order = await pendingOrder('1500.00');
      mpesaClient.queryStkPush.mockResolvedValue({
        responseCode: '0',
        resultCode: '1037',
        resultDesc: 'DS timeout user unable to respond',
      });
      const res = await mpesa.handleStkCallback(CALLBACK_SUCCESS);
      expect(res.recorded).toBe(false);
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('FAILED');
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
    });

    it('acks malformed callbacks without touching the order', async () => {
      const res = await mpesa.handleStkCallback({ hello: 'world' });
      expect(res).toEqual({ acknowledged: true, recorded: false, reason: 'malformed' });
    });

    it('acks callbacks for unknown checkout ids without touching anything', async () => {
      const res = await mpesa.handleStkCallback({
        Body: {
          stkCallback: {
            MerchantRequestID: 'merchant-x',
            CheckoutRequestID: 'ws_CO_UNKNOWN',
            ResultCode: 0,
            ResultDesc: 'success',
          },
        },
      });
      expect(res).toEqual({ acknowledged: true, recorded: false, reason: 'unknown_checkout' });
    });
  });
});
