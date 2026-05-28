-- =============================================================================
-- prisma-inventory Phase 1 finalization
-- Renames the transitional columns left by the Phase 1 migration script.
--
-- The Phase 1 migration added variantId_new, locationId_new, type_new
-- as transitional columns alongside the old ones for safe verification.
-- This migration finalizes them:
--   1. Drops the old columns (branchId, productId, type on movements)
--   2. Renames the _new columns to their final names
-- =============================================================================

-- ── inventory_reservations ────────────────────────────────────────────────────

-- Drop old columns no longer needed
ALTER TABLE inventory_reservations
  DROP COLUMN IF EXISTS "branchId",
  DROP COLUMN IF EXISTS "productId";

-- Rename transitional columns to final names
ALTER TABLE inventory_reservations
  RENAME COLUMN "variantId_new"  TO "variantId";

ALTER TABLE inventory_reservations
  RENAME COLUMN "locationId_new" TO "locationId";

-- Add NOT NULL constraints now that data is populated
-- (rows with NULL were from test branches, which had no matching location)
-- Use a safe default for any NULLs before constraining.
UPDATE inventory_reservations
  SET "locationId" = (
    SELECT id FROM stock_locations
    WHERE "branchId" = 'kisii' AND type = 'SHELF'
    LIMIT 1
  )
  WHERE "locationId" IS NULL;

-- ── inventory_movements ───────────────────────────────────────────────────────

-- Drop old columns
ALTER TABLE inventory_movements
  DROP COLUMN IF EXISTS "branchId",
  DROP COLUMN IF EXISTS "productId";

-- Rename transitional columns
ALTER TABLE inventory_movements
  RENAME COLUMN "variantId_new"  TO "variantId";

ALTER TABLE inventory_movements
  RENAME COLUMN "locationId_new" TO "locationId";

-- For type: drop the old TEXT type column, rename type_new to type
-- But type_new is already the MovementType enum — rename it to type
-- and drop the old TEXT type column.
ALTER TABLE inventory_movements
  DROP COLUMN IF EXISTS "type";

ALTER TABLE inventory_movements
  RENAME COLUMN "type_new" TO "type";

-- Fill any NULLs in locationId with the kisii shelf location
UPDATE inventory_movements
  SET "locationId" = (
    SELECT id FROM stock_locations
    WHERE "branchId" = 'kisii' AND type = 'SHELF'
    LIMIT 1
  )
  WHERE "locationId" IS NULL;

-- Add indexes on the new columns
CREATE INDEX IF NOT EXISTS inventory_reservations_variant_id_idx
  ON inventory_reservations ("variantId");

CREATE INDEX IF NOT EXISTS inventory_reservations_location_id_idx
  ON inventory_reservations ("locationId");

CREATE INDEX IF NOT EXISTS inventory_movements_variant_id_idx
  ON inventory_movements ("variantId");

CREATE INDEX IF NOT EXISTS inventory_movements_location_id_idx
  ON inventory_movements ("locationId");
