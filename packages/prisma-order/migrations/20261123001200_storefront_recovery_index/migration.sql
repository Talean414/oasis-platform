CREATE INDEX "storefront_checkout_hold_expiry_idx" ON "storefront_checkout_intents" ("holdExpiresAt", "id") WHERE "status" = 'ORDERED' AND "holdExpiresAt" IS NOT NULL;
