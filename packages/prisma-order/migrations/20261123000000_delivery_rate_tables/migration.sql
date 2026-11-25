-- Delivery configuration starts empty and disabled. Carrier tariffs and coverage
-- are operational data, not assumptions baked into a deployment.
CREATE TABLE "delivery_channels" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "name" TEXT NOT NULL,
  "method" TEXT NOT NULL,
  "enabled" BOOLEAN NOT NULL DEFAULT FALSE,
  "handlingFeeCents" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "delivery_channel_name_nonempty" CHECK (length(trim("name")) > 0),
  CONSTRAINT "delivery_channel_method_check" CHECK ("method" IN ('BUS', 'COURIER', 'RIDER', 'PICKUP')),
  CONSTRAINT "delivery_channel_handling_check" CHECK ("handlingFeeCents" >= 0)
);

CREATE TABLE "delivery_channel_branches" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "channelId" UUID NOT NULL REFERENCES "delivery_channels"("id") ON DELETE RESTRICT,
  "name" TEXT NOT NULL,
  "town" TEXT NOT NULL,
  "enabled" BOOLEAN NOT NULL DEFAULT FALSE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "delivery_branch_name_nonempty" CHECK (length(trim("name")) > 0),
  CONSTRAINT "delivery_branch_town_nonempty" CHECK (length(trim("town")) > 0),
  CONSTRAINT "delivery_branch_unique" UNIQUE ("channelId", "name", "town")
);

CREATE TABLE "delivery_channel_rate_tiers" (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "branchId" UUID NOT NULL REFERENCES "delivery_channel_branches"("id") ON DELETE RESTRICT,
  "minWeightGrams" INTEGER NOT NULL,
  "maxWeightGrams" INTEGER,
  "bulky" BOOLEAN NOT NULL DEFAULT FALSE,
  "feeCents" INTEGER NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "delivery_tier_weight_check" CHECK ("minWeightGrams" > 0 AND ("maxWeightGrams" IS NULL OR "maxWeightGrams" >= "minWeightGrams")),
  CONSTRAINT "delivery_tier_fee_check" CHECK ("feeCents" >= 0)
);
CREATE INDEX "delivery_branches_channel_idx" ON "delivery_channel_branches" ("channelId");
CREATE INDEX "delivery_tiers_branch_idx" ON "delivery_channel_rate_tiers" ("branchId");
-- Overlaps must be rejected when a rate card is saved. Quotes also fail closed
-- if overlapping tiers reach the database; they never pick an arbitrary rate.
