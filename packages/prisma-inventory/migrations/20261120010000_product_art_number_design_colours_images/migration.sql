-- Step 3 — product record fidelity (owner decision D3 2026-11-20).
-- artNumber: the company-issued model number (e.g. 'TN 190'), product-level.
--   SKU remains the internal per-variant fcode used for inventory tracking.
-- design: silhouette/design description (e.g. 'Air Max', 'Derby').
-- colours/images: comma-separated display values for now (storefront phase
--   promotes these to proper tables). Nullable; existing rows untouched.

ALTER TABLE "products"
  ADD COLUMN "artNumber" TEXT,
  ADD COLUMN "design" TEXT,
  ADD COLUMN "colours" TEXT,
  ADD COLUMN "images" TEXT;

CREATE UNIQUE INDEX "products_artNumber_key" ON "products"("artNumber");
