ALTER TABLE "delivery_carrier_routes" ADD COLUMN "statusVersion" INTEGER NOT NULL DEFAULT 0 CHECK ("statusVersion" >= 0);
CREATE TABLE "delivery_route_status_audit" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "routeId" UUID NOT NULL REFERENCES "delivery_carrier_routes"("id") ON DELETE RESTRICT,
  "version" INTEGER NOT NULL CHECK ("version" > 0),
  "actor" TEXT NOT NULL CHECK (length(trim("actor")) BETWEEN 1 AND 200),
  "previousActive" BOOLEAN NOT NULL,
  "currentActive" BOOLEAN NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  UNIQUE ("routeId", "version")
);
