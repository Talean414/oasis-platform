-- Unwired provider-identity prototype. Nothing here verifies callback signatures.
-- Reference equivalence across KCB STK and IPN still needs sandbox validation.
CREATE TABLE "mpesa_provider_transactions" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "providerReference" TEXT NOT NULL UNIQUE CHECK (length("providerReference") BETWEEN 1 AND 128 AND "providerReference" = trim("providerReference")),
  "amountCents" BIGINT NOT NULL CHECK ("amountCents" > 0 AND "amountCents" <= 999999999999),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp()
);
CREATE TABLE "mpesa_provider_observations" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "transactionId" UUID NOT NULL REFERENCES "mpesa_provider_transactions"("id") ON DELETE RESTRICT,
  "channel" TEXT NOT NULL CHECK ("channel" IN ('SIGNED_IPN', 'UNSIGNED_STK')),
  "eventKey" TEXT NOT NULL CHECK (length("eventKey") BETWEEN 1 AND 128 AND "eventKey" = trim("eventKey")),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  UNIQUE ("channel", "eventKey")
);
CREATE INDEX "mpesa_provider_observations_transaction_idx" ON "mpesa_provider_observations" ("transactionId");
CREATE TABLE "mpesa_provider_allocations" (
  "transactionId" UUID PRIMARY KEY REFERENCES "mpesa_provider_transactions"("id") ON DELETE RESTRICT,
  "paymentId" UUID NOT NULL UNIQUE REFERENCES "order_payments"("id") ON DELETE RESTRICT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp()
);
