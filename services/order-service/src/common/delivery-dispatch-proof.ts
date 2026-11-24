import { z } from 'zod';
import { normalizeKenyanPhone } from './mpesa';

const text = z.string().trim().min(1).max(120);
const base = { actualCostCents: z.number().int().min(0).max(2147483647) };
const schema = z.discriminatedUnion('mode', [
  z.object({ mode: z.literal('DRIVER_HANDOFF'), ...base, vehiclePlate: z.string().trim().toUpperCase().regex(/^K[A-Z]{2}\s?\d{3}[A-Z]$/), driverPhone: z.string().trim().min(1).max(25), photoAssetId: z.string().uuid() }).strict(),
  z.object({ mode: z.literal('RECEIPT_PHOTO'), ...base, photoAssetId: z.string().uuid(), reference: text.nullable() }).strict(),
  z.object({ mode: z.literal('WAYBILL'), ...base, reference: text }).strict(),
]);

/** Validates metadata only; the dispatch service separately decodes, stores and binds photo bytes in the same transaction. */
export function validateDispatchProof(body: unknown) {
  const result = schema.safeParse(body);
  if (!result.success) throw new Error('Invalid dispatch proof');
  if (result.data.mode === 'DRIVER_HANDOFF') {
    let phone: string; try { phone = normalizeKenyanPhone(result.data.driverPhone); } catch { throw new Error('Invalid driver phone'); }
    return { ...result.data, driverPhone: phone, vehiclePlate: result.data.vehiclePlate.replace(/\s+/g, '') };
  }
  return result.data;
}
