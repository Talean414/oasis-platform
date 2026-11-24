-- Internal checkout-intent foundation. Not exposed publicly and not an order.
-- An intent cannot reserve stock or initiate payment. Expiry is recorded, but
-- a retention/deletion job must be implemented before public checkout is enabled.
CREATE TABLE "storefront_checkout_intents" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "idempotencyKey" UUID NOT NULL UNIQUE,
  "requestHash" TEXT NOT NULL,
  "request" JSONB NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'DRAFT' CHECK ("status" = 'DRAFT'),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  CHECK (length("requestHash") = 64),
  CHECK ("expiresAt" > "createdAt")
);
CREATE INDEX "storefront_checkout_intents_expires_idx" ON "storefront_checkout_intents" ("expiresAt");
