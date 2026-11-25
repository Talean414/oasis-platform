-- Trusted per-variant package data. Missing data intentionally means delivery
-- cannot be quoted; no estimated/default product weights are inserted.
CREATE TABLE "delivery_packing_profiles" (
  "variantId" UUID PRIMARY KEY REFERENCES "product_variants"("id") ON DELETE RESTRICT,
  "weightGrams" INTEGER NOT NULL CHECK ("weightGrams" > 0 AND "weightGrams" <= 1000000),
  "bulky" BOOLEAN NOT NULL DEFAULT FALSE,
  "updatedBy" TEXT NOT NULL CHECK (length(trim("updatedBy")) > 0),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
