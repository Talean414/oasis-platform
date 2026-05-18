-- CreateEnum
CREATE TYPE "PackagingUnitType" AS ENUM ('PIECE', 'BOX', 'SACK', 'CARTON', 'PACK', 'BUNDLE');

-- CreateTable
CREATE TABLE "product_packaging_units" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "productId" UUID NOT NULL,
    "unitType" "PackagingUnitType" NOT NULL,
    "unitName" TEXT NOT NULL,
    "quantityPerUnit" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "product_packaging_units_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "branch_packaged_inventory" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "branchId" TEXT NOT NULL,
    "productId" UUID NOT NULL,
    "packagingUnitId" UUID NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "branch_packaged_inventory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "product_packaging_units_productId_idx" ON "product_packaging_units"("productId");

-- CreateIndex
CREATE INDEX "branch_packaged_inventory_branchId_idx" ON "branch_packaged_inventory"("branchId");

-- CreateIndex
CREATE INDEX "branch_packaged_inventory_productId_idx" ON "branch_packaged_inventory"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "branch_packaged_inventory_branchId_productId_packagingUnitI_key" ON "branch_packaged_inventory"("branchId", "productId", "packagingUnitId");

-- AddForeignKey
ALTER TABLE "product_packaging_units" ADD CONSTRAINT "product_packaging_units_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "branch_packaged_inventory" ADD CONSTRAINT "branch_packaged_inventory_packagingUnitId_fkey" FOREIGN KEY ("packagingUnitId") REFERENCES "product_packaging_units"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
