ALTER TABLE "delivery_carriers" ADD COLUMN "version" INTEGER NOT NULL DEFAULT 0 CHECK ("version" >= 0);
CREATE TABLE "delivery_carrier_audit" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "carrierId" UUID NOT NULL REFERENCES "delivery_carriers"("id") ON DELETE RESTRICT,
  "version" INTEGER NOT NULL CHECK ("version" > 0),
  "actor" TEXT NOT NULL CHECK (length(trim("actor")) BETWEEN 1 AND 200),
  "previousActive" BOOLEAN NOT NULL,
  "currentActive" BOOLEAN NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  UNIQUE ("carrierId", "version")
);
-- Names and modes are defaults, not assertions of coverage, contact details or tariffs.
INSERT INTO "delivery_carriers" ("code", "name", "type", "trackingMode", "active") VALUES
('BOUTIQUE_PICKUP','Boutique pickup','STORE_PICKUP','PICKUP_CODE',false),
('STAGE_SHUTTLE','Stage shuttle','STAGE_SHUTTLE','DRIVER_HANDOFF',false),
('ENA_COACH','ENA Coach','BUS_PARCEL','RECEIPT_PHOTO',false),
('EASY_COACH','Easy Coach','BUS_PARCEL','RECEIPT_PHOTO',false),
('FARGO','Fargo Courier','COURIER','WAYBILL',false)
ON CONFLICT ("code") DO NOTHING;
