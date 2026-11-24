-- Once accepted, quoted delivery terms and fulfilment cannot be rewritten by
-- dispatch updates or later rate changes. Operational metadata lives elsewhere.
CREATE FUNCTION "reject_storefront_delivery_terms_change"() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW."deliverySnapshot" IS DISTINCT FROM OLD."deliverySnapshot" OR NEW."fulfilment" IS DISTINCT FROM OLD."fulfilment" OR NEW."quoteHash" IS DISTINCT FROM OLD."quoteHash" THEN
    RAISE EXCEPTION 'Accepted storefront delivery terms are immutable';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER "storefront_delivery_terms_immutable" BEFORE UPDATE ON "storefront_orders" FOR EACH ROW EXECUTE FUNCTION "reject_storefront_delivery_terms_change"();
