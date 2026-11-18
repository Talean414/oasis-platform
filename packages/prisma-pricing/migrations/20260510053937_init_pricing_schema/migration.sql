CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- CreateEnum
CREATE TYPE "PricingType" AS ENUM ('WHOLESALE', 'RETAIL', 'RECOMMENDED');

-- CreateTable
CREATE TABLE "product_prices" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "branchId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "pricingType" "PricingType" NOT NULL,
    "amount" DECIMAL(12,2) NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'KES',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdBy" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "product_prices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "price_history" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "productPriceId" UUID NOT NULL,
    "branchId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "pricingType" "PricingType" NOT NULL,
    "previousAmount" DECIMAL(12,2),
    "newAmount" DECIMAL(12,2) NOT NULL,
    "changedBy" TEXT NOT NULL,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "price_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recommended_prices" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "branchId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "recommendedAmount" DECIMAL(12,2) NOT NULL,
    "confidenceScore" DOUBLE PRECISION NOT NULL,
    "generatedBy" TEXT NOT NULL,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3),

    CONSTRAINT "recommended_prices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "product_prices_branchId_idx" ON "product_prices"("branchId");

-- CreateIndex
CREATE INDEX "product_prices_productId_idx" ON "product_prices"("productId");

-- CreateIndex
CREATE INDEX "product_prices_pricingType_idx" ON "product_prices"("pricingType");

-- CreateIndex
CREATE INDEX "price_history_productId_idx" ON "price_history"("productId");

-- CreateIndex
CREATE INDEX "price_history_branchId_idx" ON "price_history"("branchId");

-- CreateIndex
CREATE INDEX "recommended_prices_productId_idx" ON "recommended_prices"("productId");

-- CreateIndex
CREATE INDEX "recommended_prices_branchId_idx" ON "recommended_prices"("branchId");
