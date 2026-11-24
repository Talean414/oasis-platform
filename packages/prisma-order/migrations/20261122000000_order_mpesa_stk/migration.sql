-- M-Pesa STK push support (Step 4, owner decision D9 2026-11-20: Paybill).
--
-- PaymentMethod gains MPESA — payments recorded from a verified Daraja
-- STK callback appear on receipts/audit exactly like cash payments.
--
-- orders gains a single "live STK request" slot: one prompt per sale at a
-- time. A resend supersedes the previous request; the outcome of a completed
-- one is ALWAYS recorded as an order_payments row (method MPESA), only
-- failures and the last attempt's result text live on the order for support.
ALTER TYPE "PaymentMethod" ADD VALUE IF NOT EXISTS 'MPESA';

ALTER TABLE "orders"
  ADD COLUMN "mpesaPhone" TEXT,
  ADD COLUMN "mpesaMerchantRequestId" TEXT,
  ADD COLUMN "mpesaCheckoutRequestId" TEXT,
  ADD COLUMN "mpesaStkStatus" TEXT,
  ADD COLUMN "mpesaStkResultCode" INTEGER,
  ADD COLUMN "mpesaStkResultDesc" TEXT;

CREATE UNIQUE INDEX "orders_mpesaCheckoutRequestId_key" ON "orders" ("mpesaCheckoutRequestId");
