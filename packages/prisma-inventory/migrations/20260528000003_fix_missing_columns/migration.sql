-- Fix columns that exist in the Prisma schema but were missing from production 
-- due to the schema rewrite in Phase 2 not including an explicit migration for them.

ALTER TABLE shelf_stock
  ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE packaged_stock
  ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE inventory_movements
  ADD COLUMN IF NOT EXISTS "packagingUnitId" UUID;

ALTER TABLE inventory_movements
  ADD COLUMN IF NOT EXISTS "packagingQty" INTEGER;
