-- Exchanges (Step 8, owner decision D11 2026-11-20: exchange only — never a refund).
-- A completed sale can be exchanged: the returned lines are restocked via
-- RETURN movements and a linked ZERO-VALUE replacement order is created.
--
-- orders.exchangeOfOrderId — points at the original order an
--   exchange replacement was made against. NULL on regular orders.
-- order_items.exchangedQuantity — how many pairs of this line have already
--   been exchanged. Nullable (NULL == 0) so existing history is unchanged.
-- Nullable, no defaults required from the client.

ALTER TABLE "orders" ADD COLUMN "exchangeOfOrderId" uuid;
ALTER TABLE "order_items" ADD COLUMN "exchangedQuantity" integer;

CREATE INDEX orders_exchangeOfOrderId_idx ON orders ("exchangeOfOrderId");
