-- Launch policy: no door service. Existing door-only stations are paused,
-- never silently converted into pickup stations. Retain an audit trail.
ALTER TABLE "delivery_carrier_stations" DROP CONSTRAINT "station_service_check";
WITH changed AS (
  SELECT "id", "active", "supportsPickup", "supportsDoor", "serviceVersion"
  FROM "delivery_carrier_stations" WHERE "supportsDoor" = true FOR UPDATE
), updated AS (
  UPDATE "delivery_carrier_stations" s
  SET "supportsDoor"=false, "active"=CASE WHEN s."supportsPickup" THEN s."active" ELSE false END, "serviceVersion"=s."serviceVersion"+1
  FROM changed c WHERE s."id"=c."id"
  RETURNING s."id", s."active", s."supportsPickup", s."supportsDoor", s."serviceVersion"
)
INSERT INTO "delivery_station_service_audit" ("stationId", "version", "actor", "previous", "current")
SELECT u."id", u."serviceVersion", 'migration:door-delivery-off',
  jsonb_build_object('active',c."active",'supportsPickup',c."supportsPickup",'supportsDoor',c."supportsDoor"),
  jsonb_build_object('active',u."active",'supportsPickup',u."supportsPickup",'supportsDoor',u."supportsDoor")
FROM updated u JOIN changed c ON c."id"=u."id";
ALTER TABLE "delivery_carrier_stations" ADD CONSTRAINT "station_launch_pickup_only" CHECK (NOT "supportsDoor" AND (NOT "active" OR "supportsPickup"));
