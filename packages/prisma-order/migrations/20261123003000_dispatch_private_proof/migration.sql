-- Private proof bytes live in the order database, never a public URL or web root.
CREATE TABLE "storefront_dispatch_proof" (
  "orderId" UUID PRIMARY KEY REFERENCES "storefront_orders"("orderId") ON DELETE RESTRICT,
  "mode" TEXT NOT NULL CHECK ("mode" IN ('DRIVER_HANDOFF', 'RECEIPT_PHOTO', 'WAYBILL')),
  "details" JSONB NOT NULL,
  "photo" BYTEA,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
  "createdBy" TEXT NOT NULL,
  CHECK (("mode" = 'WAYBILL' AND "photo" IS NULL) OR ("mode" IN ('DRIVER_HANDOFF', 'RECEIPT_PHOTO') AND "photo" IS NOT NULL AND octet_length("photo") <= 262144))
);
CREATE FUNCTION "reject_dispatch_proof_change"() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'Dispatch proof is immutable'; END; $$;
CREATE TRIGGER "dispatch_proof_immutable" BEFORE UPDATE ON "storefront_dispatch_proof" FOR EACH ROW EXECUTE FUNCTION "reject_dispatch_proof_change"();
