-- The inventory schema baseline intentionally creates tables only. The global
-- warehouse location is required by warehouse inventory and transfer endpoints,
-- so seed it for both fresh installs and databases upgrading from the baseline.
-- Keep this idempotent: preserve an existing location and its associated stock.
INSERT INTO public.stock_locations ("branchId", type, "isBoutique")
VALUES ('global', 'WAREHOUSE', false)
ON CONFLICT ("branchId", type) DO NOTHING;
