-- Storefront capability configuration. All options begin disabled. This does
-- not bypass the storefront.enabled kill switch or implement checkout.
CREATE TABLE "storefront_settings" (
  "branchId" TEXT PRIMARY KEY CHECK ("branchId" = 'boutique'),
  "catalogueEnabled" BOOLEAN NOT NULL DEFAULT FALSE,
  "pickupEnabled" BOOLEAN NOT NULL DEFAULT FALSE,
  "deliveryEnabled" BOOLEAN NOT NULL DEFAULT FALSE,
  "version" INTEGER NOT NULL DEFAULT 1 CHECK ("version" > 0),
  "updatedBy" TEXT,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "storefront_settings" ("branchId") VALUES ('boutique');
