// Real-Postgres tests for the M-Pesa STK push flow via KCB Buni (Step 4, D9).
//
// Requires ORDER_TEST_DATABASE_URL pointing at a database whose name contains
// "test". Buni itself is never called — KcbMpesaClientService is mocked, the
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
import { DiscountsService } from '../src/modules/orders/discounts.service';
import { ApprovalsService } from '../src/modules/approvals/services/approvals.service';
import { MpesaPaymentsService } from '../src/modules/payments/services/mpesa-payments.service';
import { IpnInboxService } from '../src/modules/payments/services/ipn-inbox.service';
import { StkObservationsService } from '../src/modules/payments/services/stk-observations.service';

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
    callbackMode: jest.Mock;
    stkPush: jest.Mock;
    getIpnPublicKey: jest.Mock;
    getStkCallbackToken: jest.Mock;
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
      callbackMode: jest.fn().mockReturnValue('tolerant'),
      stkPush: jest.fn().mockResolvedValue({
        merchantRequestId: 'merchant-1',
        checkoutRequestId: 'ws_CO_TEST_1',
        invoiceNumber: '1234567-OAS-1A2B3C4D',
        customerMessage: 'Success. Request accepted for processing',
      }),
      getIpnPublicKey: jest.fn().mockReturnValue(undefined),
      getStkCallbackToken: jest.fn().mockReturnValue(undefined),
    };
    mpesa = new MpesaPaymentsService(logger as any, prisma, mpesaClient as any, orders, new IpnInboxService(prisma));
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    // Later checkout migrations reference the inbox. The guarded test database
    // is isolated; clear its dependent test rows as well.
    await prisma.$executeRaw`TRUNCATE "mpesa_ipn_inbox" CASCADE`;
    await prisma.$executeRaw`TRUNCATE "mpesa_stk_observations"`;
    await prisma.$executeRawUnsafe(
      'TRUNCATE "order_payments", "order_approvals", "order_items", "orders" RESTART IDENTITY CASCADE',
    );
    jest.clearAllMocks();
    mpesaClient.isConfigured.mockReturnValue({ configured: true, missing: [] });
    mpesaClient.callbackMode.mockReturnValue('tolerant');
    mpesaClient.getIpnPublicKey.mockReturnValue(undefined);
    mpesaClient.getStkCallbackToken.mockReturnValue(undefined);
    mpesaClient.stkPush.mockResolvedValue({
      merchantRequestId: 'merchant-1',
      checkoutRequestId: 'ws_CO_TEST_1',
      invoiceNumber: '1234567-OAS-1A2B3C4D',
      customerMessage: 'Success. Request accepted for processing',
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
    it('blocks unfinished web orders from both till payment paths', async () => {
      const order = await createOrder('1500.00');
      await prisma.order.update({ where: { id: order.id }, data: { employeeId: 'web-checkout' } });
      await expect(initiate(order.id)).rejects.toBeInstanceOf(ConflictException);
      await expect(orders.recordTender(order.id, { method: 'CASH', tenderedCents: 100, recordedBy: 'emp-1', requestingUserRole: 'EMPLOYEE', requestingUserBranchId: 'boutique' })).rejects.toBeInstanceOf(ConflictException);
      expect(mpesaClient.stkPush).not.toHaveBeenCalled();
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
      const discounts = new DiscountsService(logger as any, prisma);
      await expect(discounts.requestDiscount(order.id, { scope: 'ORDER', kind: 'PERCENT', value: '10', reason: 'test discount', requestedBy: 'emp-1', requestingUserRole: 'EMPLOYEE', requestingUserBranchId: 'boutique' })).rejects.toBeInstanceOf(ConflictException);
      expect(await prisma.orderDiscount.count({ where: { orderId: order.id } })).toBe(0);
      await prisma.order.update({ where: { id: order.id }, data: { status: 'COMPLETED' } });
      await expect(orders.getReceipt(order.id, { requestingUserRole: 'BRANCH_ADMIN', requestingUserBranchId: 'boutique' })).rejects.toBeInstanceOf(ConflictException);
    });
    it('sends a prompt for the balance and records the checkout id', async () => {
      const order = await createOrder('1500.00');
      const res = await initiate(order.id);
      expect(res.amountKes).toBe(1500);
      expect(res.checkoutRequestId).toBe('ws_CO_TEST_1');
      expect(mpesaClient.stkPush).toHaveBeenCalledWith(
        expect.objectContaining({
          phoneNumber: '254712345678',
          amountKes: 1500,
          orderReference: expect.stringMatching(/^OAS-[0-9A-F]{8}$/),
        }),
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

    it('retains a token-gated callback that arrives before the provider response, without crediting', async () => {
      const order = await createOrder('1500.00');
      mpesaClient.callbackMode.mockReturnValue('strict'); mpesaClient.getStkCallbackToken.mockReturnValue('test-token');
      mpesaClient.stkPush.mockImplementationOnce(async () => {
        expect(await mpesa.handleStkCallback(CALLBACK_SUCCESS, 'wrong')).toMatchObject({ reason: 'bad_token' });
        expect((await prisma.$queryRaw<any[]>`SELECT * FROM "mpesa_stk_observations"`)).toHaveLength(0);
        expect(await mpesa.handleStkCallback(CALLBACK_SUCCESS, 'test-token')).toMatchObject({ reason: 'unknown_checkout' });
        await mpesa.handleStkCallback(CALLBACK_SUCCESS, 'test-token');
        return { checkoutRequestId: 'ws_CO_TEST_1', merchantRequestId: 'merchant-1', invoiceNumber: 'test', customerMessage: 'accepted' };
      });
      await initiate(order.id);
      const observations = await new StkObservationsService(prisma).listForBoutiqueOrder(order.id);
      expect(observations).toMatchObject({ verified: false, hasMore: false, items: [{ checkoutRequestId: 'ws_CO_TEST_1', receiptNumber: 'ABC123XYZ', amountCents: '150000', resultCode: 0 }] });
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
      await prisma.order.update({ where: { id: order.id }, data: { branchId: 'other' } });
      await expect(new StkObservationsService(prisma).listForBoutiqueOrder(order.id)).rejects.toThrow('Order not found');
    });
    it('serializes concurrent sends before the provider is called', async () => {
      const order = await createOrder('1500.00');
      const results = await Promise.allSettled([initiate(order.id), initiate(order.id)]);
      expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
      expect(mpesaClient.stkPush).toHaveBeenCalledTimes(1);
      expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).mpesaStkStatus).toBe('PENDING');
    });

    it('blocks resends, cash, discount and cancellation when a send outcome is unknown', async () => {
      const order = await createOrder('1500.00');
      mpesaClient.stkPush.mockRejectedValueOnce(new Error('connection lost after possible acceptance'));
      await expect(initiate(order.id)).rejects.toThrow('outcome is uncertain');
      expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).mpesaStkStatus).toBe('UNKNOWN');
      await expect(initiate(order.id)).rejects.toBeInstanceOf(ConflictException);
      await expect(orders.recordTender(order.id, { method: 'CASH', tenderedCents: 150000, recordedBy: 'emp-1', requestingUserRole: 'EMPLOYEE', requestingUserBranchId: 'boutique' })).rejects.toBeInstanceOf(ConflictException);
      await expect(new DiscountsService(logger as any, prisma).requestDiscount(order.id, { scope: 'ORDER', kind: 'PERCENT', value: '10', reason: 'test discount', requestedBy: 'emp-1', requestingUserRole: 'EMPLOYEE', requestingUserBranchId: 'boutique' })).rejects.toBeInstanceOf(ConflictException);
      const approvals = new ApprovalsService(logger as any, prisma, {} as any, {} as any);
      await expect(approvals.updateOrderStatus(order.id, { status: OrderStatus.CANCELLED, reason: 'test', requestingUserRole: 'BRANCH_ADMIN', requestingUserBranchId: 'boutique', approvedBy: 'admin' } as any)).rejects.toBeInstanceOf(ConflictException);
      expect(mpesaClient.stkPush).toHaveBeenCalledTimes(1);
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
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

    it('records an unsigned success in tolerant mode (not independent verification)', async () => {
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

    it('keeps an unsigned cancellation unresolved and records no payment', async () => {
      const order = await pendingOrder('1500.00');
      const body = JSON.parse(JSON.stringify(CALLBACK_SUCCESS));
      body.Body.stkCallback.ResultCode = 1032;
      body.Body.stkCallback.ResultDesc = 'Request cancelled by user';
      delete body.Body.stkCallback.CallbackMetadata;
      const res = await mpesa.handleStkCallback(body);
      expect(res.recorded).toBe(false);
      expect(res.reason).toBe('verification_required');
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('PENDING');
      expect(after.mpesaStkResultCode).toBe(1032);
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
    });

    it('STRICT mode never records from an unverified callback — sale stays PENDING', async () => {
      const order = await pendingOrder('1500.00');
      mpesaClient.callbackMode.mockReturnValue('strict');
      const res = await mpesa.handleStkCallback(CALLBACK_SUCCESS);
      expect(res).toEqual({ acknowledged: true, recorded: false, reason: 'verification_required' });
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('PENDING');
      expect(after.mpesaStkResultDesc).toMatch(/^UNVERIFIED:/);
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
    });

    it('STRICT mode still records nothing for a forged callback that claims success', async () => {
      const order = await pendingOrder('1500.00');
      mpesaClient.callbackMode.mockReturnValue('strict');
      const body = JSON.parse(JSON.stringify(CALLBACK_SUCCESS));
      body.Body.stkCallback.CheckoutRequestID = 'ws_CO_TEST_1'; // same checkout id
      const res = await mpesa.handleStkCallback(body);
      expect(res.recorded).toBe(false);
      expect(await prisma.orderPayment.count({ where: { orderId: order.id, method: 'MPESA' } })).toBe(0);
    });

    it('keeps an unsigned timeout unresolved even in tolerant mode', async () => {
      const order = await pendingOrder('1500.00');
      const body = JSON.parse(JSON.stringify(CALLBACK_SUCCESS));
      body.Body.stkCallback.ResultCode = 1037;
      body.Body.stkCallback.ResultDesc = 'DS timeout user unable to respond';
      delete body.Body.stkCallback.CallbackMetadata;
      const res = await mpesa.handleStkCallback(body);
      expect(res.recorded).toBe(false);
      expect(res.reason).toBe('verification_required');
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('PENDING');
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
    });

    it('acks a well-formed IPN without moving money (unverified mode)', async () => {
      const body = {
        transactionReference: 'ABC123XYZ',
        transactionAmount: '1500.00',
        customerReference: '1234567-OAS-1A2B3C4D',
        customerName: 'Jane Doe',
        customerMobileNumber: '254712345678',
        timestamp: '20261122090530',
      };
      const res = await mpesa.handleIpn({ rawBody: Buffer.from(JSON.stringify(body)), body });
      expect(res).toEqual({ transactionID: 'ABC123XYZ', statusCode: 0, statusMessage: 'Notification received' });
      expect(await prisma.orderPayment.count()).toBe(0);
      const rows = await prisma.$queryRaw<{ count: bigint }[]>`SELECT count(*) AS count FROM "mpesa_ipn_inbox"`;
      expect(Number(rows[0].count)).toBe(0);
    });

    it('refuses an IPN whose signature does not verify (when a key is configured)', async () => {
      const { generateKeyPairSync } = await import('crypto');
      const { publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
      mpesaClient.getIpnPublicKey.mockReturnValue(
        publicKey.export({ type: 'spki', format: 'pem' }).toString(),
      );
      const body = { transactionReference: 'ABC123XYZ', transactionAmount: '1500.00' };
      const res = await mpesa.handleIpn({
        rawBody: Buffer.from(JSON.stringify(body)),
        signature: 'aGVsbG8gd29ybGQ=', // not a valid RSA-SHA256 signature for this body
        body,
      });
      expect(res.statusCode).toBe(1);
      expect(await prisma.orderPayment.count()).toBe(0);
    });

    it('accepts an IPN whose signature verifies, acking with the till-echo shape when applicable', async () => {
      const { generateKeyPairSync, sign } = await import('crypto');
      const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
      mpesaClient.getIpnPublicKey.mockReturnValue(
        publicKey.export({ type: 'spki', format: 'pem' }).toString(),
      );
      const body = {
        transactionReference: 'ABC123XYZ',
        transactionAmount: '1500.00',
        customerReference: '1234567-OAS-1A2B3C4D',
      };
      const rawBody = Buffer.from(JSON.stringify(body));
      const signature = sign('RSA-SHA256', rawBody, privateKey).toString('base64');
      const res = await mpesa.handleIpn({ rawBody, signature, body });
      expect(res.statusCode).toBe(0);
      expect(await prisma.orderPayment.count()).toBe(0);
      const inbox = await prisma.$queryRaw<{ count: bigint }[]>`SELECT count(*) AS count FROM "mpesa_ipn_inbox"`;
      expect(Number(inbox[0].count)).toBe(1);
      // A replay is harmless, while the same reference with a different amount
      // is rejected instead of overwriting a previously recorded transaction.
      expect((await mpesa.handleIpn({ rawBody, signature, body })).statusCode).toBe(0);
      const altered = { ...body, transactionAmount: '1600.00' };
      const alteredRaw = Buffer.from(JSON.stringify(altered));
      const alteredSignature = sign('RSA-SHA256', alteredRaw, privateKey).toString('base64');
      expect((await mpesa.handleIpn({ rawBody: alteredRaw, signature: alteredSignature, body: altered })).statusCode).toBe(1);
      const rows = await prisma.$queryRaw<{ amountCents: bigint }[]>`SELECT "amountCents" FROM "mpesa_ipn_inbox"`;
      expect(rows).toHaveLength(1);
      expect(Number(rows[0].amountCents)).toBe(150000);
    });

    it('refuses the unsigned validation kind outright', async () => {
      const body = { customerReference: 'CUST-1', organizationReference: 'ORG-1' };
      const res = await mpesa.handleIpn({ rawBody: Buffer.from(JSON.stringify(body)), body });
      expect(res.statusCode).toBe(1);
      expect(await prisma.orderPayment.count()).toBe(0);
    });

    it('acks a till-shaped IPN with the echo acknowledgement', async () => {
      const body = {
        header: { messageID: 'MID-9', originatorConversationID: 'OC-9' },
        requestPayload: { primaryData: { transactionID: 'TID-9' } },
      };
      const res = await mpesa.handleIpn({ rawBody: Buffer.from(JSON.stringify(body)), body });
      expect(res).toEqual({
        header: {
          messageID: 'MID-9',
          originatorConversationID: 'OC-9',
          statusCode: '0',
          statusMessage: 'Success',
        },
        responsePayload: { transactionInfo: { transactionId: 'TID-9' } },
      });
      expect(await prisma.orderPayment.count()).toBe(0);
    });

    it('rejects an STK callback with the wrong capability token without touching the order', async () => {
      const order = await pendingOrder('1500.00');
      mpesaClient.getStkCallbackToken.mockReturnValue('secret-token-123');
      const res = await mpesa.handleStkCallback(CALLBACK_SUCCESS, 'wrong-token');
      expect(res).toEqual({ acknowledged: true, recorded: false, reason: 'bad_token' });
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('PENDING');
      expect(await prisma.orderPayment.count({ where: { orderId: order.id } })).toBe(0);
    });

    it('accepts an STK callback with the right capability token', async () => {
      const order = await pendingOrder('1500.00');
      mpesaClient.getStkCallbackToken.mockReturnValue('secret-token-123');
      const res = await mpesa.handleStkCallback(CALLBACK_SUCCESS, 'secret-token-123');
      expect(res.recorded).toBe(true);
      const after = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
      expect(after.mpesaStkStatus).toBe('SUCCESS');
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
