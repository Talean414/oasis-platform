// M-Pesa via KCB Buni — pure helpers (Step 4, D9 2026-11-22: KCB Paybill,
// shared shortcode 522522 + Oasis's KCB account as the routing reference).
// Everything network-free lives here so it can be unit-tested without KCB in
// the loop.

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

export interface KcbStkPushRequest {
  /** 2547XXXXXXXX / 2541XXXXXXXX. */
  phoneNumber: string;
  /** Whole KES, as a string. */
  amount: string;
  /** Shared Paybill: "<KCB account>-<orderReference>" (≤20 chars). Own shortcode: the order reference. */
  invoiceNumber: string;
  sharedShortCode: boolean;
  orgShortCode: string;
  orgPassKey: string;
  callbackUrl: string;
  transactionDescription: string;
}

/**
 * Builds the Buni STK push body. With the shared Paybill (522522), funds are
 * routed by the KCB account number, so the invoiceNumber is
 * "<account>-<reference>" — M-Pesa caps it at 20 chars, which is why the
 * order reference is OAS-<8 hex>.
 */
export function buildKcbStkPushPayload(input: {
  phoneNumber: string;
  amountKes: number;
  accountReference: string;
  /** Buni caps transactionDescription at 13 chars — pass the order reference. */
  description: string;
  accountNumber: string;
  sharedShortCode: boolean;
  paybillShortcode: string;
  orgPassKey?: string;
  appBaseUrl: string;
  /** Capability token for the unsigned STK callback route (KCB_STK_CALLBACK_TOKEN). */
  callbackToken?: string;
}): KcbStkPushRequest {
  const reference = input.accountReference;
  if (!Number.isFinite(input.amountKes) || input.amountKes <= 0 || !Number.isSafeInteger(Math.ceil(input.amountKes))) throw new Error('Invalid M-Pesa amount');
  if (!/^[A-Za-z0-9-]+$/.test(reference)) throw new Error('Invalid M-Pesa order reference');
  if (!/^\d+$/.test(input.paybillShortcode)) throw new Error('Invalid M-Pesa shortcode');
  if (input.sharedShortCode && !/^\d+$/.test(input.accountNumber)) throw new Error('Invalid KCB account number');
  const invoiceNumber = input.sharedShortCode ? `${input.accountNumber}-${reference}` : reference;
  // Never truncate a routing/account reference: it could route funds wrongly or
  // collapse distinct orders. Configuration needs correction before any send.
  if (invoiceNumber.length > 20) throw new Error('KCB invoice number exceeds 20 characters');
  const base = input.appBaseUrl.replace(/\/+$/, '');
  const callbackUrl = input.callbackToken
    ? `${base}/api/payments/mpesa/callback?token=${encodeURIComponent(input.callbackToken)}`
    : `${base}/api/payments/mpesa/callback`;
  return {
    phoneNumber: normalizeKenyanPhone(input.phoneNumber),
    amount: String(Math.ceil(input.amountKes)),
    invoiceNumber,
    sharedShortCode: input.sharedShortCode,
    orgShortCode: input.paybillShortcode,
    // Shared shortcode: no org passkey — funds route by account number.
    orgPassKey: input.sharedShortCode ? '' : input.orgPassKey ?? '',
    callbackUrl,
    transactionDescription: input.description.slice(0, 13),
  };
}

// ─── Callback parsing (Buni uses the Daraja stkCallback envelope) ──────────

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

/** Parses the STK callback envelope. Returns null when malformed. */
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

// ─── IPN (direct Paybill payments, no STK) ─────────────────────────────────

export interface ParsedIpn {
  transactionReference: string | null;
  transactionAmount: number | null;
  customerReference: string | null;
  customerName: string | null;
  customerMobileNumber: string | null;
  timestamp: string | null;
}

/** IPN body is parsed leniently — everything is logged, nothing is trusted. */
export function parseIpn(body: any): ParsedIpn {
  const b = body ?? {};
  const amount = Number(b.transactionAmount);
  return {
    transactionReference: typeof b.transactionReference === 'string' ? b.transactionReference : null,
    transactionAmount: Number.isFinite(amount) ? amount : null,
    customerReference: typeof b.customerReference === 'string' ? b.customerReference : null,
    customerName: typeof b.customerName === 'string' ? b.customerName : null,
    customerMobileNumber: b.customerMobileNumber != null ? String(b.customerMobileNumber) : null,
    timestamp: typeof b.timestamp === 'string' ? b.timestamp : null,
  };
}
