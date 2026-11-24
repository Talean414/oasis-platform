-- Nullable until an administrator measures each SKU. Never invent dimensions.
ALTER TABLE "delivery_packing_profiles" ADD COLUMN "lengthCm" INTEGER, ADD COLUMN "widthCm" INTEGER, ADD COLUMN "heightCm" INTEGER;
ALTER TABLE "delivery_packing_profiles" ADD CONSTRAINT "delivery_dimensions_complete" CHECK (
  ("lengthCm" IS NULL AND "widthCm" IS NULL AND "heightCm" IS NULL) OR
  ("lengthCm" IS NOT NULL AND "widthCm" IS NOT NULL AND "heightCm" IS NOT NULL AND "lengthCm" BETWEEN 1 AND 10000 AND "widthCm" BETWEEN 1 AND 10000 AND "heightCm" BETWEEN 1 AND 10000)
);
