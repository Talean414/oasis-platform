import { generateKeyPairSync, sign } from 'crypto';
import {
  accountAcknowledgement,
  detectIpnKind,
  ipnTransactionReference,
  normalizePem,
  tillAcknowledgement,
  verifyKcbSignature,
} from './kcb-ipn';

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const publicKeyPem = publicKey.export({ type: 'spki', format: 'pem' }).toString();

function signBody(body: string): string {
  return sign('RSA-SHA256', Buffer.from(body, 'utf8'), privateKey).toString('base64');
}

describe('verifyKcbSignature', () => {
  const body = '{"transactionReference":"ABC123","transactionAmount":"1500.00"}';

  it('accepts a valid RSA-SHA256 signature over the raw bytes', () => {
    expect(verifyKcbSignature(Buffer.from(body), signBody(body), publicKeyPem)).toBe(true);
  });

  it('accepts a public key stored with literal \\n escapes', () => {
    const escaped = publicKeyPem.replace(/\n/g, '\\n');
    expect(verifyKcbSignature(Buffer.from(body), signBody(body), escaped)).toBe(true);
  });

  it('rejects a signature over a different body', () => {
    const other = '{"transactionReference":"EVIL999"}';
    expect(verifyKcbSignature(Buffer.from(other), signBody(body), publicKeyPem)).toBe(false);
  });

  it('rejects a tampered signature', () => {
    const sig = signBody(body);
    const tampered = sig.slice(0, -4) + (sig.endsWith('AAAA') ? 'BBBB' : 'AAAA');
    expect(verifyKcbSignature(Buffer.from(body), tampered, publicKeyPem)).toBe(false);
  });

  it('rejects a missing signature without throwing', () => {
    expect(verifyKcbSignature(Buffer.from(body), undefined, publicKeyPem)).toBe(false);
    expect(verifyKcbSignature(Buffer.from(body), '', publicKeyPem)).toBe(false);
  });

  it('throws a readable error when the PEM is unreadable', () => {
    expect(() => verifyKcbSignature(Buffer.from(body), signBody(body), 'not-a-pem')).toThrow(
      /KCB_IPN_PUBLIC_KEY/,
    );
  });
});

describe('detectIpnKind', () => {
  it('detects the account envelope', () => {
    expect(detectIpnKind({ transactionReference: 'X', transactionAmount: '100' })).toBe('account');
    expect(detectIpnKind({ transactionAmount: '100' })).toBe('account');
  });

  it('detects the till envelope', () => {
    expect(detectIpnKind({ requestPayload: { primaryData: {} } })).toBe('till');
  });

  it('detects the validation envelope', () => {
    expect(detectIpnKind({ customerReference: 'c', organizationReference: 'o' })).toBe('validation');
  });

  it('returns undefined for junk', () => {
    expect(detectIpnKind(null)).toBeUndefined();
    expect(detectIpnKind([])).toBeUndefined();
    expect(detectIpnKind('hello')).toBeUndefined();
    expect(detectIpnKind({})).toBeUndefined();
  });
});

describe('ipnTransactionReference', () => {
  it('reads the account reference', () => {
    expect(ipnTransactionReference('account', { transactionReference: 'ABC123' })).toBe('ABC123');
  });

  it('reads the till reference from primaryData with a sensible fallback chain', () => {
    expect(
      ipnTransactionReference('till', {
        requestPayload: { primaryData: { transactionID: 'TID-1' } },
        header: { originatorConversationID: 'FALLBACK' },
      }),
    ).toBe('TID-1');
    expect(
      ipnTransactionReference('till', { header: { originatorConversationID: 'FALLBACK' } }),
    ).toBe('FALLBACK');
  });

  it('reads the validation reference', () => {
    expect(ipnTransactionReference('validation', { customerReference: 'CUST-1' })).toBe('CUST-1');
  });
});

describe('acknowledgements', () => {
  it('account ack has the exact Buni shape', () => {
    expect(accountAcknowledgement('ABC123', 0, 'Notification received')).toEqual({
      transactionID: 'ABC123',
      statusCode: 0,
      statusMessage: 'Notification received',
    });
  });

  it('till ack echoes the inbound header', () => {
    const payload = { header: { messageID: 'MID-1', originatorConversationID: 'OC-1' } };
    expect(tillAcknowledgement(payload, 'TID-1')).toEqual({
      header: { messageID: 'MID-1', originatorConversationID: 'OC-1', statusCode: '0', statusMessage: 'Success' },
      responsePayload: { transactionInfo: { transactionId: 'TID-1' } },
    });
  });
});

describe('normalizePem', () => {
  it('unescapes literal \\n sequences', () => {
    expect(normalizePem('a\\nb')).toBe('a\nb');
    expect(normalizePem('a\nb')).toBe('a\nb');
  });
});
