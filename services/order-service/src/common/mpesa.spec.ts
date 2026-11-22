import {
  buildStkPushPayload,
  buildStkQueryPayload,
  darajaTimestamp,
  normalizeKenyanPhone,
  parseStkCallback,
  stkPassword,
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

describe('darajaTimestamp', () => {
  it('formats as yyyyMMddHHmmss', () => {
    expect(darajaTimestamp(new Date(2026, 10, 22, 9, 5, 3))).toBe('20261122090503');
  });
});

describe('stkPassword', () => {
  it('is base64(shortcode + passkey + timestamp)', () => {
    expect(stkPassword('174379', 'passkey', '20261122090503')).toBe(
      Buffer.from('174379passkey20261122090503').toString('base64'),
    );
  });
});

describe('buildStkPushPayload', () => {
  it('targets the Paybill with CustomerPayBillOnline and whole KES', () => {
    const payload = buildStkPushPayload({
      shortcode: '174379',
      passkey: 'passkey',
      phone: '254712345678',
      amountKes: 1500,
      callbackUrl: 'https://shop.example.com/api/payments/mpesa/callback',
      accountReference: 'OAS-1234ABCD',
      transactionDesc: 'Oasis supermarket',
      now: new Date(2026, 10, 22, 9, 5, 3),
    });
    expect(payload.TransactionType).toBe('CustomerPayBillOnline');
    expect(payload.Amount).toBe(1500);
    expect(payload.PartyA).toBe('254712345678');
    expect(payload.PartyB).toBe('174379');
    expect(payload.PhoneNumber).toBe('254712345678');
    expect(payload.BusinessShortCode).toBe('174379');
    expect(payload.Timestamp).toBe('20261122090503');
    expect(payload.Password).toBe(Buffer.from('174379passkey20261122090503').toString('base64'));
    expect(payload.AccountReference).toBe('OAS-1234ABCD');
  });
});

describe('buildStkQueryPayload', () => {
  it('queries by checkout request id', () => {
    const payload = buildStkQueryPayload({
      shortcode: '174379',
      passkey: 'passkey',
      checkoutRequestId: 'ws_CO_123',
      now: new Date(2026, 10, 22, 9, 5, 3),
    });
    expect(payload.CheckoutRequestID).toBe('ws_CO_123');
    expect(payload.BusinessShortCode).toBe('174379');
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
