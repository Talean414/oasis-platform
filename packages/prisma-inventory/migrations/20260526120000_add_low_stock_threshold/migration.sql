-- Add per-branch low stock threshold
ALTER TABLE "branch_inventory" ADD COLUMN IF NOT EXISTS "lowStockThreshold" INTEGER NOT NULL DEFAULT 10;

-- Add global warehouse low stock threshold  
ALTER TABLE "global_inventory" ADD COLUMN IF NOT EXISTS "lowStockThreshold" INTEGER NOT NULL DEFAULT 50;
