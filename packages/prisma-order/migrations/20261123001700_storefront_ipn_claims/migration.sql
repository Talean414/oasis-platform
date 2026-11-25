-- Internal, verified direct-IPN claims only. Claim, tender, order transition
-- and stock-settlement work are committed together in the order database.
CREATE TABLE "storefront_ipn_claims" (
  "inboxId" UUID PRIMARY KEY REFERENCES "mpesa_ipn_inbox"("id") ON DELETE RESTRICT,
  "orderId" UUID NOT NULL UNIQUE REFERENCES "storefront_orders"("orderId") ON DELETE RESTRICT,
  "paymentId" UUID NOT NULL UNIQUE REFERENCES "order_payments"("id") ON DELETE RESTRICT,
  "claimedBy" TEXT NOT NULL,
  "claimedAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp()
);
CREATE TABLE "storefront_stock_settlement_jobs" (
  "orderId" UUID PRIMARY KEY REFERENCES "storefront_orders"("orderId") ON DELETE RESTRICT,
  "state" TEXT NOT NULL DEFAULT 'PENDING' CHECK ("state" IN ('PENDING', 'DONE')),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp()
);
CREATE INDEX "storefront_stock_settlement_pending_idx" ON "storefront_stock_settlement_jobs" ("createdAt") WHERE "state"='PENDING';
