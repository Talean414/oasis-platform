-- SENDING and UNKNOWN are deliberately conservative: a prompt may have left
-- the process and must never be resent automatically. No provider call is wired.
ALTER TABLE "storefront_payment_preparations" DROP CONSTRAINT "storefront_payment_preparations_state_check";
ALTER TABLE "storefront_payment_preparations" ADD CONSTRAINT "storefront_payment_preparations_state_check" CHECK ("state" IN ('PREPARED', 'ABANDONED', 'SENDING', 'UNKNOWN'));
DROP INDEX "storefront_payment_one_prepared_per_order";
CREATE UNIQUE INDEX "storefront_payment_one_active_per_order" ON "storefront_payment_preparations" ("orderId") WHERE "state" IN ('PREPARED', 'SENDING', 'UNKNOWN');
CREATE INDEX "storefront_payment_sending_age_idx" ON "storefront_payment_preparations" ("updatedAt") WHERE "state"='SENDING';
