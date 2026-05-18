-- CreateTable
CREATE TABLE "global_inventory" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "productId" UUID NOT NULL,
    "totalAvailable" INTEGER NOT NULL DEFAULT 0,
    "totalReserved" INTEGER NOT NULL DEFAULT 0,
    "totalDamaged" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "global_inventory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "global_inventory_productId_key" ON "global_inventory"("productId");

-- CreateIndex
CREATE INDEX "global_inventory_productId_idx" ON "global_inventory"("productId");

-- AddForeignKey
ALTER TABLE "global_inventory" ADD CONSTRAINT "global_inventory_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
