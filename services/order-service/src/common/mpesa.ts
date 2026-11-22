// M-Pesa Daraja STK push — pure helpers (Step 4, D9 2026-11-20: Paybill).
// Everything network-free lives here so it can be unit-tested without
// Safaricom in the loop.

/** Normalise a Kenyan MSISDN to the 2547XXXXXXXX / 2541XXXXXXXX form. */
export function normalizeKenyanPhone(raw: string): string {
  const trimmed = raw.trim().replace(/[\s-]/g, '');
  let s = trimmed;
  if (s.startsWith('+')) s = s.slice(1);
  if (s.startsWith('0')) s = `254${s.slice(1)}`;
  else if (s.startsWith('7') || s.startsWith('1')) s = `254${s}`;
  if (!/^254[17]\d{8}$/.test(s)) {
    throw new Error(`"${raw}" is not a Kenyan mobile number (expected e.g. 0712 345 678).`);
  }
  return s;
}

/** Daraja timestamp format: yyyyMMddHHmmss. */
export function darajaTimestamp(now: Date = new Date()): string {
  const pad = (n: number, width = 2) => String(n).padStart(width, '0');
  return (
    String(now.getFullYear()) +
    pad(now.getMonth() + 1) +
    pad(now.getDate()) +
    pad(now.getHours()) +
    pad(now.getMinutes()) +
    pad(now.getSeconds())
  );
}

/** base64(shortcode + passkey + timestamp) — required by STK push and the query endpoint. */
export function stkPassword(shortcode: string, passkey: string, timestamp: string): string {
  return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
}

export interface StkPushRequest {
  BusinessShortCode: string;
  Password: string;
  Timestamp: string;
  TransactionType: 'CustomerPayBillOnline';
  /** Whole KES. */
  Amount: number;
  PartyA: string;
  PartyB: string;
  PhoneNumber: string;
  CallBackURL: string;
  AccountReference: string;
  TransactionDesc: string;
}

export function buildStkPushPayload(input: {
  shortcode: string;
  passkey: string;
  phone: string;
  amountKes: number;
  callbackUrl: string;
  accountReference: string;
  transactionDesc: string;
  now?: Date;
}): StkPushRequest {
  const timestamp = darajaTimestamp(input.now ?? new Date());
  return {
    BusinessShortCode: input.shortcode,
    Password: stkPassword(input.shortcode, input.passkey, timestamp),
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: input.amountKes,
    PartyA: input.phone,
    PartyB: input.shortcode,
    PhoneNumber: input.phone,
    CallBackURL: input.callbackUrl,
    AccountReference: input.accountReference,
    TransactionDesc: input.transactionDesc,
  };
}

export function buildStkQueryPayload(input: {
  shortcode: string;
  passkey: string;
  checkoutRequestId: string;
  now?: Date;
}) {
  const timestamp = darajaTimestamp(input.now ?? new Date());
  return {
    BusinessShortCode: input.shortcode,
    Password: stkPassword(input.shortcode, input.passkey, timestamp),
    Timestamp: timestamp,
    CheckoutRequestID: input.checkoutRequestId,
  };
}

// ─── Callback parsing ─────────────────────────────────────────────────────

export interface StkCallbackMetadata {
  amountKes?: number;
  receiptNumber?: string;
  transactionDate?: number;
  phoneNumber?: string;
}

export interface ParsedStkCallback {
  merchantRequestId: string | null;
  /** Always present — callbacks without it are treated as malformed. */
  checkoutRequestId: string;
  resultCode: number;
  resultDesc: string;
  metadata: StkCallbackMetadata;
}

/** Parses the Daraja STK callback envelope. Returns null when malformed. */
export function parseStkCallback(body: any): ParsedStkCallback | null {
  const cb = body?.Body?.stkCallback;
  if (!cb || typeof cb !== 'object') return null;
  const checkoutRequestId = typeof cb.CheckoutRequestID === 'string' ? cb.CheckoutRequestID : null;
  if (!checkoutRequestId) return null;

  const resultCode = Number(cb.ResultCode);
  if (!Number.isFinite(resultCode)) return null;

  const metadata: StkCallbackMetadata = {};
  const items = cb.CallbackMetadata?.Item;
  if (Array.isArray(items)) {
    for (const item of items) {
      if (!item || typeof item !== 'object') continue;
      switch (item.Name) {
        case 'Amount':
          if (item.Value !== undefined && item.Value !== null) metadata.amountKes = Number(item.Value);
          break;
        case 'MpesaReceiptNumber':
          if (typeof item.Value === 'string') metadata.receiptNumber = item.Value;
          break;
        case 'TransactionDate':
          metadata.transactionDate = Number(item.Value);
          break;
        case 'PhoneNumber':
          metadata.phoneNumber = String(item.Value);
          break;
      }
    }
  }

  return {
    merchantRequestId: typeof cb.MerchantRequestID === 'string' ? cb.MerchantRequestID : null,
    checkoutRequestId,
    resultCode,
    resultDesc: typeof cb.ResultDesc === 'string' ? cb.ResultDesc : '',
    metadata,
  };
}
