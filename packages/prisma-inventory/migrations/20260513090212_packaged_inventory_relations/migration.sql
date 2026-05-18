/*
  Warnings:

  - Added the required column `branchInventoryId` to the `branch_packaged_inventory` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "branch_packaged_inventory" ADD COLUMN     "branchInventoryId" UUID NOT NULL;

-- CreateIndex
CREATE INDEX "branch_packaged_inventory_branchInventoryId_idx" ON "branch_packaged_inventory"("branchInventoryId");

-- AddForeignKey
ALTER TABLE "branch_packaged_inventory" ADD CONSTRAINT "branch_packaged_inventory_branchInventoryId_fkey" FOREIGN KEY ("branchInventoryId") REFERENCES "branch_inventory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
