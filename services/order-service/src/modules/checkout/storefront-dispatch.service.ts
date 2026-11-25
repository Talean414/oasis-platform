import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { z } from 'zod';
import { PrismaService } from '../../prisma/prisma.service';
import { validateDispatchProof } from '../../common/delivery-dispatch-proof';
import { sanitizeDispatchPhoto } from './dispatch-photo';

const uuid = z.string().uuid();
const updateSchema = z.object({
  status: z.enum(['READY', 'DISPATCHED', 'DELIVERED']),
  waybill: z.string().trim().min(1).max(120).nullable(),
  actualCostCents: z.number().int().min(0).max(2147483647).nullable(),
  version: z.number().int().min(0).max(2147483646),
  updatedBy: z.string().trim().min(1).max(200),
  proof: z.unknown().optional(),
}).strict();
type Dispatch = { status: string; waybill: string | null; actualCostCents: number | null; version: number; updatedAt: Date; updatedBy: string };
const transitions: Record<string, string[]> = { READY: ['READY', 'DISPATCHED'], DISPATCHED: ['DISPATCHED', 'DELIVERED'], DELIVERED: ['DELIVERED'] };

/** Internal operations only; customer fees are immutable order snapshots. */
@Injectable()
export class StorefrontDispatchService {
  constructor(private readonly prisma: PrismaService) {}

  /** Keyset pages in UUID order; no customer data in the queue projection. */
  async list(cursor?: string) {
    if (cursor !== undefined && !uuid.safeParse(cursor).success) throw new BadRequestException('Invalid delivery cursor');
    const after = cursor?.toLowerCase() ?? null;
    const rows = await this.prisma.$queryRaw<{ orderId: string; createdAt: Date; dispatchStatus: string; deliverySnapshot: unknown }[]>`
      SELECT s."orderId", s."createdAt", COALESCE(d."status", 'READY') AS "dispatchStatus", s."deliverySnapshot"
      FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId" LEFT JOIN "storefront_dispatch" d ON d."orderId"=s."orderId"
      WHERE s."fulfilment"='DELIVERY' AND o."branchId"='boutique' AND o."employeeId"='web-checkout' AND o."status"='COMPLETED' AND o."total">0
        AND COALESCE((SELECT SUM(p."amountApplied") FROM "order_payments" p WHERE p."orderId"=o."id"),0) >= o."total"
        AND (${after}::uuid IS NULL OR s."orderId" > ${after}::uuid)
      ORDER BY s."orderId" LIMIT 26`;
    const items = rows.slice(0, 25);
    return { items, nextCursor: rows.length > 25 ? items[items.length - 1].orderId : null };
  }

  async get(orderId: string) {
    if (!uuid.safeParse(orderId).success) throw new BadRequestException('Invalid order');
    const rows = await this.prisma.$queryRaw<{ orderStatus: string; deliverySnapshot: unknown; recipientName: string; recipientPhone: string; addressNote: string; status: string | null; waybill: string | null; actualCostCents: number | null; version: number | null; updatedAt: Date | null; updatedBy: string | null }[]>`
      SELECT o."status"::text AS "orderStatus", s."deliverySnapshot", s."recipientName", s."recipientPhone", s."addressNote", d."status", d."waybill", d."actualCostCents", d."version", d."updatedAt", d."updatedBy"
      FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId" LEFT JOIN "storefront_dispatch" d ON d."orderId"=s."orderId"
      WHERE s."orderId"=${orderId.toLowerCase()}::uuid AND s."fulfilment"='DELIVERY' AND o."branchId"='boutique' AND o."employeeId"='web-checkout'`;
    if (!rows.length) throw new NotFoundException('Delivery order not found');
    const row = rows[0];
    const items = await this.prisma.orderItem.findMany({ where: { orderId: orderId.toLowerCase() }, select: { productName: true, productSku: true, size: true, quantity: true }, orderBy: { id: 'asc' } });
    const proof = await this.prisma.$queryRaw<{ mode: string; details: any; createdAt: Date; createdBy: string; hasPhoto: boolean }[]>`SELECT "mode", "details", "createdAt", "createdBy", ("photo" IS NOT NULL) AS "hasPhoto" FROM "storefront_dispatch_proof" WHERE "orderId"=${orderId.toLowerCase()}::uuid`;
    return { proof: proof[0] ?? null, orderId: orderId.toLowerCase(), orderStatus: row.orderStatus, deliverySnapshot: row.deliverySnapshot, recipient: { name: row.recipientName, phone: row.recipientPhone, addressNote: row.addressNote }, items, dispatch: { status: row.status ?? 'READY', waybill: row.waybill, actualCostCents: row.actualCostCents, version: row.version ?? 0, updatedAt: row.updatedAt, updatedBy: row.updatedBy } };
  }

  async photo(orderId: string) {
    if (!uuid.safeParse(orderId).success) throw new BadRequestException('Invalid order');
    const rows = await this.prisma.$queryRaw<{ photo: Buffer }[]>`SELECT p."photo" FROM "storefront_dispatch_proof" p JOIN "storefront_orders" s ON s."orderId"=p."orderId" JOIN "orders" o ON o."id"=s."orderId" WHERE p."orderId"=${orderId.toLowerCase()}::uuid AND p."photo" IS NOT NULL AND o."branchId"='boutique' AND o."employeeId"='web-checkout'`;
    if (!rows.length) throw new NotFoundException('Proof photo not found');
    return { image: Buffer.from(rows[0].photo).toString('base64') };
  }

  async update(orderId: string, body: unknown) {
    const parsed = updateSchema.safeParse(body);
    if (!uuid.safeParse(orderId).success || !parsed.success) throw new BadRequestException('Invalid dispatch update');
    const id = orderId.toLowerCase(); const input = parsed.data;
    let photo: Buffer | null = null; let validated: ReturnType<typeof validateDispatchProof> | null = null;
    if (input.proof !== undefined) {
      const p = input.proof as any;
      if (!p || typeof p !== 'object' || Array.isArray(p)) throw new BadRequestException('Invalid dispatch proof');
      const { photo: photoInput, ...metadata } = p;
      try { validated = validateDispatchProof(metadata.mode === 'WAYBILL' ? metadata : { ...metadata, photoAssetId: '00000000-0000-4000-8000-000000000001' }); } catch { throw new BadRequestException('Invalid dispatch proof'); }
      if (validated.mode !== 'WAYBILL') photo = await sanitizeDispatchPhoto(photoInput);
      else if (photoInput !== undefined) throw new BadRequestException('Unexpected photo');
    }
    return this.prisma.$transaction(async (tx) => {
      // Lock the order and storefront row to serialize first creation and edits.
      const rows = await tx.$queryRaw<{ status: string; total: string; paid: string; deliverySnapshot: unknown }[]>`
        SELECT o."status"::text AS "status", o."total"::text AS "total", s."deliverySnapshot", COALESCE((SELECT SUM(p."amountApplied") FROM "order_payments" p WHERE p."orderId"=o."id"),0)::text AS "paid"
        FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId"
        WHERE s."orderId"=${id}::uuid AND s."fulfilment"='DELIVERY' AND o."branchId"='boutique' AND o."employeeId"='web-checkout' FOR UPDATE OF o, s`;
      if (!rows.length) throw new NotFoundException('Delivery order not found');
      // This check is done in PostgreSQL decimal arithmetic, not floating point.
      const eligible = await tx.$queryRaw<{ eligible: boolean }[]>`SELECT o."status"='COMPLETED' AND COALESCE((SELECT SUM(p."amountApplied") FROM "order_payments" p WHERE p."orderId"=o."id"),0) >= o."total" AND o."total">0 AS "eligible" FROM "orders" o WHERE o."id"=${id}::uuid`;
      if (!eligible[0]?.eligible) throw new ConflictException('Only completed and fully paid delivery orders can be dispatched');

      const existing = await tx.$queryRaw<Dispatch[]>`SELECT "status", "waybill", "actualCostCents", "version", "updatedAt", "updatedBy" FROM "storefront_dispatch" WHERE "orderId"=${id}::uuid`;
      const old = existing[0];
      if ((old?.version ?? 0) !== input.version) throw new ConflictException('Dispatch changed elsewhere; reload before saving');
      if (!transitions[old?.status ?? 'READY']?.includes(input.status)) throw new ConflictException('Invalid dispatch status transition');
      const snapshot = rows[0].deliverySnapshot as any;
      const proofs = await tx.$queryRaw<{ mode: string; details: any }[]>`SELECT "mode", "details" FROM "storefront_dispatch_proof" WHERE "orderId"=${id}::uuid`;
      if (snapshot?.kind === 'ZONE' && input.status !== 'READY') {
        if (!['DRIVER_HANDOFF', 'RECEIPT_PHOTO', 'WAYBILL'].includes(snapshot.trackingMode)) throw new ConflictException('Unknown delivery proof requirement');
        if (proofs.length) {
          if (input.proof !== undefined || proofs[0].mode !== snapshot.trackingMode || input.actualCostCents !== proofs[0].details.actualCostCents || (input.waybill ?? null) !== (proofs[0].details.reference ?? null)) throw new ConflictException('Dispatch proof and recorded cost cannot be changed');
        } else {
          if (!validated || validated.mode !== snapshot.trackingMode || input.actualCostCents !== validated.actualCostCents || (input.waybill ?? null) !== ('reference' in validated ? validated.reference : null)) throw new ConflictException('Carrier-specific dispatch proof and actual cost are required');
          const { photoAssetId: _asset, ...details } = validated as any;
          await tx.$executeRaw`INSERT INTO "storefront_dispatch_proof" ("orderId", "mode", "details", "photo", "createdBy") VALUES (${id}::uuid, ${validated.mode}, ${JSON.stringify(details)}::jsonb, ${photo}, ${input.updatedBy})`;
        }
      } else if (input.proof !== undefined) throw new ConflictException('Proof can only be added at zone dispatch');
      const current = { status: input.status, waybill: input.waybill, actualCostCents: input.actualCostCents, version: input.version + 1 };
      await tx.$executeRaw`INSERT INTO "storefront_dispatch" ("orderId", "status", "waybill", "actualCostCents", "version", "updatedBy") VALUES (${id}::uuid, ${input.status}, ${input.waybill}, ${input.actualCostCents}, ${current.version}, ${input.updatedBy}) ON CONFLICT ("orderId") DO UPDATE SET "status"=EXCLUDED."status", "waybill"=EXCLUDED."waybill", "actualCostCents"=EXCLUDED."actualCostCents", "version"=EXCLUDED."version", "updatedBy"=EXCLUDED."updatedBy", "updatedAt"=clock_timestamp()`;
      await tx.$executeRaw`INSERT INTO "storefront_dispatch_audit" ("orderId", "version", "previous", "current", "actor") VALUES (${id}::uuid, ${current.version}, ${old ? JSON.stringify(old) : null}::jsonb, ${JSON.stringify(current)}::jsonb, ${input.updatedBy})`;
      return current;
    });
  }
}
