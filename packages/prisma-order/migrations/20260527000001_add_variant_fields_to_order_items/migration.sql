-- =============================================================================
-- prisma-order Phase 5 migration
-- Adds variant fields to order_items.
--
-- All three columns are nullable — existing order history is preserved
-- exactly as-is. New orders from Phase 5 onwards populate these fields.
-- =============================================================================

ALTER TABLE order_items
  ADD COLUMN "variantId"  TEXT,
  ADD COLUMN "variantSku" TEXT,
  ADD COLUMN "size"       TEXT;

CREATE INDEX IF NOT EXISTS order_items_variant_id_idx ON order_items ("variantId");
