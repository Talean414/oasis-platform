-- Operational delivery state is separate from accepted customer charges.
CREATE TABLE "storefront_dispatch" (
  "orderId" UUID PRIMARY KEY REFERENCES "storefront_orders"("orderId") ON DELETE RESTRICT,
  "status" TEXT NOT NULL DEFAULT 'READY' CHECK ("status" IN ('READY', 'DISPATCHED', 'DELIVERED')),
  "waybill" TEXT,
  "actualCostCents" INTEGER CHECK ("actualCostCents" IS NULL OR "actualCostCents" >= 0),
  "version" INTEGER NOT NULL DEFAULT 1 CHECK ("version" >= 1),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  "updatedBy" TEXT NOT NULL
);
CREATE TABLE "storefront_dispatch_audit" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "orderId" UUID NOT NULL REFERENCES "storefront_orders"("orderId") ON DELETE RESTRICT,
  "version" INTEGER NOT NULL,
  "previous" JSONB,
  "current" JSONB NOT NULL,
  "actor" TEXT NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  UNIQUE ("orderId", "version")
);
CREATE INDEX "storefront_dispatch_audit_order_idx" ON "storefront_dispatch_audit" ("orderId", "version");
