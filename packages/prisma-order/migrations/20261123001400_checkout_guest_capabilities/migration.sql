-- Guest credentials are high-entropy client-generated secrets; store only SHA-256.
-- Existing internal-only drafts remain unbound and cannot be accessed by a guest.
ALTER TABLE "storefront_checkout_intents" ADD COLUMN "guestCapabilityHash" TEXT;
ALTER TABLE "storefront_checkout_intents" ADD CONSTRAINT "storefront_guest_capability_hash_check" CHECK ("guestCapabilityHash" IS NULL OR "guestCapabilityHash" ~ '^[0-9a-f]{64}$');
