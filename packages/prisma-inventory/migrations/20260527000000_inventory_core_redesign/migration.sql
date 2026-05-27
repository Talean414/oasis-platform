-- =============================================================================
-- OASIS Inventory Core — Phase 1 Migration (v2)
-- Moves existing product/inventory data to the redesigned schema.
--
-- SAFE TO RUN AGAINST: local test container (see README)
-- DO NOT RUN ON PRODUCTION until verified against the test container.
--
-- Root cause fix from v1: old enum types (InventoryMovementType,
-- PackagingUnitType) could not be dropped while columns still referenced
-- them. v2 converts dependent columns to TEXT first, then drops the enums.
-- =============================================================================

BEGIN;

-- ---------------------------------------------------------------------------
-- SAFETY CHECKS
-- ---------------------------------------------------------------------------
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_name = 'products' AND table_schema = 'public'
  ) THEN
    RAISE EXCEPTION 'Safety check failed: products table not found. Wrong database?';
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_name = 'product_variants' AND table_schema = 'public'
  ) THEN
    RAISE EXCEPTION 'Safety check failed: product_variants already exists. Migration already run?';
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- STEP 1a: Convert columns that depend on old enums → TEXT
--          Must happen BEFORE the old enums are dropped.
-- ---------------------------------------------------------------------------

-- inventory_movements.type uses "InventoryMovementType"
ALTER TABLE inventory_movements
  ALTER COLUMN "type" TYPE TEXT USING "type"::TEXT;

-- product_packaging_units.unitType uses "PackagingUnitType"
ALTER TABLE product_packaging_units
  ALTER COLUMN "unitType" TYPE TEXT USING "unitType"::TEXT;

-- ---------------------------------------------------------------------------
-- STEP 1b: Drop old enums (dependencies cleared above)
-- ---------------------------------------------------------------------------

DROP TYPE IF EXISTS "InventoryMovementType";
DROP TYPE IF EXISTS "PackagingUnitType";

-- ---------------------------------------------------------------------------
-- STEP 1c: Create new enum types
-- ---------------------------------------------------------------------------

CREATE TYPE "ProductCategory" AS ENUM (
  'SHOES',
  'ACCESSORIES',
  'CLOTHING'
);

CREATE TYPE "LeniencyScope" AS ENUM (
  'PER_MIRROR_PAIR',
  'WHOLE_RUN'
);

CREATE TYPE "LocationType" AS ENUM (
  'WAREHOUSE',
  'BACK_STORE',
  'SHELF'
);

CREATE TYPE "MovementType" AS ENUM (
  'PURCHASE',
  'WAREHOUSE_TO_BRANCH',
  'BRANCH_TO_BRANCH',
  'CRACK_OPEN',
  'SALE_RETAIL',
  'SALE_WHOLESALE',
  'SALE_WHOLESALE_SOLO',
  'RETURN',
  'ADJUSTMENT',
  'DAMAGE',
  'TRANSFER_OUT',
  'TRANSFER_IN'
);

CREATE TYPE "ShipmentStatus" AS ENUM (
  'PENDING',
  'RECEIVED',
  'CANCELLED'
);

-- ---------------------------------------------------------------------------
-- STEP 2: Alter products — add new catalog columns (sku stays for now)
-- ---------------------------------------------------------------------------

ALTER TABLE products
  ADD COLUMN "category"               "ProductCategory" NOT NULL DEFAULT 'SHOES',
  ADD COLUMN "sizeRunMin"             INT,
  ADD COLUMN "sizeRunMax"             INT,
  ADD COLUMN "pairingRuleApplies"     BOOLEAN           NOT NULL DEFAULT TRUE,
  ADD COLUMN "pairingLeniencyEnabled" BOOLEAN           NOT NULL DEFAULT FALSE,
  ADD COLUMN "leniencyScope"          "LeniencyScope"   NOT NULL DEFAULT 'PER_MIRROR_PAIR';

-- ---------------------------------------------------------------------------
-- STEP 3: Create new tables
-- ---------------------------------------------------------------------------

-- product_variants
CREATE TABLE product_variants (
  "id"        UUID          NOT NULL DEFAULT uuid_generate_v4(),
  "productId" UUID          NOT NULL,
  "sku"       TEXT          NOT NULL,
  "size"      TEXT          NOT NULL,
  "price"     DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  "createdAt" TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ   NOT NULL DEFAULT NOW(),

  CONSTRAINT product_variants_pkey             PRIMARY KEY ("id"),
  CONSTRAINT product_variants_sku_key          UNIQUE ("sku"),
  CONSTRAINT product_variants_product_size_key UNIQUE ("productId", "size"),
  CONSTRAINT product_variants_product_fkey     FOREIGN KEY ("productId")
    REFERENCES products("id")
);

CREATE INDEX product_variants_product_id_idx ON product_variants ("productId");
CREATE INDEX product_variants_sku_idx        ON product_variants ("sku");

-- packaging_units (nestable — replaces product_packaging_units)
CREATE TABLE packaging_units (
  "id"             UUID        NOT NULL DEFAULT uuid_generate_v4(),
  "productId"      UUID        NOT NULL,
  "unitType"       TEXT        NOT NULL,
  "name"           TEXT        NOT NULL,
  "containsUnitId" UUID,
  "countOfChild"   INT         NOT NULL,
  "createdAt"      TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT packaging_units_pkey        PRIMARY KEY ("id"),
  CONSTRAINT packaging_units_product_fkey FOREIGN KEY ("productId")
    REFERENCES products("id"),
  CONSTRAINT packaging_units_parent_fkey  FOREIGN KEY ("containsUnitId")
    REFERENCES packaging_units("id")
);

CREATE INDEX packaging_units_product_id_idx ON packaging_units ("productId");

-- stock_locations
CREATE TABLE stock_locations (
  "id"         UUID           NOT NULL DEFAULT uuid_generate_v4(),
  "branchId"   TEXT           NOT NULL,
  "type"       "LocationType" NOT NULL,
  "isBoutique" BOOLEAN        NOT NULL DEFAULT FALSE,
  "createdAt"  TIMESTAMPTZ    NOT NULL DEFAULT NOW(),

  CONSTRAINT stock_locations_pkey             PRIMARY KEY ("id"),
  CONSTRAINT stock_locations_branch_type_key  UNIQUE ("branchId", "type")
);

CREATE INDEX stock_locations_branch_id_idx ON stock_locations ("branchId");
CREATE INDEX stock_locations_type_idx      ON stock_locations ("type");

-- packaged_stock (WAREHOUSE and BACK_STORE — whole units)
CREATE TABLE packaged_stock (
  "id"            UUID        NOT NULL DEFAULT uuid_generate_v4(),
  "locationId"    UUID        NOT NULL,
  "variantId"     UUID        NOT NULL,
  "unitId"        UUID        NOT NULL,
  "unitCount"     INT         NOT NULL DEFAULT 0,
  "reservedUnits" INT         NOT NULL DEFAULT 0,
  "updatedAt"     TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT packaged_stock_pkey                    PRIMARY KEY ("id"),
  CONSTRAINT packaged_stock_location_variant_unit_key
    UNIQUE ("locationId", "variantId", "unitId"),
  CONSTRAINT packaged_stock_location_fkey FOREIGN KEY ("locationId")
    REFERENCES stock_locations("id"),
  CONSTRAINT packaged_stock_variant_fkey  FOREIGN KEY ("variantId")
    REFERENCES product_variants("id"),
  CONSTRAINT packaged_stock_unit_fkey     FOREIGN KEY ("unitId")
    REFERENCES packaging_units("id")
);

CREATE INDEX packaged_stock_location_id_idx ON packaged_stock ("locationId");
CREATE INDEX packaged_stock_variant_id_idx  ON packaged_stock ("variantId");

-- shelf_stock (SHELF — loose pairs per variant)
CREATE TABLE shelf_stock (
  "id"                UUID        NOT NULL DEFAULT uuid_generate_v4(),
  "locationId"        UUID        NOT NULL,
  "variantId"         UUID        NOT NULL,
  "pairCount"         INT         NOT NULL DEFAULT 0,
  "reservedPairs"     INT         NOT NULL DEFAULT 0,
  "lowStockThreshold" INT         NOT NULL DEFAULT 5,
  "updatedAt"         TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT shelf_stock_pkey                  PRIMARY KEY ("id"),
  CONSTRAINT shelf_stock_location_variant_key  UNIQUE ("locationId", "variantId"),
  CONSTRAINT shelf_stock_location_fkey FOREIGN KEY ("locationId")
    REFERENCES stock_locations("id"),
  CONSTRAINT shelf_stock_variant_fkey  FOREIGN KEY ("variantId")
    REFERENCES product_variants("id")
);

CREATE INDEX shelf_stock_location_id_idx ON shelf_stock ("locationId");
CREATE INDEX shelf_stock_variant_id_idx  ON shelf_stock ("variantId");

-- boutique_color_counts (boutique shelf only)
CREATE TABLE boutique_color_counts (
  "id"           UUID        NOT NULL DEFAULT uuid_generate_v4(),
  "shelfStockId" UUID        NOT NULL,
  "color"        TEXT        NOT NULL,
  "pairCount"    INT         NOT NULL DEFAULT 0,
  "updatedAt"    TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT boutique_color_counts_pkey            PRIMARY KEY ("id"),
  CONSTRAINT boutique_color_counts_shelf_color_key UNIQUE ("shelfStockId", "color"),
  CONSTRAINT boutique_color_counts_shelf_fkey      FOREIGN KEY ("shelfStockId")
    REFERENCES shelf_stock("id")
);

CREATE INDEX boutique_color_counts_shelf_stock_id_idx
  ON boutique_color_counts ("shelfStockId");

-- shipments
CREATE TABLE shipments (
  "id"              UUID             NOT NULL DEFAULT uuid_generate_v4(),
  "productId"       UUID             NOT NULL,
  "locationId"      UUID             NOT NULL,
  "packagingUnitId" UUID             NOT NULL,
  "status"          "ShipmentStatus" NOT NULL DEFAULT 'PENDING',
  "reference"       TEXT,
  "receivedBy"      TEXT             NOT NULL,
  "receivedAt"      TIMESTAMPTZ      NOT NULL DEFAULT NOW(),
  "notes"           TEXT,

  CONSTRAINT shipments_pkey             PRIMARY KEY ("id"),
  CONSTRAINT shipments_product_fkey     FOREIGN KEY ("productId")
    REFERENCES products("id"),
  CONSTRAINT shipments_location_fkey    FOREIGN KEY ("locationId")
    REFERENCES stock_locations("id"),
  CONSTRAINT shipments_packaging_fkey   FOREIGN KEY ("packagingUnitId")
    REFERENCES packaging_units("id")
);

CREATE INDEX shipments_product_id_idx  ON shipments ("productId");
CREATE INDEX shipments_location_id_idx ON shipments ("locationId");
CREATE INDEX shipments_received_at_idx ON shipments ("receivedAt");

-- shipment_lines (per-size pair count — never color)
CREATE TABLE shipment_lines (
  "id"         UUID NOT NULL DEFAULT uuid_generate_v4(),
  "shipmentId" UUID NOT NULL,
  "variantId"  UUID NOT NULL,
  "pairCount"  INT  NOT NULL,

  CONSTRAINT shipment_lines_pkey                   PRIMARY KEY ("id"),
  CONSTRAINT shipment_lines_shipment_variant_key   UNIQUE ("shipmentId", "variantId"),
  CONSTRAINT shipment_lines_shipment_fkey FOREIGN KEY ("shipmentId")
    REFERENCES shipments("id"),
  CONSTRAINT shipment_lines_variant_fkey  FOREIGN KEY ("variantId")
    REFERENCES product_variants("id")
);

CREATE INDEX shipment_lines_shipment_id_idx ON shipment_lines ("shipmentId");
CREATE INDEX shipment_lines_variant_id_idx  ON shipment_lines ("variantId");

-- ---------------------------------------------------------------------------
-- STEP 4: Seed the three real stock locations
-- ---------------------------------------------------------------------------

INSERT INTO stock_locations ("branchId", "type", "isBoutique") VALUES
  ('global',   'WAREHOUSE',  FALSE),
  ('kisii',    'BACK_STORE', FALSE),
  ('kisii',    'SHELF',      FALSE),
  ('oyugis',   'BACK_STORE', FALSE),
  ('oyugis',   'SHELF',      FALSE),
  ('boutique', 'SHELF',      TRUE);

-- ---------------------------------------------------------------------------
-- STEP 5: Create one DEFAULT variant per existing product
--         SKU carried from product; price = 0.00 (set via admin after migration)
-- ---------------------------------------------------------------------------

INSERT INTO product_variants ("productId", "sku", "size", "price")
SELECT "id", "sku", 'DEFAULT', 0.00
FROM products;

-- Temp map: productId → variantId (used in subsequent steps)
CREATE TEMP TABLE _variant_map AS
SELECT pv."id" AS "variantId", pv."productId"
FROM product_variants pv;

-- ---------------------------------------------------------------------------
-- STEP 6: Migrate branch_inventory → shelf_stock
--
--   "kisii" row (real data)     → kisii SHELF location    ✓ migrated
--   "branch-kisii" row          → discarded (test data)
--   "branch-nairobi-west" row   → discarded (test data)
-- ---------------------------------------------------------------------------

INSERT INTO shelf_stock ("locationId", "variantId", "pairCount", "reservedPairs", "lowStockThreshold")
SELECT
  sl."id",
  vm."variantId",
  bi."availableQuantity",
  bi."reservedQuantity",
  5
FROM branch_inventory bi
JOIN _variant_map vm    ON vm."productId" = bi."productId"
JOIN stock_locations sl ON sl."branchId" = 'kisii' AND sl."type" = 'SHELF'
WHERE bi."branchId" = 'kisii';

-- ---------------------------------------------------------------------------
-- STEP 7: Migrate global_inventory → warehouse shelf_stock
--
-- PackagedStock requires a packagingUnitId FK which can't be set until
-- packaging units are configured via the admin. The global stock is
-- held as a temporary shelf_stock row on the warehouse location instead.
-- Re-book it into proper PackagedStock after packaging is configured.
--
-- TN-370: totalAvailable = 20 (suspicious vs kisii shelf count of 1129)
-- TN-190: NULL counts — nothing to migrate
--
-- An ADJUSTMENT movement is written to the audit trail flagging the
-- discrepancy for manual reconciliation.
-- ---------------------------------------------------------------------------

INSERT INTO shelf_stock ("locationId", "variantId", "pairCount", "reservedPairs", "lowStockThreshold")
SELECT
  sl."id",
  vm."variantId",
  COALESCE(gi."totalAvailable", 0),
  COALESCE(gi."totalReserved",  0),
  5
FROM global_inventory gi
JOIN _variant_map vm    ON vm."productId" = gi."productId"
JOIN stock_locations sl ON sl."branchId" = 'global' AND sl."type" = 'WAREHOUSE'
WHERE COALESCE(gi."totalAvailable", 0) > 0;

-- Audit entry flagging the reconciliation need
INSERT INTO inventory_movements (
  "branchId", "productId", "type", "quantity", "reason", "performedBy", "referenceId"
)
SELECT
  'global',
  gi."productId",
  'ADJUSTMENT',
  COALESCE(gi."totalAvailable", 0),
  'MIGRATION v2: global_inventory carried forward as pairs pending packaging re-book. '
  || 'WARNING — global count (20) vs kisii shelf count (1129) discrepancy detected. '
  || 'Reconcile with a physical stock count before next purchase order.',
  'system:migration-phase1',
  'migration-phase1'
FROM global_inventory gi
WHERE COALESCE(gi."totalAvailable", 0) > 0;

-- ---------------------------------------------------------------------------
-- STEP 8: Re-key inventory_movements → add variantId + locationId columns
--         type column already converted to TEXT in Step 1a — now retype
--         to the new MovementType enum with a value mapping.
-- ---------------------------------------------------------------------------

ALTER TABLE inventory_movements
  ADD COLUMN "variantId_new"  UUID,
  ADD COLUMN "locationId_new" UUID,
  ADD COLUMN "type_new"       "MovementType";

UPDATE inventory_movements im
SET
  "variantId_new"  = vm."variantId",
  "locationId_new" = sl."id",
  "type_new" = CASE im."type"
    WHEN 'PURCHASE'     THEN 'PURCHASE'::"MovementType"
    WHEN 'SALE'         THEN 'SALE_RETAIL'::"MovementType"
    WHEN 'ADJUSTMENT'   THEN 'ADJUSTMENT'::"MovementType"
    WHEN 'TRANSFER_IN'  THEN 'TRANSFER_IN'::"MovementType"
    WHEN 'TRANSFER_OUT' THEN 'TRANSFER_OUT'::"MovementType"
    WHEN 'DAMAGE'       THEN 'DAMAGE'::"MovementType"
    WHEN 'RETURN'       THEN 'RETURN'::"MovementType"
    ELSE                     'ADJUSTMENT'::"MovementType"
  END
FROM _variant_map vm,
     stock_locations sl
WHERE vm."productId" = im."productId"
  AND sl."branchId" = 'kisii'
  AND sl."type"     = 'SHELF';

-- ---------------------------------------------------------------------------
-- STEP 9: Re-key inventory_reservations → add variantId + locationId columns
-- ---------------------------------------------------------------------------

ALTER TABLE inventory_reservations
  ADD COLUMN "variantId_new"  UUID,
  ADD COLUMN "locationId_new" UUID;

UPDATE inventory_reservations ir
SET
  "variantId_new"  = vm."variantId",
  "locationId_new" = sl."id"
FROM _variant_map vm,
     stock_locations sl
WHERE vm."productId" = ir."productId"
  AND sl."branchId" = 'kisii'
  AND sl."type"     = 'SHELF';

-- ---------------------------------------------------------------------------
-- STEP 10: Drop sku from products (now lives on product_variants)
-- ---------------------------------------------------------------------------

DROP INDEX IF EXISTS products_sku_idx;
ALTER TABLE products DROP COLUMN "sku";

-- ---------------------------------------------------------------------------
-- STEP 11: Drop old tables
-- ---------------------------------------------------------------------------

DROP TABLE IF EXISTS branch_packaged_inventory;
DROP TABLE IF EXISTS product_packaging_units;
DROP TABLE         global_inventory;
DROP TABLE         branch_inventory;

-- ---------------------------------------------------------------------------
-- STEP 12: Verification
-- ---------------------------------------------------------------------------

DO $$
DECLARE
  v_products     INT;
  v_variants     INT;
  v_locations    INT;
  v_shelf_rows   INT;
  v_movements    INT;
BEGIN
  SELECT COUNT(*) INTO v_products   FROM products;
  SELECT COUNT(*) INTO v_variants   FROM product_variants;
  SELECT COUNT(*) INTO v_locations  FROM stock_locations;
  SELECT COUNT(*) INTO v_shelf_rows FROM shelf_stock;
  SELECT COUNT(*) INTO v_movements  FROM inventory_movements;

  RAISE NOTICE '';
  RAISE NOTICE '=== Migration Phase 1 Verification ===';
  RAISE NOTICE 'Products:          % (expected 2)', v_products;
  RAISE NOTICE 'Variants:          % (expected 2 — one DEFAULT per product)', v_variants;
  RAISE NOTICE 'Stock locations:   % (expected 6)', v_locations;
  RAISE NOTICE 'Shelf stock rows:  % (expected 2 — kisii + warehouse)', v_shelf_rows;
  RAISE NOTICE 'Movements:         % rows carried forward', v_movements;
  RAISE NOTICE '=======================================';
  RAISE NOTICE '';
  RAISE NOTICE 'ACTION REQUIRED after commit:';
  RAISE NOTICE '  1. Reconcile global stock (20 pairs) vs kisii shelf (1129 pairs) — physical count needed';
  RAISE NOTICE '  2. Set real prices on both variants (currently 0.00)';
  RAISE NOTICE '  3. Configure size runs via admin panel (both products have DEFAULT size)';
  RAISE NOTICE '  4. Configure packaging units via admin panel';
  RAISE NOTICE '  5. Reclassify any SALE movements that were wholesale (mapped to SALE_RETAIL by default)';

  IF v_products  != 2 THEN RAISE EXCEPTION 'FAIL: expected 2 products, got %',   v_products;  END IF;
  IF v_variants  != 2 THEN RAISE EXCEPTION 'FAIL: expected 2 variants, got %',   v_variants;  END IF;
  IF v_locations != 6 THEN RAISE EXCEPTION 'FAIL: expected 6 locations, got %',  v_locations; END IF;
  IF v_shelf_rows < 1 THEN RAISE EXCEPTION 'FAIL: no shelf stock rows created';               END IF;
END $$;

COMMIT;

-- =============================================================================
-- POST-MIGRATION CHECKLIST (after commit)
-- =============================================================================
-- 1. RECONCILE GLOBAL STOCK
--    Global showed 20 pairs for TN-370; kisii shelf shows 1129.
--    Run a physical count and correct via admin.
--
-- 2. SET PRICES
--    Both variants have price = 0.00. Set real prices before any sales.
--
-- 3. CONFIGURE SIZE RUNS
--    Both products have a single DEFAULT variant. Set sizeRunMin/sizeRunMax
--    via admin to generate real size variants (e.g. TN 190: 36–45).
--    Reassign shelf stock to correct sizes, then delete DEFAULT variants.
--
-- 4. CONFIGURE PACKAGING UNITS
--    No packaging units exist yet. Define sack/box/dozen per product so
--    CRACK_OPEN and PURCHASE movements work correctly.
--
-- 5. RECLASSIFY WHOLESALE MOVEMENTS
--    All old SALE movements mapped to SALE_RETAIL. Update any wholesale
--    sales to SALE_WHOLESALE via admin if needed.
-- =============================================================================
