-- Inventory schema baseline (replaces the 14 earlier migrations).
--
-- Why: the earlier chain could not build an empty database. It also drifted
-- from schema.prisma (Shipment/ShipmentLine columns, packaged_stock.reservedUnits,
-- several indexes, enum and nullability differences) and contained one-off
-- data checks for the Kisii production data. This baseline is the schema
-- schema.prisma describes, verified column-by-column, index-by-index and
-- enum-by-enum against it. It contains no data.
--
-- Existing databases built from the old chain must be reset (test data only).
-- Old migrations remain in git history at commit db73035.

-- PostgreSQL database dump

-- Dumped from database version 16.15
-- Dumped by pg_dump version 16.2

-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;

-- Name: LeniencyScope; Type: TYPE; Schema: public; Owner: -

CREATE TYPE public."LeniencyScope" AS ENUM (
    'PER_MIRROR_PAIR',
    'WHOLE_RUN'
);

-- Name: LocationType; Type: TYPE; Schema: public; Owner: -

CREATE TYPE public."LocationType" AS ENUM (
    'WAREHOUSE',
    'BACK_STORE',
    'SHELF'
);

-- Name: MovementType; Type: TYPE; Schema: public; Owner: -

CREATE TYPE public."MovementType" AS ENUM (
    'PURCHASE',
    'WAREHOUSE_TO_BRANCH',
    'BRANCH_TO_BRANCH',
    'CRACK_OPEN',
    'SALE_RETAIL',
    'SALE_WHOLESALE',
    'SALE_WHOLESALE_SOLO',
    'RETURN',
    'ADJUSTMENT',
    'DAMAGE',
    'TRANSFER_OUT',
    'TRANSFER_IN'
);

-- Name: PackagingUnitType; Type: TYPE; Schema: public; Owner: -

CREATE TYPE public."PackagingUnitType" AS ENUM (
    'SACK',
    'BOX',
    'DOZEN',
    'CARTON',
    'PACK',
    'BUNDLE'
);

-- Name: ProductCategory; Type: TYPE; Schema: public; Owner: -

CREATE TYPE public."ProductCategory" AS ENUM (
    'SHOES',
    'ACCESSORIES',
    'CLOTHING'
);

-- Name: ProductStatus; Type: TYPE; Schema: public; Owner: -

CREATE TYPE public."ProductStatus" AS ENUM (
    'ACTIVE',
    'DISCONTINUED'
);

-- Name: ReservationStatus; Type: TYPE; Schema: public; Owner: -

CREATE TYPE public."ReservationStatus" AS ENUM (
    'ACTIVE',
    'RELEASED',
    'COMPLETED',
    'EXPIRED'
);

-- Name: ShipmentStatus; Type: TYPE; Schema: public; Owner: -

CREATE TYPE public."ShipmentStatus" AS ENUM (
    'PENDING',
    'RECEIVED',
    'PARTIAL',
    'CANCELLED'
);

-- Name: boutique_color_counts; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.boutique_color_counts (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "shelfStockId" uuid NOT NULL,
    color text NOT NULL,
    "pairCount" integer DEFAULT 0 NOT NULL
);

-- Name: inventory_movements; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.inventory_movements (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    quantity integer NOT NULL,
    reason text,
    "performedBy" text NOT NULL,
    "referenceId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "variantId" uuid NOT NULL,
    "locationId" uuid NOT NULL,
    type public."MovementType" NOT NULL,
    "packagingUnitId" uuid,
    "packagingQty" integer
);

-- Name: inventory_reservations; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.inventory_reservations (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    quantity integer NOT NULL,
    "referenceId" text NOT NULL,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "completedAt" timestamp(3) without time zone,
    "createdBy" text NOT NULL,
    "releasedAt" timestamp(3) without time zone,
    status public."ReservationStatus" DEFAULT 'ACTIVE'::public."ReservationStatus" NOT NULL,
    "variantId" uuid NOT NULL,
    "locationId" uuid NOT NULL
);

-- Name: packaged_stock; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.packaged_stock (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "locationId" uuid NOT NULL,
    "variantId" uuid NOT NULL,
    "unitId" uuid NOT NULL,
    "unitCount" integer DEFAULT 0 NOT NULL,
    "updatedAt" timestamp(3) without time zone DEFAULT now() NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Name: packaging_units; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.packaging_units (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productId" uuid NOT NULL,
    "unitType" public."PackagingUnitType" NOT NULL,
    name text NOT NULL,
    "containsUnitId" uuid,
    "countOfChild" integer NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT now() NOT NULL,
    "sizeGroupId" uuid
);

-- Name: product_size_groups; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.product_size_groups (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productId" uuid NOT NULL,
    name text NOT NULL,
    "sizeRunMin" integer NOT NULL,
    "sizeRunMax" integer NOT NULL,
    "pairingRuleApplies" boolean DEFAULT false NOT NULL,
    "pairingLeniencyEnabled" boolean DEFAULT false NOT NULL,
    "leniencyScope" public."LeniencyScope" DEFAULT 'PER_MIRROR_PAIR'::public."LeniencyScope" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Name: product_variants; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.product_variants (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productId" uuid NOT NULL,
    sku text NOT NULL,
    size text NOT NULL,
    "wholesalePrice" numeric(10,2) NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp(3) without time zone DEFAULT now() NOT NULL,
    "sizeGroupId" uuid,
    "retailPrice" numeric(10,2) NOT NULL
);

-- Name: products; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.products (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    name text NOT NULL,
    description text,
    status public."ProductStatus" DEFAULT 'ACTIVE'::public."ProductStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    category public."ProductCategory" DEFAULT 'SHOES'::public."ProductCategory" NOT NULL,
    "sizeRunMin" integer,
    "sizeRunMax" integer,
    "pairingRuleApplies" boolean DEFAULT false NOT NULL,
    "pairingLeniencyEnabled" boolean DEFAULT false NOT NULL,
    "leniencyScope" public."LeniencyScope" DEFAULT 'PER_MIRROR_PAIR'::public."LeniencyScope" NOT NULL
);

-- Name: shelf_stock; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.shelf_stock (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "locationId" uuid NOT NULL,
    "variantId" uuid NOT NULL,
    "pairCount" integer DEFAULT 0 NOT NULL,
    "reservedPairs" integer DEFAULT 0 NOT NULL,
    "lowStockThreshold" integer DEFAULT 5 NOT NULL,
    "updatedAt" timestamp(3) without time zone DEFAULT now() NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Name: shipment_lines; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.shipment_lines (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "shipmentId" uuid NOT NULL,
    "variantId" uuid NOT NULL,
    "quantityPairs" integer NOT NULL,
    notes text
);

-- Name: shipments; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.shipments (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productId" uuid NOT NULL,
    "packagingUnitId" uuid,
    status public."ShipmentStatus" DEFAULT 'PENDING'::public."ShipmentStatus" NOT NULL,
    "receivedAt" timestamp(3) without time zone,
    notes text,
    "sizeGroupId" uuid,
    "supplierRef" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Name: stock_locations; Type: TABLE; Schema: public; Owner: -

CREATE TABLE public.stock_locations (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    type public."LocationType" NOT NULL,
    "isBoutique" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT now() NOT NULL
);

-- Name: boutique_color_counts boutique_color_counts_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.boutique_color_counts
    ADD CONSTRAINT boutique_color_counts_pkey PRIMARY KEY (id);

-- Name: boutique_color_counts boutique_color_counts_shelf_color_key; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.boutique_color_counts
    ADD CONSTRAINT boutique_color_counts_shelf_color_key UNIQUE ("shelfStockId", color);

-- Name: inventory_movements inventory_movements_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.inventory_movements
    ADD CONSTRAINT inventory_movements_pkey PRIMARY KEY (id);

-- Name: inventory_reservations inventory_reservations_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.inventory_reservations
    ADD CONSTRAINT inventory_reservations_pkey PRIMARY KEY (id);

-- Name: packaged_stock packaged_stock_location_variant_unit_key; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaged_stock
    ADD CONSTRAINT packaged_stock_location_variant_unit_key UNIQUE ("locationId", "variantId", "unitId");

-- Name: packaged_stock packaged_stock_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaged_stock
    ADD CONSTRAINT packaged_stock_pkey PRIMARY KEY (id);

-- Name: packaging_units packaging_units_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaging_units
    ADD CONSTRAINT packaging_units_pkey PRIMARY KEY (id);

-- Name: product_size_groups product_size_groups_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.product_size_groups
    ADD CONSTRAINT product_size_groups_pkey PRIMARY KEY (id);

-- Name: product_size_groups product_size_groups_productid_name_key; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.product_size_groups
    ADD CONSTRAINT product_size_groups_productid_name_key UNIQUE ("productId", name);

-- Name: product_variants product_variants_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.product_variants
    ADD CONSTRAINT product_variants_pkey PRIMARY KEY (id);

-- Name: product_variants product_variants_sku_key; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.product_variants
    ADD CONSTRAINT product_variants_sku_key UNIQUE (sku);

-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);

-- Name: shelf_stock shelf_stock_location_variant_key; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shelf_stock
    ADD CONSTRAINT shelf_stock_location_variant_key UNIQUE ("locationId", "variantId");

-- Name: shelf_stock shelf_stock_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shelf_stock
    ADD CONSTRAINT shelf_stock_pkey PRIMARY KEY (id);

-- Name: shipment_lines shipment_lines_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shipment_lines
    ADD CONSTRAINT shipment_lines_pkey PRIMARY KEY (id);

-- Name: shipments shipments_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shipments
    ADD CONSTRAINT shipments_pkey PRIMARY KEY (id);

-- Name: stock_locations stock_locations_branch_type_key; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.stock_locations
    ADD CONSTRAINT stock_locations_branch_type_key UNIQUE ("branchId", type);

-- Name: stock_locations stock_locations_pkey; Type: CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.stock_locations
    ADD CONSTRAINT stock_locations_pkey PRIMARY KEY (id);

-- Name: inventory_movements_location_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX inventory_movements_location_id_idx ON public.inventory_movements USING btree ("locationId");

-- Name: inventory_movements_type_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX inventory_movements_type_idx ON public.inventory_movements USING btree (type);

-- Name: inventory_movements_variant_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX inventory_movements_variant_id_idx ON public.inventory_movements USING btree ("variantId");

-- Name: inventory_reservations_location_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX inventory_reservations_location_id_idx ON public.inventory_reservations USING btree ("locationId");

-- Name: inventory_reservations_status_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX inventory_reservations_status_idx ON public.inventory_reservations USING btree (status);

-- Name: inventory_reservations_variant_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX inventory_reservations_variant_id_idx ON public.inventory_reservations USING btree ("variantId");

-- Name: packaged_stock_variant_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX packaged_stock_variant_id_idx ON public.packaged_stock USING btree ("variantId");

-- Name: packaging_units_product_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX packaging_units_product_id_idx ON public.packaging_units USING btree ("productId");

-- Name: packaging_units_size_group_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX packaging_units_size_group_id_idx ON public.packaging_units USING btree ("sizeGroupId");

-- Name: product_size_groups_product_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX product_size_groups_product_id_idx ON public.product_size_groups USING btree ("productId");

-- Name: product_variants_product_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX product_variants_product_id_idx ON public.product_variants USING btree ("productId");

-- Name: product_variants_size_group_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX product_variants_size_group_id_idx ON public.product_variants USING btree ("sizeGroupId");

-- Name: product_variants_sizegroupid_size_key; Type: INDEX; Schema: public; Owner: -

CREATE UNIQUE INDEX product_variants_sizegroupid_size_key ON public.product_variants USING btree ("sizeGroupId", size) WHERE ("sizeGroupId" IS NOT NULL);

-- Name: product_variants_sku_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX product_variants_sku_idx ON public.product_variants USING btree (sku);

-- Name: products_status_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX products_status_idx ON public.products USING btree (status);

-- Name: shelf_stock_variant_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX shelf_stock_variant_id_idx ON public.shelf_stock USING btree ("variantId");

-- Name: shipment_lines_shipment_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX shipment_lines_shipment_id_idx ON public.shipment_lines USING btree ("shipmentId");

-- Name: shipment_lines_variant_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX shipment_lines_variant_id_idx ON public.shipment_lines USING btree ("variantId");

-- Name: shipments_product_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX shipments_product_id_idx ON public.shipments USING btree ("productId");

-- Name: shipments_size_group_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX shipments_size_group_id_idx ON public.shipments USING btree ("sizeGroupId");

-- Name: stock_locations_branch_id_idx; Type: INDEX; Schema: public; Owner: -

CREATE INDEX stock_locations_branch_id_idx ON public.stock_locations USING btree ("branchId");

-- Name: boutique_color_counts boutique_color_counts_shelf_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.boutique_color_counts
    ADD CONSTRAINT boutique_color_counts_shelf_fkey FOREIGN KEY ("shelfStockId") REFERENCES public.shelf_stock(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: packaged_stock packaged_stock_location_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaged_stock
    ADD CONSTRAINT packaged_stock_location_fkey FOREIGN KEY ("locationId") REFERENCES public.stock_locations(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: packaged_stock packaged_stock_unit_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaged_stock
    ADD CONSTRAINT packaged_stock_unit_fkey FOREIGN KEY ("unitId") REFERENCES public.packaging_units(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: packaged_stock packaged_stock_variant_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaged_stock
    ADD CONSTRAINT packaged_stock_variant_fkey FOREIGN KEY ("variantId") REFERENCES public.product_variants(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: packaging_units packaging_units_parent_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaging_units
    ADD CONSTRAINT packaging_units_parent_fkey FOREIGN KEY ("containsUnitId") REFERENCES public.packaging_units(id) ON UPDATE CASCADE ON DELETE SET NULL;

-- Name: packaging_units packaging_units_product_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaging_units
    ADD CONSTRAINT packaging_units_product_fkey FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: packaging_units packaging_units_sizegroupid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.packaging_units
    ADD CONSTRAINT packaging_units_sizegroupid_fkey FOREIGN KEY ("sizeGroupId") REFERENCES public.product_size_groups(id) ON UPDATE CASCADE ON DELETE SET NULL;

-- Name: product_size_groups product_size_groups_productid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.product_size_groups
    ADD CONSTRAINT product_size_groups_productid_fkey FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: product_variants product_variants_product_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.product_variants
    ADD CONSTRAINT product_variants_product_fkey FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: product_variants product_variants_sizegroupid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.product_variants
    ADD CONSTRAINT product_variants_sizegroupid_fkey FOREIGN KEY ("sizeGroupId") REFERENCES public.product_size_groups(id) ON UPDATE CASCADE ON DELETE SET NULL;

-- Name: shelf_stock shelf_stock_location_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shelf_stock
    ADD CONSTRAINT shelf_stock_location_fkey FOREIGN KEY ("locationId") REFERENCES public.stock_locations(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: shelf_stock shelf_stock_variant_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shelf_stock
    ADD CONSTRAINT shelf_stock_variant_fkey FOREIGN KEY ("variantId") REFERENCES public.product_variants(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: shipment_lines shipment_lines_shipment_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shipment_lines
    ADD CONSTRAINT shipment_lines_shipment_fkey FOREIGN KEY ("shipmentId") REFERENCES public.shipments(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: shipment_lines shipment_lines_variant_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shipment_lines
    ADD CONSTRAINT shipment_lines_variant_fkey FOREIGN KEY ("variantId") REFERENCES public.product_variants(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: shipments shipments_packaging_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shipments
    ADD CONSTRAINT shipments_packaging_fkey FOREIGN KEY ("packagingUnitId") REFERENCES public.packaging_units(id) ON UPDATE CASCADE ON DELETE SET NULL;

-- Name: shipments shipments_product_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shipments
    ADD CONSTRAINT shipments_product_fkey FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;

-- Name: shipments shipments_sizegroupid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -

ALTER TABLE ONLY public.shipments
    ADD CONSTRAINT shipments_sizegroupid_fkey FOREIGN KEY ("sizeGroupId") REFERENCES public.product_size_groups(id) ON UPDATE CASCADE ON DELETE SET NULL;

-- PostgreSQL database dump complete

