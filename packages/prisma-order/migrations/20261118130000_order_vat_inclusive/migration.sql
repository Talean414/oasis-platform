-- VAT-inclusive pricing (S5). Prices already include 16% VAT, so totals do not
-- change. The VAT inside each total is stored with the rate used at sale time.
ALTER TABLE "orders"
  ADD COLUMN "vatRate"   DECIMAL(5,2)  NOT NULL DEFAULT 16,
  ADD COLUMN "vatAmount" DECIMAL(12,2) NOT NULL DEFAULT 0;

-- Backfill existing orders: VAT = total × 16 / 116, rounded to the cent.
UPDATE "orders"
SET "vatAmount" = ROUND("total" * 16 / 116, 2),
    "vatRate"   = 16;
