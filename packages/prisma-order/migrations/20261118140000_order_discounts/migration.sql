-- Discounts with approval (S6). Discounts inside the branch threshold are
-- approved at once; the rest wait for a manager or branch admin.

CREATE TYPE "DiscountScope" AS ENUM ('LINE', 'ORDER');
CREATE TYPE "DiscountKind" AS ENUM ('PERCENT', 'AMOUNT');
CREATE TYPE "DiscountStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

ALTER TABLE "orders" ADD COLUMN "discountTotal" DECIMAL(12,2) NOT NULL DEFAULT 0;

CREATE TABLE "order_discounts" (
    "id"              UUID NOT NULL DEFAULT uuid_generate_v4(),
    "orderId"         UUID NOT NULL,
    "orderItemId"     UUID,
    "scope"           "DiscountScope" NOT NULL,
    "kind"            "DiscountKind" NOT NULL,
    "value"           DECIMAL(12,2) NOT NULL,
    "amount"          DECIMAL(12,2) NOT NULL DEFAULT 0,
    "status"          "DiscountStatus" NOT NULL DEFAULT 'PENDING',
    "withinThreshold" BOOLEAN NOT NULL DEFAULT false,
    "reason"          TEXT NOT NULL,
    "requestedBy"     TEXT NOT NULL,
    "decidedBy"       TEXT,
    "decidedAt"       TIMESTAMP(3),
    "decisionNote"    TEXT,
    "createdAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "order_discounts_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "order_discounts_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE INDEX "order_discounts_orderId_idx" ON "order_discounts"("orderId");

CREATE TABLE "branch_discount_thresholds" (
    "branchId"   TEXT NOT NULL,
    "maxPercent" DECIMAL(5,2) NOT NULL,
    "maxAmount"  DECIMAL(12,2) NOT NULL,
    "updatedBy"  TEXT NOT NULL,
    "updatedAt"  TIMESTAMP(3) NOT NULL,
    CONSTRAINT "branch_discount_thresholds_pkey" PRIMARY KEY ("branchId")
);
