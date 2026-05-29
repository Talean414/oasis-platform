-- Drops the stale (productId, size) unique constraint on product_variants.
-- This was supposed to be dropped in 20260528000002_add_product_size_groups
-- but failed silently due to a case mismatch in the constraint name.
-- The correct constraint (sizeGroupId, size) already exists.
ALTER TABLE product_variants DROP CONSTRAINT IF EXISTS product_variants_product_size_key;
