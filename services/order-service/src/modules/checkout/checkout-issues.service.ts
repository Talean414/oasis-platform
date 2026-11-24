import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

const LIMIT = 100;

/** Read-only operational projection. No customer PII or payment references. */
@Injectable()
export class CheckoutIssuesService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const releases = await this.prisma.$queryRaw<{ orderId: string; status: string; since: Date }[]>`
      SELECT s."orderId", o."status"::text AS "status", s."cancellationRequestedAt" AS "since"
      FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId"
      WHERE o."branchId"='boutique' AND o."employeeId"='web-checkout' AND s."cancellationRequestedAt" IS NOT NULL AND s."stockReleasedAt" IS NULL
      ORDER BY s."cancellationRequestedAt", s."orderId" LIMIT ${LIMIT + 1}`;
    const expired = await this.prisma.$queryRaw<{ orderId: string; status: string; since: Date; paymentActivity: boolean }[]>`
      SELECT s."orderId", o."status"::text AS "status", i."holdExpiresAt" AS "since",
        (o."mpesaStkStatus" IS NOT NULL OR o."mpesaCheckoutRequestId" IS NOT NULL OR EXISTS (SELECT 1 FROM "order_payments" p WHERE p."orderId"=o."id") OR EXISTS (SELECT 1 FROM "storefront_payment_preparations" a WHERE a."orderId"=o."id" AND a."state" <> 'ABANDONED')) AS "paymentActivity"
      FROM "storefront_orders" s JOIN "orders" o ON o."id"=s."orderId"
      JOIN "storefront_checkout_intents" i ON i."id"=s."intentId"
      WHERE o."branchId"='boutique' AND o."employeeId"='web-checkout' AND o."status"='PENDING' AND i."status"='ORDERED' AND i."holdExpiresAt" <= clock_timestamp()
      ORDER BY i."holdExpiresAt", s."orderId" LIMIT ${LIMIT + 1}`;
    const paymentPreparations = await this.prisma.$queryRaw<{ orderId: string; preparationId: string; state: string; since: Date; promptKes: string; providerOrderReference: string | null; providerCheckoutRequestId: string | null; providerMerchantRequestId: string | null }[]>`
      SELECT a."orderId", a."id" AS "preparationId", a."state", a."updatedAt" AS "since", a."promptKes"::text AS "promptKes", a."providerOrderReference", a."providerCheckoutRequestId", a."providerMerchantRequestId"
      FROM "storefront_payment_preparations" a JOIN "orders" o ON o."id"=a."orderId"
      WHERE o."branchId"='boutique' AND o."employeeId"='web-checkout' AND a."state" IN ('PREPARED', 'SENDING', 'UNKNOWN')
      ORDER BY CASE a."state" WHEN 'UNKNOWN' THEN 0 WHEN 'SENDING' THEN 1 ELSE 2 END, a."updatedAt", a."id" LIMIT ${LIMIT + 1}`;
    return {
      paymentPreparations: { items: paymentPreparations.slice(0, LIMIT), hasMore: paymentPreparations.length > LIMIT },
      pendingReleases: { items: releases.slice(0, LIMIT), hasMore: releases.length > LIMIT },
      expiredOrders: { items: expired.slice(0, LIMIT), hasMore: expired.length > LIMIT },
    };
  }
}
