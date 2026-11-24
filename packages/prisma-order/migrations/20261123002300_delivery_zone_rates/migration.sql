-- New zone pricing is additive and not used for live quotes until the trusted
-- packing and rate-management flows are complete. No unverified rates are seeded.
ALTER TABLE "delivery_locations" ADD COLUMN "rateZone" TEXT CHECK ("rateZone" IS NULL OR "rateZone" IN ('LOCAL_OYUGIS','HIGHWAY_NEAR','CORRIDOR_MAJOR','COAST_LONG','REMOTE_UPCOUNTRY'));
CREATE TABLE "delivery_carrier_zone_rate_cards" (
  "carrierId" UUID NOT NULL REFERENCES "delivery_carriers"("id") ON DELETE RESTRICT,
  "rateZone" TEXT NOT NULL CHECK ("rateZone" IN ('LOCAL_OYUGIS','HIGHWAY_NEAR','CORRIDOR_MAJOR','COAST_LONG','REMOTE_UPCOUNTRY')),
  "version" INTEGER NOT NULL DEFAULT 0 CHECK ("version" >= 0),
  PRIMARY KEY ("carrierId", "rateZone")
);
CREATE TABLE "delivery_carrier_zone_rates" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "carrierId" UUID NOT NULL,
  "rateZone" TEXT NOT NULL,
  "minWeightGrams" INTEGER NOT NULL CHECK ("minWeightGrams" > 0),
  "maxWeightGrams" INTEGER CHECK ("maxWeightGrams" IS NULL OR "maxWeightGrams" >= "minWeightGrams"),
  -- Included allowance may exceed the minimum, and may equal the tier's
  -- upper limit. Extra started kilograms are charged only above this value.
  "includedWeightGrams" INTEGER NOT NULL CHECK ("includedWeightGrams" >= 0 AND ("maxWeightGrams" IS NULL OR "includedWeightGrams" <= "maxWeightGrams")),
  "baseFeeCents" INTEGER NOT NULL CHECK ("baseFeeCents" >= 0),
  "extraKgFeeCents" INTEGER NOT NULL DEFAULT 0 CHECK ("extraKgFeeCents" >= 0),
  "packagingFeeCents" INTEGER NOT NULL DEFAULT 0 CHECK ("packagingFeeCents" >= 0),
  FOREIGN KEY ("carrierId", "rateZone") REFERENCES "delivery_carrier_zone_rate_cards"("carrierId", "rateZone") ON DELETE RESTRICT
);
CREATE INDEX "delivery_carrier_zone_rates_card_idx" ON "delivery_carrier_zone_rates" ("carrierId", "rateZone");
-- Writers must lock the card and validate overlap; readers independently fail
-- closed on ambiguity. Postgres btree_gist isn't available in all environments.
CREATE TABLE "delivery_carrier_zone_rate_audit" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "carrierId" UUID NOT NULL,
  "rateZone" TEXT NOT NULL,
  "version" INTEGER NOT NULL CHECK ("version" > 0),
  "actor" TEXT NOT NULL CHECK (length(trim("actor")) BETWEEN 1 AND 200),
  "previous" JSONB NOT NULL,
  "current" JSONB NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  FOREIGN KEY ("carrierId", "rateZone") REFERENCES "delivery_carrier_zone_rate_cards"("carrierId", "rateZone") ON DELETE RESTRICT,
  UNIQUE ("carrierId", "rateZone", "version")
);
