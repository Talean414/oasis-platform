-- AlterTable
ALTER TABLE "branch_inventory" ADD COLUMN     "lowStockThreshold" INTEGER NOT NULL DEFAULT 10;

-- AlterTable
ALTER TABLE "global_inventory" ADD COLUMN     "lowStockThreshold" INTEGER NOT NULL DEFAULT 50;
