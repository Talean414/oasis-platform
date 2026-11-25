-- Idempotency ledger for internal storefront reservation batches. Batch and all
-- item holds are created in one inventory DB transaction. This is not exposed
-- to the public and is not yet connected to checkout or payment.
CREATE TABLE "storefront_reservation_batches" (
  "id" UUID PRIMARY KEY,
  "requestHash" TEXT NOT NULL CHECK (length("requestHash") = 64),
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "storefront_reservation_batch_items" (
  "batchId" UUID NOT NULL REFERENCES "storefront_reservation_batches"("id") ON DELETE RESTRICT,
  "variantId" UUID NOT NULL REFERENCES "product_variants"("id") ON DELETE RESTRICT,
  "reservationId" UUID NOT NULL UNIQUE REFERENCES "inventory_reservations"("id") ON DELETE RESTRICT,
  PRIMARY KEY ("batchId", "variantId")
);
