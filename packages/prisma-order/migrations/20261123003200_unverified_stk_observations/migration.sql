-- Token-gated but unsigned: these observations are NEVER payment evidence.
CREATE TABLE "mpesa_stk_observations" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "eventHash" TEXT NOT NULL UNIQUE,
  "checkoutRequestId" TEXT NOT NULL,
  "merchantRequestId" TEXT,
  "resultCode" INTEGER NOT NULL,
  "amountCents" BIGINT,
  "receiptNumber" TEXT,
  "receivedAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  CHECK (length("checkoutRequestId") BETWEEN 1 AND 200),
  CHECK ("amountCents" IS NULL OR ("amountCents">0 AND "amountCents"<=999999999999))
);
CREATE INDEX "mpesa_stk_observations_checkout_idx" ON "mpesa_stk_observations" ("checkoutRequestId", "receivedAt");
