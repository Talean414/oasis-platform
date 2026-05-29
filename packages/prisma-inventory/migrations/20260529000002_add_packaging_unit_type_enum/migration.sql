-- Creates the PackagingUnitType enum that was defined in the schema
-- but never included in a migration file.
CREATE TYPE "PackagingUnitType" AS ENUM (
  'SACK', 'BOX', 'DOZEN', 'CARTON', 'PACK', 'BUNDLE'
);
