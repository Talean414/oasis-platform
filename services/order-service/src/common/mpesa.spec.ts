import {
  buildKcbStkPushPayload,
  normalizeKenyanPhone,
  parseIpn,
  parseStkCallback,
} from './mpesa';

describe('normalizeKenyanPhone', () => {
  it.each([
    ['0712345678', '254712345678'],
    ['0112345678', '254112345678'],
    ['254712345678', '254712345678'],
    ['+254712345678', '254712345678'],
    ['+254 712 345 678', '254712345678'],
    ['712345678', '254712345678'],
    ['112345678', '254112345678'],
    ['254-712-345-678', '254712345678'],
  ])('normalises %s to %s', (input, expected) => {
    expect(normalizeKenyanPhone(input)).toBe(expected);
  });

  it.each([[''], ['123'], ['+14155552671'], ['254812345678'], ['071234567890'], ['abc']])(
    'rejects %s',
    (input) => {
      expect(() => normalizeKenyanPhone(input)).toThrow();
    },
  );
});

describe('buildKcbStkPushPayload', () => {
  const base = {
    phoneNumber: '0712 345 678',
    amountKes: 1500,
    accountReference: 'OAS-1A2B3C4D',
    description: 'Oasis OAS-1A2B3C4D',
    accountNumber: '1234567',
    paybillShortcode: '522522',
    appBaseUrl: 'https://api.shopoasis.ke',
  };

  it('routes a shared Paybill by the KCB account number (≤20 chars)', () => {
    const payload = buildKcbStkPushPayload({ ...base, sharedShortCode: true });
    expect(payload.invoiceNumber).toBe('1234567-OAS-1A2B3C4D');
    expect(payload.invoiceNumber.length).toBeLessThanOrEqual(20);
    expect(payload.sharedShortCode).toBe(true);
    expect(payload.orgShortCode).toBe('522522');
    expect(payload.orgPassKey).toBe('');
    expect(payload.phoneNumber).toBe('254712345678');
    expect(payload.amount).toBe('1500');
    expect(payload.callbackUrl).toBe('https://api.shopoasis.ke/api/payments/mpesa/callback');
  });

  it('preserves the updated seven-digit account and complete order reference', () => {
    const payload = buildKcbStkPushPayload({ ...base, accountNumber: '8089796', sharedShortCode: true });
    expect(payload.orgShortCode).toBe('522522');
    expect(payload.invoiceNumber).toBe('8089796-OAS-1A2B3C4D');
    expect(payload.invoiceNumber).toHaveLength(20);
  });

  it('rejects invalid or overlong routing data instead of silently truncating', () => {
    for (const patch of [{ accountNumber: '80897960' }, { accountNumber: '' }, { accountNumber: '8089 796' }, { accountReference: 'OAS-1A2B3C4D5' }, { amountKes: 0 }, { amountKes: NaN }]) {
      expect(() => buildKcbStkPushPayload({ ...base, sharedShortCode: true, ...patch })).toThrow();
    }
  });

  it('uses the bare order reference when the shortcode is not shared', () => {
    const payload = buildKcbStkPushPayload({
      ...base,
      sharedShortCode: false,
      orgPassKey: 'passkey123',
    });
    expect(payload.invoiceNumber).toBe('OAS-1A2B3C4D');
    expect(payload.orgPassKey).toBe('passkey123');
  });

  it('rounds up fractional amounts to whole KES', () => {
    const payload = buildKcbStkPushPayload({ ...base, amountKes: 1500.3, sharedShortCode: true });
    expect(payload.amount).toBe('1501');
  });

  it('strips a trailing slash from APP_BASE_URL', () => {
    const payload = buildKcbStkPushPayload({
      ...base,
      sharedShortCode: true,
      appBaseUrl: 'https://api.shopoasis.ke/',
    });
    expect(payload.callbackUrl).toBe('https://api.shopoasis.ke/api/payments/mpesa/callback');
  });
});

describe('parseStkCallback', () => {
  const successBody = {
    Body: {
      stkCallback: {
        MerchantRequestID: 'merchant-1',
        CheckoutRequestID: 'ws_CO_123',
        ResultCode: 0,
        ResultDesc: 'The service request is processed successfully.',
        CallbackMetadata: {
          Item: [
            { Name: 'Amount', Value: 1500 },
            { Name: 'MpesaReceiptNumber', Value: 'ABC123XYZ' },
            { Name: 'TransactionDate', Value: 20261122090530 },
            { Name: 'PhoneNumber', Value: 254712345678 },
          ],
        },
      },
    },
  };

  it('parses a success callback with metadata', () => {
    const parsed = parseStkCallback(successBody);
    expect(parsed).not.toBeNull();
    expect(parsed!.checkoutRequestId).toBe('ws_CO_123');
    expect(parsed!.merchantRequestId).toBe('merchant-1');
    expect(parsed!.resultCode).toBe(0);
    expect(parsed!.metadata.amountKes).toBe(1500);
    expect(parsed!.metadata.receiptNumber).toBe('ABC123XYZ');
    expect(parsed!.metadata.phoneNumber).toBe('254712345678');
  });

  it('parses a user-cancellation callback (1032) with no metadata', () => {
    const parsed = parseStkCallback({
      Body: {
        stkCallback: {
          MerchantRequestID: 'merchant-1',
          CheckoutRequestID: 'ws_CO_123',
          ResultCode: 1032,
          ResultDesc: 'Request cancelled by user',
        },
      },
    });
    expect(parsed).not.toBeNull();
    expect(parsed!.resultCode).toBe(1032);
    expect(parsed!.resultDesc).toBe('Request cancelled by user');
    expect(parsed!.metadata.amountKes).toBeUndefined();
  });

  it.each([[null], [{}], [{ Body: {} }], [{ Body: { stkCallback: {} } }], ['junk']])(
    'returns null for malformed body %j',
    (body) => {
      expect(parseStkCallback(body)).toBeNull();
    },
  );
});

describe('parseIpn', () => {
  it('parses a Buni IPN body', () => {
    const ipn = parseIpn({
      transactionReference: 'ABC123XYZ',
      requestId: 'req-1',
      transactionAmount: '1500.00',
      customerReference: '1234567-OAS-1A2B3C4D',
      customerName: 'Jane Doe',
      customerMobileNumber: 254712345678,
      timestamp: '20261122090530',
    });
    expect(ipn.transactionReference).toBe('ABC123XYZ');
    expect(ipn.transactionAmount).toBe(1500);
    expect(ipn.customerReference).toBe('1234567-OAS-1A2B3C4D');
    expect(ipn.customerMobileNumber).toBe('254712345678');
  });

  it('tolerates garbage without throwing', () => {
    const ipn = parseIpn(undefined);
    expect(ipn.transactionReference).toBeNull();
    expect(ipn.transactionAmount).toBeNull();
  });
});
