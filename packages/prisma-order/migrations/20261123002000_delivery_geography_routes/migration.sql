-- Additive, unwired delivery-engine foundation. Existing delivery quotes and
-- immutable order snapshots continue to use their original configuration.
-- Coverage, carriers, stations and prices are deliberately NOT invented.
CREATE TABLE "delivery_counties" (
  "id" SMALLINT PRIMARY KEY CHECK ("id" BETWEEN 1 AND 47),
  "code" TEXT NOT NULL UNIQUE CHECK ("code" ~ '^[0-9]{3}$' AND "code" = lpad("id"::text, 3, '0')),
  "name" TEXT NOT NULL UNIQUE CHECK (length(trim("name")) BETWEEN 1 AND 100)
);
CREATE TABLE "delivery_locations" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "countyId" SMALLINT NOT NULL REFERENCES "delivery_counties"("id") ON DELETE RESTRICT,
  "name" TEXT NOT NULL CHECK (length(trim("name")) BETWEEN 1 AND 120),
  "slug" TEXT NOT NULL UNIQUE CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  "active" BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE ("countyId", "name")
);
CREATE INDEX "delivery_locations_county_idx" ON "delivery_locations" ("countyId", "name");
CREATE TABLE "delivery_carriers" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "code" TEXT NOT NULL UNIQUE CHECK ("code" ~ '^[A-Z][A-Z0-9_]{1,63}$'),
  "name" TEXT NOT NULL CHECK (length(trim("name")) BETWEEN 1 AND 120),
  "type" TEXT NOT NULL CHECK ("type" IN ('STORE_PICKUP','STAGE_SHUTTLE','BUS_PARCEL','COURIER','RIDER')),
  "trackingMode" TEXT NOT NULL CHECK ("trackingMode" IN ('PICKUP_CODE','DRIVER_HANDOFF','RECEIPT_PHOTO','WAYBILL')),
  "active" BOOLEAN NOT NULL DEFAULT FALSE
);
CREATE TABLE "delivery_carrier_stations" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "carrierId" UUID NOT NULL REFERENCES "delivery_carriers"("id") ON DELETE RESTRICT,
  "locationId" UUID NOT NULL REFERENCES "delivery_locations"("id") ON DELETE RESTRICT,
  "name" TEXT NOT NULL CHECK (length(trim("name")) BETWEEN 1 AND 160),
  "landmark" TEXT NOT NULL CHECK (length(trim("landmark")) BETWEEN 1 AND 300),
  "phone" TEXT,
  "supportsPickup" BOOLEAN NOT NULL DEFAULT TRUE,
  "supportsDoor" BOOLEAN NOT NULL DEFAULT FALSE,
  "active" BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT "station_service_check" CHECK ("supportsPickup" OR "supportsDoor"),
  UNIQUE ("carrierId", "locationId", "name"),
  UNIQUE ("id", "carrierId", "locationId")
);
CREATE TABLE "delivery_carrier_routes" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "carrierId" UUID NOT NULL REFERENCES "delivery_carriers"("id") ON DELETE RESTRICT,
  "originLocationId" UUID NOT NULL REFERENCES "delivery_locations"("id") ON DELETE RESTRICT,
  "destinationLocationId" UUID NOT NULL REFERENCES "delivery_locations"("id") ON DELETE RESTRICT,
  "feederFeeCents" INTEGER NOT NULL DEFAULT 0 CHECK ("feederFeeCents" >= 0),
  "transitText" TEXT NOT NULL CHECK (length(trim("transitText")) BETWEEN 1 AND 120),
  "active" BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE ("carrierId", "originLocationId", "destinationLocationId"),
  UNIQUE ("id", "carrierId", "destinationLocationId")
);
CREATE INDEX "delivery_routes_destination_idx" ON "delivery_carrier_routes" ("originLocationId", "destinationLocationId");
-- Explicit association prevents a station on one carrier or destination from
-- being accidentally offered on another route. No coverage is inferred.
CREATE TABLE "delivery_route_stations" (
  "routeId" UUID NOT NULL,
  "stationId" UUID NOT NULL,
  "carrierId" UUID NOT NULL,
  "destinationLocationId" UUID NOT NULL,
  PRIMARY KEY ("routeId", "stationId"),
  FOREIGN KEY ("routeId", "carrierId", "destinationLocationId") REFERENCES "delivery_carrier_routes"("id", "carrierId", "destinationLocationId") ON DELETE RESTRICT,
  FOREIGN KEY ("stationId", "carrierId", "destinationLocationId") REFERENCES "delivery_carrier_stations"("id", "carrierId", "locationId") ON DELETE RESTRICT
);
CREATE TABLE "delivery_route_rates" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "routeId" UUID NOT NULL REFERENCES "delivery_carrier_routes"("id") ON DELETE RESTRICT,
  "minWeightGrams" INTEGER NOT NULL CHECK ("minWeightGrams">0),
  "maxWeightGrams" INTEGER CHECK ("maxWeightGrams" IS NULL OR "maxWeightGrams">="minWeightGrams"),
  "baseFeeCents" INTEGER NOT NULL CHECK ("baseFeeCents">=0),
  "extraKgFeeCents" INTEGER NOT NULL DEFAULT 0 CHECK ("extraKgFeeCents">=0),
  "packagingFeeCents" INTEGER NOT NULL DEFAULT 0 CHECK ("packagingFeeCents">=0)
);
CREATE INDEX "delivery_route_rates_route_idx" ON "delivery_route_rates" ("routeId");
-- Future writer must lock the route and reject overlaps; pricing must also
-- fail closed on ambiguous tiers. This table is not yet exposed or used.
INSERT INTO "delivery_counties" ("id", "code", "name") VALUES
(1,'001','Mombasa'),(2,'002','Kwale'),(3,'003','Kilifi'),(4,'004','Tana River'),(5,'005','Lamu'),(6,'006','Taita Taveta'),(7,'007','Garissa'),(8,'008','Wajir'),(9,'009','Mandera'),(10,'010','Marsabit'),(11,'011','Isiolo'),(12,'012','Meru'),(13,'013','Tharaka Nithi'),(14,'014','Embu'),(15,'015','Kitui'),(16,'016','Machakos'),(17,'017','Makueni'),(18,'018','Nyandarua'),(19,'019','Nyeri'),(20,'020','Kirinyaga'),(21,'021','Murang’a'),(22,'022','Kiambu'),(23,'023','Turkana'),(24,'024','West Pokot'),(25,'025','Samburu'),(26,'026','Trans Nzoia'),(27,'027','Uasin Gishu'),(28,'028','Elgeyo Marakwet'),(29,'029','Nandi'),(30,'030','Baringo'),(31,'031','Laikipia'),(32,'032','Nakuru'),(33,'033','Narok'),(34,'034','Kajiado'),(35,'035','Kericho'),(36,'036','Bomet'),(37,'037','Kakamega'),(38,'038','Vihiga'),(39,'039','Bungoma'),(40,'040','Busia'),(41,'041','Siaya'),(42,'042','Kisumu'),(43,'043','Homa Bay'),(44,'044','Migori'),(45,'045','Kisii'),(46,'046','Nyamira'),(47,'047','Nairobi');
-- Geographic names are not an assertion that any carrier serves them. Active
-- flags stay false until an operator verifies coverage and rates.
INSERT INTO "delivery_locations" ("countyId", "name", "slug") VALUES
(43,'Oyugis Town','oyugis-town'),(43,'Kendu Bay','kendu-bay'),(43,'Homa Bay Town','homa-bay-town'),(43,'Rodi Kopany','rodi-kopany'),(43,'Ndhiwa','ndhiwa'),(43,'Mbita','mbita'),
(42,'Kisumu CBD','kisumu-cbd'),(42,'Ahero','ahero'),(42,'Katito','katito'),(45,'Kisii Town','kisii-town'),(46,'Keroka','keroka'),(44,'Migori Town','migori-town'),(44,'Rongo','rongo'),(44,'Awendo','awendo'),
(47,'Nairobi CBD','nairobi-cbd'),(47,'Eastleigh','eastleigh'),(47,'Westlands','westlands'),(1,'Mombasa CBD','mombasa-cbd'),(32,'Nakuru Town','nakuru-town'),(27,'Eldoret CBD','eldoret-cbd'),(37,'Kakamega Town','kakamega-town'),(39,'Bungoma Town','bungoma-town'),(19,'Nyeri Town','nyeri-town'),(12,'Meru Town','meru-town');
