-- Review-after discounts. A branch can let discounts apply at once and have a
-- manager review them afterwards, instead of waiting for approval.

ALTER TABLE "branch_discount_thresholds" ADD COLUMN "reviewAfter" BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE "order_discounts"
  ADD COLUMN "reviewedBy" TEXT,
  ADD COLUMN "reviewedAt" TIMESTAMP(3),
  ADD COLUMN "reviewNote" TEXT;

CREATE INDEX "order_discounts_status_reviewedAt_idx" ON "order_discounts"("status", "reviewedAt");
