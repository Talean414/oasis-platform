-- Internal sandbox-only attempts. These identifiers are operational evidence,
-- not proof of payment or a cross-channel transaction identity.
ALTER TABLE "storefront_payment_preparations"
  ADD COLUMN "providerOrderReference" TEXT,
  ADD COLUMN "providerCheckoutRequestId" TEXT,
  ADD COLUMN "providerMerchantRequestId" TEXT,
  ADD COLUMN "providerPhone" TEXT;
CREATE UNIQUE INDEX "storefront_payment_provider_reference_key" ON "storefront_payment_preparations" ("providerOrderReference") WHERE "providerOrderReference" IS NOT NULL;
CREATE UNIQUE INDEX "storefront_payment_provider_checkout_key" ON "storefront_payment_preparations" ("providerCheckoutRequestId") WHERE "providerCheckoutRequestId" IS NOT NULL;
