-- Cancellation wins even when it arrives before a delayed reserve request.
-- Keep tombstones so a cancelled batch identifier can never be reused.
ALTER TABLE "storefront_reservation_batches" ALTER COLUMN "requestHash" DROP NOT NULL;
ALTER TABLE "storefront_reservation_batches" ADD COLUMN "state" TEXT NOT NULL DEFAULT 'ACTIVE';
ALTER TABLE "storefront_reservation_batches" ADD CONSTRAINT "storefront_batch_state_check" CHECK ("state" IN ('ACTIVE', 'CANCELLED'));
ALTER TABLE "storefront_reservation_batches" ADD CONSTRAINT "storefront_batch_hash_check" CHECK ("state" = 'CANCELLED' OR "requestHash" IS NOT NULL);
