CREATE TABLE "delivery_station_import_audit" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "actor" TEXT NOT NULL CHECK (length(trim("actor")) BETWEEN 1 AND 200),
  "createdCount" INTEGER NOT NULL CHECK ("createdCount" >= 0),
  "updatedCount" INTEGER NOT NULL CHECK ("updatedCount" >= 0),
  "changes" JSONB NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp()
);
