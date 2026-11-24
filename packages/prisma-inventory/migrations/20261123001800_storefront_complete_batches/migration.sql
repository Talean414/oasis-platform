-- A completed batch is an immutable tombstone for retry-safe whole-bag settlement.
ALTER TABLE "storefront_reservation_batches" DROP CONSTRAINT "storefront_batch_state_check";
ALTER TABLE "storefront_reservation_batches" ADD CONSTRAINT "storefront_batch_state_check" CHECK ("state" IN ('ACTIVE', 'CANCELLED', 'COMPLETED'));
