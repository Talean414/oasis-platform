-- =============================================================================
-- prisma-inventory Phase 2 migration
-- Adds ProductSizeGroup model for multi-run products (e.g. TN 190 36-41 + 40-45).
--
-- Safe to run on existing data:
-- - All new columns are nullable — existing DEFAULT variants unaffected
-- - The old @@unique([productId, size]) is replaced by @@unique([sizeGroupId, size])
--   but the old unique index is dropped first so no conflicts
-- =============================================================================

-- ── 1. Create product_size_groups table ───────────────────────────────────────

CREATE TABLE product_size_groups (
  id            UUID         NOT NULL DEFAULT uuid_generate_v4(),
  "productId"   UUID         NOT NULL,
  name          TEXT         NOT NULL,
  "sizeRunMin"  INTEGER      NOT NULL,
  "sizeRunMax"  INTEGER      NOT NULL,

  "pairingRuleApplies"     BOOLEAN NOT NULL DEFAULT false,
  "pairingLeniencyEnabled" BOOLEAN NOT NULL DEFAULT false,
  "leniencyScope"          TEXT    NOT NULL DEFAULT 'PER_MIRROR_PAIR',

  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT product_size_groups_pkey PRIMARY KEY (id),
  CONSTRAINT product_size_groups_productId_fkey
    FOREIGN KEY ("productId") REFERENCES products(id),
  CONSTRAINT product_size_groups_productId_name_key
    UNIQUE ("productId", name)
);

CREATE INDEX product_size_groups_product_id_idx
  ON product_size_groups ("productId");

-- ── 2. Add sizeGroupId to product_variants ────────────────────────────────────

ALTER TABLE product_variants
  ADD COLUMN "sizeGroupId" UUID;

ALTER TABLE product_variants
  ADD CONSTRAINT product_variants_sizeGroupId_fkey
    FOREIGN KEY ("sizeGroupId") REFERENCES product_size_groups(id);

-- Drop the old unique constraint that prevents same size in two groups.
-- (productId, size) → replaced by (sizeGroupId, size).
-- The old constraint name may vary — drop by constraint name if known,
-- otherwise drop the index directly.
DROP INDEX IF EXISTS product_variants_productId_size_key;
ALTER TABLE product_variants
  DROP CONSTRAINT IF EXISTS product_variants_productId_size_key;

-- New unique constraint: same size allowed in different size groups.
-- NULL sizeGroupId (DEFAULT variants) are excluded from uniqueness check
-- by Postgres NULL semantics — two NULLs are not considered equal in UNIQUE.
CREATE UNIQUE INDEX product_variants_sizeGroupId_size_key
  ON product_variants ("sizeGroupId", size)
  WHERE "sizeGroupId" IS NOT NULL;

CREATE INDEX product_variants_size_group_id_idx
  ON product_variants ("sizeGroupId");

-- ── 3. Add sizeGroupId to packaging_units ────────────────────────────────────

ALTER TABLE packaging_units
  ADD COLUMN "sizeGroupId" UUID;

ALTER TABLE packaging_units
  ADD CONSTRAINT packaging_units_sizeGroupId_fkey
    FOREIGN KEY ("sizeGroupId") REFERENCES product_size_groups(id);

CREATE INDEX packaging_units_size_group_id_idx
  ON packaging_units ("sizeGroupId");

-- ── 4. Add sizeGroupId to shipments ──────────────────────────────────────────

ALTER TABLE shipments
  ADD COLUMN "sizeGroupId" UUID;

ALTER TABLE shipments
  ADD CONSTRAINT shipments_sizeGroupId_fkey
    FOREIGN KEY ("sizeGroupId") REFERENCES product_size_groups(id);

CREATE INDEX shipments_size_group_id_idx
  ON shipments ("sizeGroupId");

-- ── 5. Verification ───────────────────────────────────────────────────────────

DO $$
BEGIN
  RAISE NOTICE ' ';
  RAISE NOTICE '=== Phase 2 Migration Verification ===';
  RAISE NOTICE 'product_size_groups table: %', (
    SELECT COUNT(*) FROM information_schema.tables
    WHERE table_name = 'product_size_groups'
  );
  RAISE NOTICE 'product_variants.sizeGroupId column: %', (
    SELECT COUNT(*) FROM information_schema.columns
    WHERE table_name = 'product_variants' AND column_name = 'sizeGroupId'
  );
  RAISE NOTICE 'packaging_units.sizeGroupId column: %', (
    SELECT COUNT(*) FROM information_schema.columns
    WHERE table_name = 'packaging_units' AND column_name = 'sizeGroupId'
  );
  RAISE NOTICE 'Existing variants (all should have NULL sizeGroupId): %', (
    SELECT COUNT(*) FROM product_variants WHERE "sizeGroupId" IS NULL
  );
  RAISE NOTICE '=======================================';
  RAISE NOTICE ' ';
END $$;
