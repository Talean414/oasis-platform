// KCB Buni IPN verification & acknowledgement helpers (Step 4, D9).
//
// The IPN route (registered in the Buni dashboard) IS signed: RSA-SHA256
// over the raw request body, base64, in the `Signature` header, against the
// public key KCB issues with the integration pack. Verify against the raw
// bytes — re-serialising a parsed body breaks the signature.
//
// The STK `callbackUrl` route is NOT signed (Daraja-shaped result, no
// Signature header) — do not apply this module there. That route is gated
// by a capability token (see KCB_STK_CALLBACK_TOKEN).

import { createPublicKey, createVerify } from 'crypto';

/** PEM may arrive with literal "\n" escapes from .env files. */
export function normalizePem(pem: string): string {
  return pem.includes('\\n') ? pem.replace(/\\n/g, '\n') : pem;
}

export function verifyKcbSignature(
  rawBody: Buffer | string,
  signature: string | undefined,
  publicKeyPem: string,
): boolean {
  if (!signature || !signature.trim()) return false;
  if (!publicKeyPem || !publicKeyPem.trim()) {
    throw new Error('KCB_IPN_PUBLIC_KEY is not configured — cannot verify IPN signatures.');
  }
  let key;
  try {
    key = createPublicKey(normalizePem(publicKeyPem));
  } catch (err) {
    throw new Error(
      `KCB_IPN_PUBLIC_KEY could not be read as a PEM (${(err as Error).message}). ` +
        'Paste the whole PEM block KCB issued for your integration.',
    );
  }
  try {
    const verifier = createVerify('RSA-SHA256');
    verifier.update(typeof rawBody === 'string' ? Buffer.from(rawBody, 'utf8') : rawBody);
    verifier.end();
    return verifier.verify(key, signature.trim(), 'base64');
  } catch {
    return false;
  }
}

export type IpnKind = 'till' | 'account' | 'validation';

/** Best-effort classification of the three Buni IPN envelopes. */
export function detectIpnKind(payload: unknown): IpnKind | undefined {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return undefined;
  const body = payload as Record<string, any>;
  if (body['requestPayload'] && typeof body['requestPayload'] === 'object') return 'till';
  if ('transactionReference' in body || 'transactionAmount' in body) return 'account';
  if ('customerReference' in body && 'organizationReference' in body) return 'validation';
  return undefined;
}

/**
 * acknowledgement for TILL IPNs: echoes the inbound header and carries the
 * transaction id under responsePayload.transactionInfo.transactionId.
 */
export function tillAcknowledgement(
  payload: any,
  transactionId: string,
  statusCode = '0',
  statusMessage = 'Success',
) {
  return {
    header: {
      messageID: payload?.header?.messageID ?? '',
      originatorConversationID: payload?.header?.originatorConversationID ?? '',
      statusCode,
      statusMessage,
    },
    responsePayload: {
      transactionInfo: {
        transactionId,
      },
    },
  };
}

/** acknowledgement for ACCOUNT and VALIDATION IPNs. */
export function accountAcknowledgement(
  transactionId: string,
  statusCode: number | string = 0,
  statusMessage = 'Notification received',
) {
  return { transactionID: transactionId, statusCode, statusMessage };
}

/**
 * Extracts the transaction reference we correlate on, per kind.
 * (Field paths follow the Buni IPN envelopes; unknown values yield null
 * and the caller just logs what it saw.)
 */
export function ipnTransactionReference(kind: IpnKind | undefined, payload: any): string | null {
  if (!payload || typeof payload !== 'object') return null;
  if (kind === 'account') {
    const ref = payload.transactionReference;
    return typeof ref === 'string' ? ref : null;
  }
  if (kind === 'till') {
    const ref =
      payload?.requestPayload?.primaryData?.transactionID ??
      payload?.requestPayload?.additionalData?.notificationData?.transactionID ??
      payload?.header?.originatorConversationID ??
      null;
    return ref != null ? String(ref) : null;
  }
  if (kind === 'validation') {
    const ref = payload?.customerReference;
    return ref != null ? String(ref) : null;
  }
  return null;
}
