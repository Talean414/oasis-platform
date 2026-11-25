-- Internal checkout intent state. No public submission or payment path.
ALTER TABLE "storefront_checkout_intents" DROP CONSTRAINT "storefront_checkout_intents_status_check";
ALTER TABLE "storefront_checkout_intents" DROP CONSTRAINT "storefront_checkout_intents_redaction_check";
ALTER TABLE "storefront_checkout_intents" ADD COLUMN "holdExpiresAt" TIMESTAMPTZ;
ALTER TABLE "storefront_checkout_intents" ADD CONSTRAINT "storefront_checkout_intents_status_check" CHECK ("status" IN ('DRAFT', 'HELD', 'CANCELLED', 'EXPIRED'));
ALTER TABLE "storefront_checkout_intents" ADD CONSTRAINT "storefront_checkout_intents_redaction_check" CHECK (("status" IN ('DRAFT', 'HELD') AND "request" IS NOT NULL) OR ("status" IN ('CANCELLED', 'EXPIRED') AND "request" IS NULL));
