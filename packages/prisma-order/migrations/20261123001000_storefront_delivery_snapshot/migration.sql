-- Persist accepted delivery terms separately from product lines. Internal only.
ALTER TABLE "storefront_orders" DROP CONSTRAINT "storefront_orders_fulfilment_check";
ALTER TABLE "storefront_orders" ADD COLUMN "deliverySnapshot" JSONB;
ALTER TABLE "storefront_orders" ADD CONSTRAINT "storefront_orders_fulfilment_check" CHECK (
  ("fulfilment" = 'PICKUP' AND "deliverySnapshot" IS NULL) OR
  ("fulfilment" = 'DELIVERY' AND "deliverySnapshot" IS NOT NULL AND jsonb_typeof("deliverySnapshot") = 'object')
);
