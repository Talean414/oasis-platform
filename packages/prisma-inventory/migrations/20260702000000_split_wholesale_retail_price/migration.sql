-- Split ProductVariant.price into wholesalePrice and retailPrice.
-- Wholesale/retail are separate selling modes with independently set prices;
-- retailPrice backfills from the existing price so no data is lost.
ALTER TABLE "product_variants" RENAME COLUMN "price" TO "wholesalePrice";
ALTER TABLE "product_variants" ADD COLUMN "retailPrice" DECIMAL(10,2);
UPDATE "product_variants" SET "retailPrice" = "wholesalePrice" WHERE "retailPrice" IS NULL;
ALTER TABLE "product_variants" ALTER COLUMN "retailPrice" SET NOT NULL;
