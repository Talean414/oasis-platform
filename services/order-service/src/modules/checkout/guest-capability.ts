import { NotFoundException } from '@nestjs/common';
import { createHash, timingSafeEqual } from 'crypto';

/** Client generates 32 random bytes using a CSPRNG, encoded as base64url without padding. */
export function guestCapabilityHash(secret: unknown): string | null {
  if (typeof secret !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(secret)) return null;
  const bytes = Buffer.from(secret, 'base64url');
  if (bytes.length !== 32 || bytes.toString('base64url') !== secret) return null;
  return createHash('sha256').update('oasis-checkout-guest-v1\0').update(bytes).digest('hex');
}

/** Mutating actions must call this on a row locked by their transaction. */
export function assertGuestAccess(row: { guestCapabilityHash: string | null; status: string; expired: boolean } | undefined, hash: string | null, allowed: readonly string[]) {
  const stored = row?.guestCapabilityHash;
  if (!stored || !hash || !/^[0-9a-f]{64}$/.test(stored) || !/^[0-9a-f]{64}$/.test(hash) || !timingSafeEqual(Buffer.from(stored, 'hex'), Buffer.from(hash, 'hex')) || row.expired || !allowed.includes(row.status)) throw new NotFoundException('Checkout unavailable');
}
