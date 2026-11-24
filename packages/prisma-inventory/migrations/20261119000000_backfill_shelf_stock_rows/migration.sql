-- Backfill zero-count ShelfStock rows for every SHELF stock location that has
-- no row yet for an existing variant.
--
-- Why: the 2026-07-21 fix (provision ShelfStock rows on size-group creation)
-- only covers groups created AFTER it shipped. Groups created before that fix
-- have no rows until the first transfer/upsert touched them, which makes new
-- branches (Oyugis, Boutique) show empty shelves for existing products.
--
-- Safe to run (idempotent): existing rows are never touched, and re-running
-- inserts nothing new. Mirrors the createSizeGroup behaviour in
-- services/inventory-service/src/modules/products/services/products.service.ts.
-- Uses core functions only (gen_random_uuid, PG13+), no uuid-ossp dependency.

INSERT INTO public.shelf_stock
  (id, "locationId", "variantId", "pairCount", "reservedPairs", "lowStockThreshold", "updatedAt", "createdAt")
SELECT
  gen_random_uuid(),
  sl.id,
  v.id,
  0,          -- pairCount
  0,          -- reservedPairs
  5,          -- lowStockThreshold (matches schema default)
  now(),
  now()
FROM public.stock_locations sl
CROSS JOIN public.product_variants v
WHERE sl.type = 'SHELF'
ON CONFLICT ON CONSTRAINT shelf_stock_location_variant_key DO NOTHING;
