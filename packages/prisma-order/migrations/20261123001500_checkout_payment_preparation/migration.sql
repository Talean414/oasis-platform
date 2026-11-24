-- Internal preparation only. No state in this table means an STK prompt was sent.
CREATE TABLE "storefront_payment_preparations" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orderId" UUID NOT NULL REFERENCES "storefront_orders"("orderId") ON DELETE RESTRICT,
  "requestKey" UUID NOT NULL,
  "state" TEXT NOT NULL CHECK ("state" IN ('PREPARED', 'ABANDONED')),
  "balanceCents" BIGINT NOT NULL CHECK ("balanceCents" > 0),
  "promptKes" BIGINT NOT NULL CHECK ("promptKes" > 0),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  UNIQUE ("orderId", "requestKey")
);
CREATE UNIQUE INDEX "storefront_payment_one_prepared_per_order" ON "storefront_payment_preparations" ("orderId") WHERE "state" = 'PREPARED';
