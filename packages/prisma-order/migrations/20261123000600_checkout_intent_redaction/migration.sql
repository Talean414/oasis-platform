-- Keep idempotency tombstones while removing expired recipient information.
ALTER TABLE "storefront_checkout_intents" ALTER COLUMN "request" DROP NOT NULL;
ALTER TABLE "storefront_checkout_intents" DROP CONSTRAINT "storefront_checkout_intents_status_check";
ALTER TABLE "storefront_checkout_intents" ADD CONSTRAINT "storefront_checkout_intents_status_check" CHECK ("status" IN ('DRAFT', 'EXPIRED'));
ALTER TABLE "storefront_checkout_intents" ADD CONSTRAINT "storefront_checkout_intents_redaction_check" CHECK (("status" = 'DRAFT' AND "request" IS NOT NULL) OR ("status" = 'EXPIRED' AND "request" IS NULL));
