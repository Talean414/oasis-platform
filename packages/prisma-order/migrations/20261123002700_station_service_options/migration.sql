ALTER TABLE "delivery_carrier_stations" ADD COLUMN "serviceVersion" INTEGER NOT NULL DEFAULT 0 CHECK ("serviceVersion" >= 0);
CREATE TABLE "delivery_station_service_audit" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "stationId" UUID NOT NULL REFERENCES "delivery_carrier_stations"("id") ON DELETE RESTRICT,
  "version" INTEGER NOT NULL CHECK ("version" > 0),
  "actor" TEXT NOT NULL CHECK (length(trim("actor")) BETWEEN 1 AND 200),
  "previous" JSONB NOT NULL,
  "current" JSONB NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  UNIQUE ("stationId", "version")
);
