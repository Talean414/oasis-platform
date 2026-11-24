-- Verified direct-payment notifications. This is an intake ledger only;
-- no claim or payment credit is enabled by this migration.
CREATE TABLE "mpesa_ipn_inbox" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "transactionReference" TEXT NOT NULL UNIQUE,
  "amountCents" BIGINT NOT NULL CHECK ("amountCents" > 0 AND "amountCents" <= 999999999999),
  "customerReference" TEXT,
  "customerName" TEXT,
  "customerMobileNumber" TEXT,
  "providerTimestamp" TEXT,
  "receivedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ipn_reference_nonempty" CHECK (length(trim("transactionReference")) > 0)
);
CREATE INDEX "mpesa_ipn_inbox_received_idx" ON "mpesa_ipn_inbox" ("receivedAt" DESC);
