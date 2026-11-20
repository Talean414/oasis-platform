-- Retail price negotiation audit (Step 1, owner decision D1 2026-11-20).
-- The listed price at sale time is already snapshotted on the line
-- (order_items."retailPrice"). This adds the employee-supplied reason for
-- charging a different price, kept on the line for audit.
-- Nullable so all existing order history is preserved unchanged.

ALTER TABLE "order_items"
  ADD COLUMN "overrideReason" TEXT;
