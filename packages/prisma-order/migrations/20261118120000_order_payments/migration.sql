-- =============================================================================
-- prisma-order: cash payments on orders (S4)
--
-- Each row is one tender entry. amountApplied never exceeds the order balance
-- at the time it was recorded; changeGiven is what was handed back.
-- =============================================================================

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('CASH');

-- CreateTable
CREATE TABLE "order_payments" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "orderId" UUID NOT NULL,
    "method" "PaymentMethod" NOT NULL,
    "amountTendered" DECIMAL(12,2) NOT NULL,
    "amountApplied" DECIMAL(12,2) NOT NULL,
    "changeGiven" DECIMAL(12,2) NOT NULL,
    "recordedBy" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "order_payments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "order_payments_orderId_idx" ON "order_payments"("orderId");

-- AddForeignKey
ALTER TABLE "order_payments" ADD CONSTRAINT "order_payments_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
