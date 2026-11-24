-- Internal pickup orders. No public checkout or payment endpoint is enabled.
ALTER TABLE "storefront_checkout_intents" DROP CONSTRAINT "storefront_checkout_intents_status_check";
ALTER TABLE "storefront_checkout_intents" DROP CONSTRAINT "storefront_checkout_intents_redaction_check";
ALTER TABLE "storefront_checkout_intents" ADD CONSTRAINT "storefront_checkout_intents_status_check" CHECK ("status" IN ('DRAFT','HELD','ORDERED','CANCELLED','EXPIRED'));
ALTER TABLE "storefront_checkout_intents" ADD CONSTRAINT "storefront_checkout_intents_redaction_check" CHECK (("status" IN ('DRAFT','HELD') AND "request" IS NOT NULL) OR ("status" IN ('ORDERED','CANCELLED','EXPIRED') AND "request" IS NULL));
CREATE TABLE "storefront_orders" (
  "orderId" UUID PRIMARY KEY REFERENCES "orders"("id") ON DELETE RESTRICT,
  "intentId" UUID NOT NULL UNIQUE REFERENCES "storefront_checkout_intents"("id") ON DELETE RESTRICT,
  "quoteHash" TEXT NOT NULL CHECK (length("quoteHash") = 64),
  "recipientName" TEXT NOT NULL,
  "recipientPhone" TEXT NOT NULL,
  "addressNote" TEXT NOT NULL DEFAULT '',
  "fulfilment" TEXT NOT NULL CHECK ("fulfilment" = 'PICKUP'),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
