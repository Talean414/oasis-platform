WARNING:  database "postgres" has no actual collation version, but a version was recorded
--
-- PostgreSQL database cluster dump
--

\restrict hGwMZa9dRx9dtYzxaBaSauIgdTFrrFBtBtE6JVS3m74wNRZqW831i8yFmhNQD8q

SET default_transaction_read_only = off;

SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;

--
-- Roles
--

CREATE ROLE oasis_admin;
ALTER ROLE oasis_admin WITH SUPERUSER INHERIT CREATEROLE CREATEDB LOGIN REPLICATION BYPASSRLS PASSWORD 'SCRAM-SHA-256$4096:GdDL6XjWgzyA54LnavwzjA==$oKaBQa4jKXAfKtZSiQJvswiJYz8Gbkb73/vmR5PWr9I=:SMLG0VvKAYbbodifkO8EcwAlITJUsuhodv0jjJPmRW0=';

--
-- User Configurations
--








\unrestrict hGwMZa9dRx9dtYzxaBaSauIgdTFrrFBtBtE6JVS3m74wNRZqW831i8yFmhNQD8q

--
-- Databases
--

--
-- Database "template1" dump
--

\connect template1

WARNING:  database "template1" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict kzDpQqclDVBF4Kw44E6V6NdefhdBkpxRmbftljJexUagdfavRdUvkBd4z54Nl0V

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- PostgreSQL database dump complete
--

\unrestrict kzDpQqclDVBF4Kw44E6V6NdefhdBkpxRmbftljJexUagdfavRdUvkBd4z54Nl0V

--
-- Database "oasis_auth" dump
--

WARNING:  database "oasis_auth" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict Kj8kDvnUlIH3tufwLZldb15Zz36ErDShm0bxIurXyLF6wr8wWPYNLHzeMC8afdm

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_auth; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_auth WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_auth OWNER TO oasis_admin;

\unrestrict Kj8kDvnUlIH3tufwLZldb15Zz36ErDShm0bxIurXyLF6wr8wWPYNLHzeMC8afdm
\connect oasis_auth
\restrict Kj8kDvnUlIH3tufwLZldb15Zz36ErDShm0bxIurXyLF6wr8wWPYNLHzeMC8afdm

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: BranchRole; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."BranchRole" AS ENUM (
    'SUPER_ADMIN',
    'BRANCH_ADMIN',
    'MANAGER',
    'EMPLOYEE'
);


ALTER TYPE public."BranchRole" OWNER TO oasis_admin;

--
-- Name: UserStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."UserStatus" AS ENUM (
    'ACTIVE',
    'SUSPENDED',
    'INVITED',
    'DISABLED'
);


ALTER TYPE public."UserStatus" OWNER TO oasis_admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO oasis_admin;

--
-- Name: devices; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.devices (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "userId" uuid NOT NULL,
    fingerprint text NOT NULL,
    "deviceName" text,
    platform text NOT NULL,
    trusted boolean DEFAULT false NOT NULL,
    "kioskEnabled" boolean DEFAULT false NOT NULL,
    "lastSeenAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.devices OWNER TO oasis_admin;

--
-- Name: permissions; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.permissions (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    name text NOT NULL,
    description text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.permissions OWNER TO oasis_admin;

--
-- Name: role_permissions; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.role_permissions (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    role public."BranchRole" NOT NULL,
    "permissionId" uuid NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.role_permissions OWNER TO oasis_admin;

--
-- Name: sessions; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.sessions (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "userId" uuid NOT NULL,
    "deviceId" uuid NOT NULL,
    "branchId" text NOT NULL,
    role public."BranchRole" NOT NULL,
    "refreshTokenHash" text NOT NULL,
    "ipAddress" text,
    "userAgent" text,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "revokedAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "tokenVersion" integer DEFAULT 1 NOT NULL,
    "lastUsedAt" timestamp(3) without time zone
);


ALTER TABLE public.sessions OWNER TO oasis_admin;

--
-- Name: users; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.users (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    email text NOT NULL,
    "phoneNumber" text,
    "passwordHash" text NOT NULL,
    status public."UserStatus" DEFAULT 'ACTIVE'::public."UserStatus" NOT NULL,
    "mfaEnabled" boolean DEFAULT false NOT NULL,
    "lastLoginAt" timestamp(3) without time zone,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "failedLoginAttempts" integer DEFAULT 0 NOT NULL,
    "lockedUntil" timestamp(3) without time zone
);


ALTER TABLE public.users OWNER TO oasis_admin;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
8569fb5b-510e-4c48-8759-d643aed4fb20	9b5e2a96770ddf7d380e7d0ceaef8e7ef78b1ed35aa75b7449c6fd36cb17f514	2026-05-09 05:47:07.097181+00	20260508150905_init_auth_schema	\N	\N	2026-05-09 05:47:07.059743+00	1
08e30ac4-02c3-4416-bfe0-bab69da19397	72bfbeabe7787e939664361a3144eacd9fa3e9b82a2ef6731f04f5897411fbfe	2026-05-09 05:47:07.100942+00	20260508162139_add_token_version	\N	\N	2026-05-09 05:47:07.097823+00	1
9805fb8f-8c74-4c2a-86f6-4cea858ffa19	c0164647d50f06cf4b5548dbcd7f8ef5a0a4a8c9a58b00e1642b4da09c619c04	2026-05-09 05:47:07.104682+00	20260508163417_add_last_used_at	\N	\N	2026-05-09 05:47:07.102284+00	1
\.


--
-- Data for Name: devices; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.devices (id, "userId", fingerprint, "deviceName", platform, trusted, "kioskEnabled", "lastSeenAt", "createdAt", "updatedAt") FROM stdin;
d83c8f59-fb49-47b7-827e-b747aa2e8a00	7daa4e11-6269-4c2e-a054-262cdaf822d9	cc8417b02b7a8c07	\N	android	f	f	2026-05-14 09:51:38.228	2026-05-11 14:05:20.204	2026-05-14 09:51:38.228
7bee1b9d-3b0f-4fdd-be3a-1c44185d0269	996b9220-5495-4238-a655-a99850e142ef	test-device-001	\N	web	f	f	2026-05-18 12:51:01.025	2026-05-18 09:14:06.757	2026-05-18 12:51:01.026
9a328236-c934-4ac7-aa14-09cae391650f	7daa4e11-6269-4c2e-a054-262cdaf822d9	admin-web-Mozilla/5.0 (X11; Linux x86_64; 	\N	web	f	f	2026-05-12 18:18:53.539	2026-05-12 18:18:53.524	2026-05-12 18:18:53.54
f6c5f22c-269e-4d6d-87e3-0f6bc5c9dba5	7daa4e11-6269-4c2e-a054-262cdaf822d9	samsung-a24-joseph	\N	ANDROID	f	f	2026-05-13 09:20:17.848	2026-05-11 12:11:15.914	2026-05-13 09:20:17.848
ba3e40fb-2e6c-456e-81bd-5d2742bfdfc6	732914ac-0673-45c2-9c47-81efad698ec3	admin-web-Mozilla/5.0 (X11; Linux x86_64; rv:150.0) Gecko/20100101 Firefox/150.0	\N	web	f	f	2026-05-13 09:22:04.236	2026-05-13 04:48:50.778	2026-05-13 09:22:04.237
\.


--
-- Data for Name: permissions; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.permissions (id, name, description, "createdAt") FROM stdin;
\.


--
-- Data for Name: role_permissions; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.role_permissions (id, role, "permissionId", "createdAt") FROM stdin;
\.


--
-- Data for Name: sessions; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.sessions (id, "userId", "deviceId", "branchId", role, "refreshTokenHash", "ipAddress", "userAgent", "expiresAt", "revokedAt", "createdAt", "updatedAt", "tokenVersion", "lastUsedAt") FROM stdin;
4285583f-eeed-4bd9-b941-017f5ebd3d1a	7daa4e11-6269-4c2e-a054-262cdaf822d9	f6c5f22c-269e-4d6d-87e3-0f6bc5c9dba5	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$ILmkNbZktKKjw+i84/0FCw$2ZSc5KNtmbzxyEeNxuhhCE/rQrl4ygsDNujt8WvCljs	\N	\N	2026-05-19 04:18:17.29	\N	2026-05-12 04:18:17.29	2026-05-12 04:18:17.378	1	\N
3685806f-d569-48ab-9387-dd0d26bd5548	7daa4e11-6269-4c2e-a054-262cdaf822d9	f6c5f22c-269e-4d6d-87e3-0f6bc5c9dba5	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$jZP/fqFX9XfpErrTBFR6uQ$hqnQdHzzmFIEYgl3hzF9FKhmvJCpRfqcwAKPhGWUfNw	\N	\N	2026-05-18 12:11:15.923	\N	2026-05-11 12:11:15.926	2026-05-11 12:14:42.779	2	\N
a059368b-3543-4a56-a1c3-0de90e474e04	7daa4e11-6269-4c2e-a054-262cdaf822d9	f6c5f22c-269e-4d6d-87e3-0f6bc5c9dba5	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$jA4xdlfJNUhrvUwmGThoqA$N4aFM5WlkH/iJvy18ay2sbfwwxmtJWfPen8w8cpZs60	\N	\N	2026-05-18 13:40:54.668	\N	2026-05-11 13:40:54.668	2026-05-11 13:40:54.756	1	\N
2f3c88bb-ea8e-425a-bf2c-b2e9135c73c0	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$REe+i1JWzHmTl87pC+TifA$OGCYobWjsufJnd+RF5E2IlJEixbNG1g3t0m1EbTgqM8	\N	\N	2026-05-18 14:05:20.21	\N	2026-05-11 14:05:20.211	2026-05-11 14:05:20.302	1	\N
830f147a-f1bf-4ace-bd66-10c544932f3a	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$NIHkRKg2S0UltzYFfXcSHg$cBFz4LHC3F7ZMThGMXo0G67fp4HQVAbbnMwEsrf8MFg	\N	\N	2026-05-18 14:09:39.768	\N	2026-05-11 14:09:39.768	2026-05-11 14:09:39.857	1	\N
d1be21f1-808d-4496-bfa8-3882f2e32682	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$8vfyNpfy2weqiaUdO1fjYg$GAGgstDrMvOxPyWzYnS+pJRNcu3bfzDnVTUhnvF5Rg0	\N	\N	2026-05-18 14:12:24.213	\N	2026-05-11 14:12:24.213	2026-05-11 14:12:24.301	1	\N
86843bb7-e57c-4126-aecd-ca82c569dfb0	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$XtAr+D22ZTFcqTXv6Vmp9g$NtVvs9XehDwPwLJN52552ESAxEMI79JlQ/ZynQUgbiQ	\N	\N	2026-05-18 14:19:11.428	\N	2026-05-11 14:19:11.428	2026-05-11 14:19:11.514	1	\N
46c2ddd4-5dd8-450a-b2ec-a286e6835a3b	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$7x2COEXwLrhVirjNYDEbmQ$Nv8EJmeojzsrzz3tfZCULYfY8tmRYqBceIxuoREXhtI	\N	\N	2026-05-18 14:25:32.795	\N	2026-05-11 14:25:32.796	2026-05-11 14:25:32.884	1	\N
e7593407-e736-45e8-93ff-67787f396a99	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$pyy/PKiKhD5e4B5494pbxQ$Jb5Hdmep9C8RjCUc7NBWC2vSUUWGCUapQh2VfzFtjvU	\N	\N	2026-05-18 14:31:47.8	\N	2026-05-11 14:31:47.8	2026-05-11 14:31:47.889	1	\N
453f9c0d-ae29-430a-a1cc-1dd0d96f8768	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$CbA7EjfhI2zA1FJj40WJSw$mEOIAiGJADt/NTsF8gTvY6ekw+ZPelvV8ZQajMpweuc	\N	\N	2026-05-18 14:32:08.803	\N	2026-05-11 14:32:08.803	2026-05-11 14:32:08.89	1	\N
3cf13b63-2de0-4851-9310-927a94fe6917	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west 	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$3k7nM3DhC/EhN3DAdF/YwA$FvNsJDEAG72z8AjEJzE/8+1t8+7NJPCJar5LXi3ywy4	\N	\N	2026-05-18 14:39:57.035	\N	2026-05-11 14:39:57.035	2026-05-11 14:39:57.121	1	\N
fe5e19fd-29b1-44f9-8588-6f995c0e886c	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west 	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$cXht3p4fw3de4gAObhuF+g$8xxL1yBkrdRDfEEXF/z+k/FmLRSTOOdyOuZsxWMf0UQ	\N	\N	2026-05-18 14:41:18.849	\N	2026-05-11 14:41:18.849	2026-05-11 14:41:18.938	1	\N
2c272878-1647-422e-b2b9-25364b7e710f	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west 	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$0esWrUZVYIqqJdax9454gQ$NKNx/Cr2ksJMGW50Rs1gQMRo2K1Cojm2/kjYFSH7ywM	\N	\N	2026-05-18 14:43:25.969	\N	2026-05-11 14:43:25.97	2026-05-11 14:43:26.055	1	\N
60f1bd1f-204f-43d0-ac47-3439e74ff49b	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west 	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$gFnKmz73rdsufbWsHQcLIA$3vInFmaGBTc729Bsd8LZYHVLQOWd5DP9gdljFAocXwE	\N	\N	2026-05-18 14:45:07.42	\N	2026-05-11 14:45:07.42	2026-05-11 14:45:07.507	1	\N
83bc8485-d7a0-45aa-9d8e-416ec04684ac	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west 	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$UT9gKD7nZHCA/PAsK1KFLQ$W8azkg8y/9/xgEIDaXOWvgcNJR79rgleY9BngZqtnf0	\N	\N	2026-05-18 14:48:07.806	\N	2026-05-11 14:48:07.807	2026-05-11 14:48:07.9	1	\N
ca0630d6-e65c-477b-9c1b-fda8e9a99d2d	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west 	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$I4ThAvXC3gMXkW3VPtaVnQ$tijCvlApYrkKqp75ts5/HfFhJ6lIl85+6qg6OMfE4As	\N	\N	2026-05-18 14:48:13.863	\N	2026-05-11 14:48:13.863	2026-05-11 14:48:13.956	1	\N
c2a14ec6-9750-4bf3-a50c-4170ac242113	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west 	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$Pg0kl9D0IXL0sM/j8J3y3w$V00Q8ktd7RFDbvcUSFyy0zJuQcs8TY5NjySjvRTd80Q	\N	\N	2026-05-18 14:48:55.459	\N	2026-05-11 14:48:55.459	2026-05-11 14:48:55.546	1	\N
2d605329-bed6-4373-96de-eb3c8a4f8177	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$SXz8NbfgUfvfZbZtZVf6sg$RzSnojTc8lrTjYbaO7nekjM7hoqqAuCRn+eMLa/osmA	\N	\N	2026-05-18 15:06:53.029	\N	2026-05-11 15:06:53.037	2026-05-11 15:30:01.158	2	\N
31923f0d-6120-464e-8907-237cb69b121a	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$cmPH/WAMxZtiNZ5WAxNNRQ$7Gg1c2FUzjskuOOPlTsHyBXvZhM5jj1tmVwjcWotDKA	\N	\N	2026-05-18 15:30:53.524	\N	2026-05-11 15:30:53.525	2026-05-11 15:30:53.613	1	\N
b388daed-5661-4aaf-ab2b-6e9a900b4443	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$gn1YL3N7cT+w/L0RY93Q4A$CDLZVITGTjlX6jiv7MzrJwllRHvnwSJSHmPkkrTkgvM	\N	\N	2026-05-19 14:46:46.006	\N	2026-05-12 14:46:46.006	2026-05-12 15:01:47.18	2	\N
a017bf8e-4995-473d-9989-9ec2d7ef3bd9	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$uKFvaiBBQE3YHhJgoWZsnQ$Sk0vbnwWWLyyBcdMSmSd9rpXsdv3KKdTv0J6o93EwU0	\N	\N	2026-05-19 04:27:33.931	\N	2026-05-12 04:27:33.931	2026-05-12 11:06:00.668	2	\N
013abeb1-9037-404d-b1c7-a9b758747af7	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$3oRkEHJ+l1/q76zICuOW2Q$h9lHSC+ILK9dtFsu/ccXGXQqL2P9J09VdLKeho0krA0	\N	\N	2026-05-19 13:52:21.206	\N	2026-05-12 13:52:21.207	2026-05-12 14:18:32.485	2	\N
e056c2a3-118f-4309-ace7-ef684b4d9f13	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$0N4t4Qgq2brKpMvQSvH9Yw$JEErYG/HWrhL+DLqw7QE+m8oAvxCJLC8neCKTOhr1us	\N	\N	2026-05-19 11:08:29.066	\N	2026-05-12 11:08:29.071	2026-05-12 11:24:56.546	2	\N
924f32b6-1afe-4137-8c82-fcb82b9f08af	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$nuZl+xz3qwQgbuoaRlprPQ$BU5+sOYPT4efBPrKSjGG4W8N8WzmYwt65vP3DmMBQqU	\N	\N	2026-05-19 11:28:59.638	\N	2026-05-12 11:28:59.639	2026-05-12 12:09:28.61	2	\N
7bd3b6df-c0db-4a7a-9ece-a4a1b0cc6148	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$eZzyWkWfa8KF4vRAzh/Z9Q$u83wXmIjzAVeHCAtsnDvvCDfKv54C2rmMdUl3SheUZA	\N	\N	2026-05-19 13:33:54.172	\N	2026-05-12 13:33:54.172	2026-05-12 13:49:02.281	2	\N
2e95550e-a755-453c-8937-36dc83a0f3d2	7daa4e11-6269-4c2e-a054-262cdaf822d9	d83c8f59-fb49-47b7-827e-b747aa2e8a00	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$SE4FX4HGNanyq3dWjAbDfw$p5SeAaNHmuZFMb2UcKMTi1clJoaSTuXjV4pSxiKa6Jk	\N	\N	2026-05-19 14:18:45.383	\N	2026-05-12 14:18:45.383	2026-05-12 14:46:27.575	2	\N
ac5b919d-eca2-440c-a1dd-8913eefc9d08	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$DUUTfl1B8RhVVwlj2E2gYQ$JmeNYEazPNcY6BAAIyu/QI3AKhOMd7+DYAvIkSWbeqE	\N	\N	2026-05-19 18:33:42.274	\N	2026-05-12 18:33:42.276	2026-05-12 19:28:31.167	2	\N
612dfc7c-4b6f-4367-9b4a-40b380afa6f4	7daa4e11-6269-4c2e-a054-262cdaf822d9	9a328236-c934-4ac7-aa14-09cae391650f	branch-nairobi-west	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$B5gBJ9UNswYEVo2AVqcYIg$PW06q14UR0QITJXmpRTV+m0mEZd7pBp5F6tBJbTMs3g	\N	\N	2026-05-19 18:18:53.542	\N	2026-05-12 18:18:53.544	2026-05-12 18:18:53.639	1	\N
3f7e7b6b-b318-4c41-a6ce-4ba465d2b23d	732914ac-0673-45c2-9c47-81efad698ec3	ba3e40fb-2e6c-456e-81bd-5d2742bfdfc6	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$Av8aojzEpCBLRPXXL7PHUw$ditVH06etCrcqWJvAo5XLvokjzCmueXGllegUMQWquU	\N	\N	2026-05-20 05:11:26.571	\N	2026-05-13 05:11:26.571	2026-05-13 05:11:26.662	1	\N
7327500f-1f59-4bb1-9b8e-fa0ac46efef3	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$bX+YgQ5kcdNfMxzt7XxcxA$MwX+joPFTJRPfQy5w6Yv7U29gowuUVxbG24/zFoE2Xs	\N	\N	2026-05-19 19:29:02.628	\N	2026-05-12 19:29:02.628	2026-05-12 19:29:02.712	1	\N
e54e6433-e436-494e-aa7b-58af3306e7f5	732914ac-0673-45c2-9c47-81efad698ec3	ba3e40fb-2e6c-456e-81bd-5d2742bfdfc6	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$jbo2YmsbWP0i5AcmXCQJrw$mdhmx6m8qQ3JtyrBeim2CVxT40KRoGwFTWxrhSUEM7U	\N	\N	2026-05-20 04:48:50.784	\N	2026-05-13 04:48:50.786	2026-05-13 05:10:54.419	2	\N
b2ee5ec6-db72-4bc5-be88-b60d77eeb2d4	732914ac-0673-45c2-9c47-81efad698ec3	ba3e40fb-2e6c-456e-81bd-5d2742bfdfc6	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$+9at368RxQnFVQ6nvQa39w$jsM0a4WQYyRhXHBawNH6S+Rlu+Xtz2TNt6DBm88xPuQ	\N	\N	2026-05-20 05:12:51.05	\N	2026-05-13 05:12:51.051	2026-05-13 07:27:05.815	6	\N
46167e40-2c85-4544-a6fc-aa698f748658	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$fnFg65TKaqvWXDtgpoAsLQ$kZECY6KfiyxqjYUohWMBpu4pejAzEHnq41/niI6igso	\N	\N	2026-05-20 05:23:09.022	\N	2026-05-13 05:23:09.023	2026-05-13 05:43:47.267	2	\N
ec250ef8-7e88-48da-aeb1-27bd50f0272a	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$od3Mt7HxMTX6AklajU6PQg$/V+tTpbm82WEBkRk++G3DhoMdOHskE7ZsHb6UxKWwLI	\N	\N	2026-05-21 09:31:24.19	\N	2026-05-14 09:31:24.19	2026-05-14 09:31:24.261	1	\N
a9252f0d-a766-4a51-9ff5-3b10cef48f5a	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$W+tI8rwg6sWZMhbKb6qQDw$1gaJRyKnyEjna+f67KnPUynkroOFgem1/lrjY+IbSAM	\N	\N	2026-05-20 05:44:03.243	\N	2026-05-13 05:44:03.243	2026-05-13 06:11:36.807	2	\N
7edd32de-6aa6-499c-ad93-b1295bc393b5	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$CmoaIhndhf3VUf6MTw+gqg$Y16Vi4Ep1+zhwXnvWolUGN1kwpjLw9agfN4H8/28B+s	\N	\N	2026-05-20 06:11:52.696	\N	2026-05-13 06:11:52.696	2026-05-13 06:44:36.227	2	\N
7c921b31-0970-4849-beb7-b66d3a41f3f3	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$ytAgTdaG8vlUuPpfKZpLWw$SK1Ud1oZZa2wsw3Da3UZKG/WbYrnCJW7ZM3pr5UpLlM	\N	\N	2026-05-20 10:47:45.948	\N	2026-05-13 10:47:45.948	2026-05-13 10:47:46.008	1	\N
dd7f1ce1-776f-41f0-abee-663f9cb384b7	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$Tjjsrl4l6Cs29h9ulKoVwg$dn3YiGg1XkghZA5IEReekVUYqKwj98EwN8xWG0JNOvw	\N	\N	2026-05-20 06:45:02.892	\N	2026-05-13 06:45:02.892	2026-05-13 07:11:54.881	2	\N
6e965c09-eb77-4141-86c7-18e6e5ee13f5	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$mMqoAGL/orJjUl5I5wlUGQ$aQIw7yCMbE5dwtmXA3jz4jVPcaYXuODySlYeJ3SN6CY	\N	\N	2026-05-20 13:07:11.5	\N	2026-05-13 13:07:11.5	2026-05-13 13:07:11.564	1	\N
1d409c5f-8808-43f2-9313-1d2241cfcda6	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$65x+IhsWgVplWcaRMB3r6w$xcxvboDs5DMYvZGWCzFs3yl6yeuXmVM1nPTvzo/aEJA	\N	\N	2026-05-21 07:55:42.026	\N	2026-05-14 07:55:42.026	2026-05-14 08:10:58.408	2	\N
ea1bcc4c-0a62-4e55-ba67-3936f912f9a2	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$C2mOmy4zDDb8FDX/AhfGXQ$iUC55PB+vhTX+xIr/8AMr7EkLb5cnUp1hhGjWMUE7Uk	\N	\N	2026-05-20 07:12:11.49	\N	2026-05-13 07:12:11.49	2026-05-13 07:46:16.057	2	\N
f3f5c2ec-e010-4a2b-b45b-351b7a534332	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$4uP5lDW/IsTmd9aHNi1adQ$N9g2zz4skwNHHpK6qJ8lUnpSwDtVQ6xmvmt/bijmjYE	\N	\N	2026-05-20 13:10:54.407	\N	2026-05-13 13:10:54.408	2026-05-13 13:10:54.472	1	\N
b125dd90-3061-4f28-89f2-e74e4594899b	732914ac-0673-45c2-9c47-81efad698ec3	ba3e40fb-2e6c-456e-81bd-5d2742bfdfc6	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$tRt0lDwWdboCgr50FYDcNg$VNxOcKWxSu9F/O3fFUqTWxaFL7iIVJArE6Wz3Hwbm1Q	\N	\N	2026-05-20 07:27:39.256	\N	2026-05-13 07:27:39.259	2026-05-13 08:24:20.441	4	\N
ad098483-9d5e-425a-b411-42725caa462d	732914ac-0673-45c2-9c47-81efad698ec3	f6c5f22c-269e-4d6d-87e3-0f6bc5c9dba5	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$M2ydxY3CP67ucjjcrddatQ$tWBW0P3qmgFfSg+nc5mJLRhq2bGWP0Mhe9AW6Jur7Bc	\N	\N	2026-05-20 08:26:46.168	\N	2026-05-13 08:26:46.168	2026-05-13 08:26:46.231	1	\N
3b49552c-d97e-4ab9-9158-397f1b81267d	732914ac-0673-45c2-9c47-81efad698ec3	f6c5f22c-269e-4d6d-87e3-0f6bc5c9dba5	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$IBjz4Ax8T/pvbmHZ8AKIWw$yJUs9vlgcGlVOQy/nnu80oLzfQWmgLtREX4L+JZTYUA	\N	\N	2026-05-20 09:20:17.85	\N	2026-05-13 09:20:17.853	2026-05-13 09:20:17.912	1	\N
ec4b2066-dd15-46c1-a9b1-fae6945f862f	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$LKoT+En9GzPfhuPvGx8spw$/dTA6ueW8IeyUXltYPUb5qX/OGooOQ0jk3JWgITQoP0	\N	\N	2026-05-20 07:47:20.594	\N	2026-05-13 07:47:20.596	2026-05-13 09:22:42.01	2	\N
6ac3d950-b68a-4691-b0ff-c9874f38a279	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$dppEp6YhrorK/LqHEFV04Q$12E0rgpTwblB6MD2zf7b6S7ISDpoawK9S3dZwem0U4U	\N	\N	2026-05-20 09:23:50.264	\N	2026-05-13 09:23:50.265	2026-05-13 09:23:50.327	1	\N
4a49d4e5-eea6-4702-97da-d1c82cc25b3d	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$wFIJaonWyIZx+PsC2FEI5w$do8a19pYy5iOVIeKQ1oQrlQJtBZKhdkPMUZ3Ovndkw8	\N	\N	2026-05-20 13:20:20.513	\N	2026-05-13 13:20:20.513	2026-05-13 13:20:20.574	1	\N
041cad4b-2ce0-46d9-9794-4ef295ce6e9e	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$wT3J1Vqe9yP52RQtXXuvFw$6Eg7/P2xc0Bz/3tcddJVT+BiZb/rfuwGGMLtJQft32o	\N	\N	2026-05-20 14:27:34.688	\N	2026-05-13 14:27:34.688	2026-05-13 14:48:13.77	2	\N
69f29834-e989-425e-923e-357782d2a6d3	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$x69gkm6AfU/nefVAoLgM0A$IjbV9Uq+npA42clsF/Vi9ArtA/IeuE89Q9lmrMboY3w	\N	\N	2026-05-20 10:31:21.203	\N	2026-05-13 10:31:21.203	2026-05-13 10:31:21.266	1	\N
1faa854d-b4d0-481d-9e91-42d97e2ff184	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$9sYeB4P0QWYZ2O5HLWOI9w$/xr4M0fnvwiBfwJfOh85V3ePPaejyVRq49qnTwJXDWw	\N	\N	2026-05-20 10:35:28.537	\N	2026-05-13 10:35:28.538	2026-05-13 10:35:28.599	1	\N
b23c826d-13f3-4a08-a872-bb3421b6026a	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$pBCAOL25M4lMYKtKw01VyQ$F7gz5ty36oEY125CoSUmaIP9BtuiG2qMuHIMjPMzAx4	\N	\N	2026-05-20 13:36:44.051	\N	2026-05-13 13:36:44.051	2026-05-13 13:36:44.114	1	\N
e156691f-93d3-4683-8e12-9336a408b902	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$xXMTVNjX35jJRifjtzgmgg$cmpZMuZndVpGAqt1mDxNSvapc2flJmXVYbUs+x5d9tY	\N	\N	2026-05-20 13:41:45.55	\N	2026-05-13 13:41:45.551	2026-05-13 13:41:45.615	1	\N
47a67919-5cf4-4241-a01a-0eddbc047a6f	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$rf2HqBOROrMhUzPTDEHy/g$zFy5GKyLMdms3C3NMHpUH9S7g3PerYfsrmRHTUEHOJU	\N	\N	2026-05-20 13:43:20.829	\N	2026-05-13 13:43:20.829	2026-05-13 13:43:20.895	1	\N
6cdeb6c2-5679-422b-917b-05a1821a3a7d	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$uMX9em3ATUuRmrxrd4OJ2g$k3s/yhbFneIdUT0z+TgfzrDV/kjRr38ybC7sqh6ZcIU	\N	\N	2026-05-20 13:52:25.841	\N	2026-05-13 13:52:25.842	2026-05-13 13:52:25.907	1	\N
c52eb67a-2c99-4b4c-87e8-f27f0eeb8754	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$12iotLRndg+nIQRserg5rA$AMPu74izsJpj3ZjPhNYOB1U4j5WHPQ8pLptty2weBDU	\N	\N	2026-05-20 13:56:38.888	\N	2026-05-13 13:56:38.888	2026-05-13 13:56:38.961	1	\N
6416c5d0-0bef-4f3d-8286-48948452f273	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$xtyXGdSq/507TadLrLxLhg$iZX6i22ZsVnxIVjAcAChyl7XlEaY6IQTkq0ieYng5Yw	\N	\N	2026-05-20 13:57:04.86	\N	2026-05-13 13:57:04.86	2026-05-13 13:57:04.921	1	\N
6099a3fd-47da-4c0d-a7b8-c93979b25be4	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$cZLUEinkC1LZIV5P1yXxQw$rdLU/SawYMsxqrORnFjf7HaKbqbafOXdIHNYziF/tQg	\N	\N	2026-05-20 14:48:36.592	\N	2026-05-13 14:48:36.592	2026-05-13 14:48:36.657	1	\N
a3df94d4-79f0-4922-82c4-510266fa5d74	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$YB04We1lrWHiGVhZr8PtTQ$yZygIJDg0zKoXGeNu2QhBQ65wrv+G/m9bW11bFb4mTo	\N	\N	2026-05-20 14:57:07.62	\N	2026-05-13 14:57:07.62	2026-05-13 14:57:07.693	1	\N
ac539250-3e1f-423c-9506-0441f6fb90a3	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$vu1pVQuHCEJr8tjZ6e2B9g$6RBwzV4KhbEHUW4g0F5HAe6FTaA4ywi1RFsmL30bH1o	\N	\N	2026-05-21 08:11:08.165	\N	2026-05-14 08:11:08.165	2026-05-14 08:33:06.918	2	\N
2987bdec-5809-40c1-9a88-8fae14d057dc	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$rdHugnSrfyXaqSIQqoV5Zg$OLy+1XDfA9Df3Lxo9YMP/wDipRvEiuyGrxQlwNhJdBs	\N	\N	2026-05-21 09:39:20.93	\N	2026-05-14 09:39:20.93	2026-05-14 09:39:21.006	1	\N
47ec758a-ca1c-42f2-bf04-4af88a99d00e	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$wyABGBS90JFoB6UBXnX5KQ$FB+WEYqNIdx6UpDsuHviCzxxPyfGPEOA0fZxLgAuHss	\N	\N	2026-05-21 06:46:37.13	\N	2026-05-14 06:46:37.134	2026-05-14 07:55:19.828	2	\N
33e05fdf-b911-4c4a-bfeb-b2ef63428a65	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$yS5aeoK9DhE6844Qvt9zkQ$MsRSsjwk8/qzniZaxYcH+RgaullEADdMeWX+m+ZmrF4	\N	\N	2026-05-21 08:33:19.634	\N	2026-05-14 08:33:19.634	2026-05-14 09:31:06.502	2	\N
fa414aec-56f5-4108-b096-c85e1c77cb5d	732914ac-0673-45c2-9c47-81efad698ec3	ba3e40fb-2e6c-456e-81bd-5d2742bfdfc6	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$FnqzgM5Hz7NYw3mzWI8kWA$Ulty232Ex0jwtV4viGZ6DwjqCInE2sJpaCGQ7SYDznc	\N	\N	2026-05-20 09:22:04.24	\N	2026-05-13 09:22:04.241	2026-05-14 09:38:42.583	20	\N
a316b585-bf53-437f-8997-a713c4896e5b	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$DPuzhqxcjJUFJvPXRd2Awg$v4xvA5MTZw/vSFUrp7hUK73jH6XH+jg5TLgMG+jHiQo	\N	\N	2026-05-21 09:43:57.859	\N	2026-05-14 09:43:57.859	2026-05-14 09:43:57.925	1	\N
6c976595-3d0b-4647-9975-0e3e444626c2	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$Ofv6wMk4yZMRhgw21wHOMg$on7hf1ZghAUIlg9KEHki+eXLt+Q4A3cnM4CQrAOfOwg	\N	\N	2026-05-21 09:46:45.055	\N	2026-05-14 09:46:45.055	2026-05-14 09:46:45.137	1	\N
c95f0528-225a-4bda-a112-b4282326ee4e	2509bc88-85a3-42de-9169-de0cb87dfd53	d83c8f59-fb49-47b7-827e-b747aa2e8a00	kisii	EMPLOYEE	$argon2id$v=19$m=65536,t=3,p=4$NSmsbvYaO89M+mUt1iQD3A$NRxAKyAkQOsrLArPheeWPbYwHD/Ff94YE9OLhXeUuZE	\N	\N	2026-05-21 09:51:38.231	\N	2026-05-14 09:51:38.231	2026-05-14 12:39:34.485	2	\N
c3d98d80-5443-4ca4-a7a9-d233356d2186	996b9220-5495-4238-a655-a99850e142ef	7bee1b9d-3b0f-4fdd-be3a-1c44185d0269	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$FKZPEQuxHyKzpe8u7gIkGA$5BxHE1qZ6zU1o3o/CYMpqwI4JmL5ZfI/pVem8Oz1Hf4	\N	\N	2026-05-25 09:23:59.151	\N	2026-05-18 09:23:59.157	2026-05-18 09:23:59.223	1	\N
2f292647-3b52-4606-b82d-e59148613ede	996b9220-5495-4238-a655-a99850e142ef	7bee1b9d-3b0f-4fdd-be3a-1c44185d0269	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$QShgrf1Ko38JIjgbnSDGqg$dxhzxiajnlXv4jE5zClTVDJ3UL7CDii1CD3Np8kQq4Q	\N	\N	2026-05-25 11:24:20.702	\N	2026-05-18 11:24:20.706	2026-05-18 11:24:20.775	1	\N
a8b78f79-9ad3-40dc-97b6-692e0433c88d	996b9220-5495-4238-a655-a99850e142ef	7bee1b9d-3b0f-4fdd-be3a-1c44185d0269	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$qfIo3sfqlsbW3ef5h/jh4w$hUj3cZC1lx/lMp4mYRCf9sX3LUhjm1CKJpEM3Y0pgGc	\N	\N	2026-05-25 11:36:42.962	\N	2026-05-18 11:36:42.962	2026-05-18 11:36:43.045	1	\N
8c87aa0a-9f38-4dad-a72d-8426facc9dbd	996b9220-5495-4238-a655-a99850e142ef	7bee1b9d-3b0f-4fdd-be3a-1c44185d0269	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$+MG8Uk3NAlPVscb6AndhwQ$NKEGVKP0e9aVGT3QRhTiZX70kOIlwW/4zi6EKAFcSb0	\N	\N	2026-05-25 11:40:29.698	\N	2026-05-18 11:40:29.698	2026-05-18 11:40:29.762	1	\N
676129d3-017d-4fce-8201-92338a789e61	996b9220-5495-4238-a655-a99850e142ef	7bee1b9d-3b0f-4fdd-be3a-1c44185d0269	kisii	BRANCH_ADMIN	$argon2id$v=19$m=65536,t=3,p=4$RfYTHcVhMLGOWLCKBa451w$bs+koDV7OmchchFiK3Ssa4rlaEYUJvd1Gfyf4NjfO2U	\N	\N	2026-05-25 12:51:01.028	\N	2026-05-18 12:51:01.029	2026-05-18 12:51:01.109	1	\N
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.users (id, email, "phoneNumber", "passwordHash", status, "mfaEnabled", "lastLoginAt", "createdAt", "updatedAt", "failedLoginAttempts", "lockedUntil") FROM stdin;
debeda7a-7154-48e8-9eeb-c002952ddc6b	talean411@gmail.com	+1234567890	$argon2id$v=19$m=65536,t=3,p=4$nyrh38JtwsokEXbJQxw6nw$nD4BEGO0aWMrCT/TNBc+fVwFxiPd8cjJafdPl/kR/70	ACTIVE	f	\N	2026-05-09 05:47:46.097	2026-05-09 05:47:46.097	0	\N
2509bc88-85a3-42de-9169-de0cb87dfd53	employee1@oasis.com	0700111222	$argon2id$v=19$m=65536,t=3,p=4$v7gmEa3MfSo/XHFZvZW0Cw$jclUmFyFD2KtEAdD6Xl4iR7HgMztyna+zeX8K1htHOY	ACTIVE	f	\N	2026-05-12 18:24:03.2	2026-05-14 09:51:38.206	0	\N
732914ac-0673-45c2-9c47-81efad698ec3	josephngige411@gmail.com	0795525513	$argon2id$v=19$m=65536,t=3,p=4$4aAXw5VW9s05C4fxQXQGIA$XnhbmMcMejE8efiUGukoQsrM28+Tn50EqRXz1N1l6RI	ACTIVE	f	\N	2026-05-13 04:20:02.097	2026-05-13 09:22:04.212	0	\N
7daa4e11-6269-4c2e-a054-262cdaf822d9	admin@oasis.com	0712345678	$argon2id$v=19$m=65536,t=3,p=4$C5IPFlf7uljG5V1kl01qag$L28uWX6R6aQU81x+kUkZqJpvGJRXxDm0ib/+IW6Uf7o	ACTIVE	f	\N	2026-05-11 11:56:19.591	2026-05-13 09:23:00.642	0	\N
996b9220-5495-4238-a655-a99850e142ef	test@oasis.com	\N	$argon2id$v=19$m=65536,t=3,p=4$zmhkhWzuriw5Lk9Aux+zaw$fx+iyXjxl3xfFfKJXh89b/YzwNB2sp686ngkCiWa/zI	ACTIVE	f	\N	2026-05-18 08:59:30.017	2026-05-18 12:51:01.01	0	\N
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: devices devices_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.devices
    ADD CONSTRAINT devices_pkey PRIMARY KEY (id);


--
-- Name: permissions permissions_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.permissions
    ADD CONSTRAINT permissions_pkey PRIMARY KEY (id);


--
-- Name: role_permissions role_permissions_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.role_permissions
    ADD CONSTRAINT role_permissions_pkey PRIMARY KEY (id);


--
-- Name: sessions sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.sessions
    ADD CONSTRAINT sessions_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: devices_fingerprint_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX devices_fingerprint_key ON public.devices USING btree (fingerprint);


--
-- Name: devices_userId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "devices_userId_idx" ON public.devices USING btree ("userId");


--
-- Name: permissions_name_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX permissions_name_key ON public.permissions USING btree (name);


--
-- Name: role_permissions_role_permissionId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "role_permissions_role_permissionId_key" ON public.role_permissions USING btree (role, "permissionId");


--
-- Name: sessions_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "sessions_branchId_idx" ON public.sessions USING btree ("branchId");


--
-- Name: sessions_deviceId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "sessions_deviceId_idx" ON public.sessions USING btree ("deviceId");


--
-- Name: sessions_revokedAt_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "sessions_revokedAt_idx" ON public.sessions USING btree ("revokedAt");


--
-- Name: sessions_userId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "sessions_userId_idx" ON public.sessions USING btree ("userId");


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- Name: users_phoneNumber_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "users_phoneNumber_key" ON public.users USING btree ("phoneNumber");


--
-- Name: devices devices_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.devices
    ADD CONSTRAINT "devices_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: role_permissions role_permissions_permissionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.role_permissions
    ADD CONSTRAINT "role_permissions_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES public.permissions(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: sessions sessions_deviceId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.sessions
    ADD CONSTRAINT "sessions_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES public.devices(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: sessions sessions_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.sessions
    ADD CONSTRAINT "sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict Kj8kDvnUlIH3tufwLZldb15Zz36ErDShm0bxIurXyLF6wr8wWPYNLHzeMC8afdm

--
-- Database "oasis_employee" dump
--

WARNING:  database "oasis_employee" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict n3oHBI2nSs2Mrb09eKi6CotJclefHQ4PVYmg9pKxG85y5Y1cUXFX4roax9bsshr

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_employee; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_employee WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_employee OWNER TO oasis_admin;

\unrestrict n3oHBI2nSs2Mrb09eKi6CotJclefHQ4PVYmg9pKxG85y5Y1cUXFX4roax9bsshr
\connect oasis_employee
\restrict n3oHBI2nSs2Mrb09eKi6CotJclefHQ4PVYmg9pKxG85y5Y1cUXFX4roax9bsshr

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: oasis_admin
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO oasis_admin;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: oasis_admin
--

COMMENT ON SCHEMA public IS '';


--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: BranchRole; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."BranchRole" AS ENUM (
    'EMPLOYEE',
    'MANAGER',
    'SUPER_ADMIN',
    'BRANCH_ADMIN'
);


ALTER TYPE public."BranchRole" OWNER TO oasis_admin;

--
-- Name: EmployeeStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."EmployeeStatus" AS ENUM (
    'ACTIVE',
    'SUSPENDED',
    'TERMINATED',
    'ON_LEAVE'
);


ALTER TYPE public."EmployeeStatus" OWNER TO oasis_admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO oasis_admin;

--
-- Name: branch_assignments; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.branch_assignments (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "employeeId" uuid NOT NULL,
    "branchId" text NOT NULL,
    role public."BranchRole" NOT NULL,
    "assignedBy" text NOT NULL,
    "startsAt" timestamp(3) without time zone NOT NULL,
    "endsAt" timestamp(3) without time zone,
    active boolean DEFAULT true NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "isPrimary" boolean DEFAULT true NOT NULL,
    "transferReason" text
);


ALTER TABLE public.branch_assignments OWNER TO oasis_admin;

--
-- Name: employees; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.employees (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "authUserId" text NOT NULL,
    "firstName" text NOT NULL,
    "lastName" text NOT NULL,
    "nationalId" text,
    "phoneNumber" text,
    status public."EmployeeStatus" DEFAULT 'ACTIVE'::public."EmployeeStatus" NOT NULL,
    "hiredAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.employees OWNER TO oasis_admin;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
67488872-beed-4aa3-a9ec-4519bf61b7d6	11cbd00df3c493d39aff225ea9d53d8fd7ab0f76ce0422eca3a8ad3af3cf333b	2026-05-09 06:26:35.036367+00	20260509051456_init_employee_schema	\N	\N	2026-05-09 06:26:35.01533+00	1
f2dcc203-ccda-49be-8cf6-eddabcab421a	169ec5b85b2e33507dc82073b27e2dd95f999d8d730cf46133a20a86613cad6a	2026-05-09 06:37:06.422109+00	20260509063706_add_assignment_transfer_fields	\N	\N	2026-05-09 06:37:06.418114+00	1
f64916a4-91d8-494d-8986-8377c9119c39	309240bd4c88858cdd3ab349f2557b0647cc8560cdf554627e1933f8c9b2a113	2026-05-15 10:14:55.599919+00	20260515101455_add_branch_role_enum	\N	\N	2026-05-15 10:14:55.595589+00	1
5e5ca917-b55c-4ada-b0c1-390798afcd7c	a2430dcc0b2ae41b34e0f137657b9f0bd7a724341b3385ae68d5f1833d37ddf5	2026-05-15 10:36:13.410681+00	20260515102153_add_role_field		\N	2026-05-15 10:36:13.410681+00	0
\.


--
-- Data for Name: branch_assignments; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.branch_assignments (id, "employeeId", "branchId", role, "assignedBy", "startsAt", "endsAt", active, "createdAt", "isPrimary", "transferReason") FROM stdin;
5872d841-66d9-4b49-989d-ef14075e28cc	e850f694-efa0-472c-9260-9eaad2a4f69d	oyugis	BRANCH_ADMIN	super-admin-id	2026-05-09 06:38:04.345	2026-05-09 06:40:06.007	f	2026-05-09 06:38:04.35	f	Temporary rotation
43371bd3-942a-4f52-b48c-ba1835ca2d9f	e850f694-efa0-472c-9260-9eaad2a4f69d	boutique	BRANCH_ADMIN	super-admin-id	2026-05-09 06:40:06.018	\N	t	2026-05-09 06:40:06.018	t	Temporary rotation
8daf87d3-0763-4a89-b4d6-3fdb8340c5e9	9fb19147-df81-495c-88c8-0e9cc5e96269	branch-nairobi-west	BRANCH_ADMIN	system	2026-05-11 00:00:00	\N	t	2026-05-11 12:05:58.424	t	\N
6b6df18b-7c68-4cf0-87f1-3cf78aa7c640	5cfce901-dd37-466f-bba6-fc9bd9804744	kisii	EMPLOYEE	system	2026-05-12 00:00:00	\N	t	2026-05-12 18:31:02.778	t	\N
767a240e-0fb1-4cc0-9800-885848bba293	307d3295-6587-4cbc-ade9-8577d883465c	kisii	BRANCH_ADMIN	system	2026-05-13 00:00:00	\N	t	2026-05-13 04:22:19.174	t	\N
4ffd1268-e630-448a-8c13-4d8d80a9f436	dcc60810-50d9-40cf-8006-79c3dfab00dc	kisii	BRANCH_ADMIN	996b9220-5495-4238-a655-a99850e142ef	2026-01-01 00:00:00	\N	t	2026-05-18 09:13:24.084	t	\N
\.


--
-- Data for Name: employees; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.employees (id, "authUserId", "firstName", "lastName", "nationalId", "phoneNumber", status, "hiredAt", "createdAt", "updatedAt") FROM stdin;
e850f694-efa0-472c-9260-9eaad2a4f69d	debeda7a-7154-48e8-9eeb-c002952ddc6b	Antony	Otieno	\N	+1234567890	ACTIVE	2026-05-09 06:33:18.202	2026-05-09 06:33:18.202	2026-05-09 06:33:18.202
9fb19147-df81-495c-88c8-0e9cc5e96269	7daa4e11-6269-4c2e-a054-262cdaf822d9	Joseph	Ngige	\N	0795525513	ACTIVE	2026-05-11 12:04:55.02	2026-05-11 12:04:55.02	2026-05-11 12:04:55.02
5cfce901-dd37-466f-bba6-fc9bd9804744	2509bc88-85a3-42de-9169-de0cb87dfd53	John	Doe	\N	0700111222	ACTIVE	2026-05-12 18:24:51.574	2026-05-12 18:24:51.574	2026-05-12 18:24:51.574
307d3295-6587-4cbc-ade9-8577d883465c	732914ac-0673-45c2-9c47-81efad698ec3	Oasis	Admin	\N	0795525513	ACTIVE	2026-05-13 04:21:03.322	2026-05-13 04:21:03.322	2026-05-13 04:21:03.322
dcc60810-50d9-40cf-8006-79c3dfab00dc	996b9220-5495-4238-a655-a99850e142ef	Test	Admin	\N	\N	ACTIVE	2026-05-18 09:10:29.301	2026-05-18 09:10:29.301	2026-05-18 09:10:29.301
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: branch_assignments branch_assignments_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_assignments
    ADD CONSTRAINT branch_assignments_pkey PRIMARY KEY (id);


--
-- Name: employees employees_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.employees
    ADD CONSTRAINT employees_pkey PRIMARY KEY (id);


--
-- Name: branch_assignments_active_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX branch_assignments_active_idx ON public.branch_assignments USING btree (active);


--
-- Name: branch_assignments_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_assignments_branchId_idx" ON public.branch_assignments USING btree ("branchId");


--
-- Name: branch_assignments_employeeId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_assignments_employeeId_idx" ON public.branch_assignments USING btree ("employeeId");


--
-- Name: employees_authUserId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "employees_authUserId_idx" ON public.employees USING btree ("authUserId");


--
-- Name: employees_authUserId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "employees_authUserId_key" ON public.employees USING btree ("authUserId");


--
-- Name: employees_nationalId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "employees_nationalId_key" ON public.employees USING btree ("nationalId");


--
-- Name: branch_assignments branch_assignments_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_assignments
    ADD CONSTRAINT "branch_assignments_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public.employees(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: oasis_admin
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;


--
-- PostgreSQL database dump complete
--

\unrestrict n3oHBI2nSs2Mrb09eKi6CotJclefHQ4PVYmg9pKxG85y5Y1cUXFX4roax9bsshr

--
-- Database "oasis_employee_shadow" dump
--

WARNING:  database "oasis_employee_shadow" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict Mv0F9qvGUq59Cr4asrpwfzILoM9ulZe6MdUIyC2s7bFy3l2eBicWxsfagDuJOIF

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_employee_shadow; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_employee_shadow WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_employee_shadow OWNER TO oasis_admin;

\unrestrict Mv0F9qvGUq59Cr4asrpwfzILoM9ulZe6MdUIyC2s7bFy3l2eBicWxsfagDuJOIF
\connect oasis_employee_shadow
\restrict Mv0F9qvGUq59Cr4asrpwfzILoM9ulZe6MdUIyC2s7bFy3l2eBicWxsfagDuJOIF

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: oasis_admin
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO oasis_admin;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: oasis_admin
--

COMMENT ON SCHEMA public IS '';


--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: BranchRole; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."BranchRole" AS ENUM (
    'EMPLOYEE',
    'MANAGER',
    'SUPER_ADMIN',
    'BRANCH_ADMIN'
);


ALTER TYPE public."BranchRole" OWNER TO oasis_admin;

--
-- Name: EmployeeStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."EmployeeStatus" AS ENUM (
    'ACTIVE',
    'SUSPENDED',
    'TERMINATED',
    'ON_LEAVE'
);


ALTER TYPE public."EmployeeStatus" OWNER TO oasis_admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: branch_assignments; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.branch_assignments (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "employeeId" uuid NOT NULL,
    "branchId" text NOT NULL,
    role public."BranchRole" NOT NULL,
    "assignedBy" text NOT NULL,
    "startsAt" timestamp(3) without time zone NOT NULL,
    "endsAt" timestamp(3) without time zone,
    active boolean DEFAULT true NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "isPrimary" boolean DEFAULT true NOT NULL,
    "transferReason" text
);


ALTER TABLE public.branch_assignments OWNER TO oasis_admin;

--
-- Name: employees; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.employees (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "authUserId" text NOT NULL,
    "firstName" text NOT NULL,
    "lastName" text NOT NULL,
    "nationalId" text,
    "phoneNumber" text,
    status public."EmployeeStatus" DEFAULT 'ACTIVE'::public."EmployeeStatus" NOT NULL,
    "hiredAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.employees OWNER TO oasis_admin;

--
-- Data for Name: branch_assignments; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.branch_assignments (id, "employeeId", "branchId", role, "assignedBy", "startsAt", "endsAt", active, "createdAt", "isPrimary", "transferReason") FROM stdin;
\.


--
-- Data for Name: employees; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.employees (id, "authUserId", "firstName", "lastName", "nationalId", "phoneNumber", status, "hiredAt", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Name: branch_assignments branch_assignments_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_assignments
    ADD CONSTRAINT branch_assignments_pkey PRIMARY KEY (id);


--
-- Name: employees employees_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.employees
    ADD CONSTRAINT employees_pkey PRIMARY KEY (id);


--
-- Name: branch_assignments_active_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX branch_assignments_active_idx ON public.branch_assignments USING btree (active);


--
-- Name: branch_assignments_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_assignments_branchId_idx" ON public.branch_assignments USING btree ("branchId");


--
-- Name: branch_assignments_employeeId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_assignments_employeeId_idx" ON public.branch_assignments USING btree ("employeeId");


--
-- Name: employees_authUserId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "employees_authUserId_idx" ON public.employees USING btree ("authUserId");


--
-- Name: employees_authUserId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "employees_authUserId_key" ON public.employees USING btree ("authUserId");


--
-- Name: employees_nationalId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "employees_nationalId_key" ON public.employees USING btree ("nationalId");


--
-- Name: branch_assignments branch_assignments_employeeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_assignments
    ADD CONSTRAINT "branch_assignments_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES public.employees(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: oasis_admin
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;


--
-- PostgreSQL database dump complete
--

\unrestrict Mv0F9qvGUq59Cr4asrpwfzILoM9ulZe6MdUIyC2s7bFy3l2eBicWxsfagDuJOIF

--
-- Database "oasis_inventory" dump
--

WARNING:  database "oasis_inventory" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict 1fZMgTOxKd9RplzLpW6eITmjcLd7nYJhLDSYgKPDYuuf5YsZEIBZX9Jk0DxoXcP

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_inventory; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_inventory WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_inventory OWNER TO oasis_admin;

\unrestrict 1fZMgTOxKd9RplzLpW6eITmjcLd7nYJhLDSYgKPDYuuf5YsZEIBZX9Jk0DxoXcP
\connect oasis_inventory
\restrict 1fZMgTOxKd9RplzLpW6eITmjcLd7nYJhLDSYgKPDYuuf5YsZEIBZX9Jk0DxoXcP

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: oasis_admin
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO oasis_admin;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: oasis_admin
--

COMMENT ON SCHEMA public IS '';


--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: InventoryMovementType; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."InventoryMovementType" AS ENUM (
    'PURCHASE',
    'SALE',
    'ADJUSTMENT',
    'TRANSFER_IN',
    'TRANSFER_OUT',
    'DAMAGE',
    'RETURN'
);


ALTER TYPE public."InventoryMovementType" OWNER TO oasis_admin;

--
-- Name: PackagingUnitType; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."PackagingUnitType" AS ENUM (
    'PIECE',
    'BOX',
    'SACK',
    'CARTON',
    'PACK',
    'BUNDLE'
);


ALTER TYPE public."PackagingUnitType" OWNER TO oasis_admin;

--
-- Name: ProductStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."ProductStatus" AS ENUM (
    'ACTIVE',
    'DISCONTINUED'
);


ALTER TYPE public."ProductStatus" OWNER TO oasis_admin;

--
-- Name: ReservationStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."ReservationStatus" AS ENUM (
    'ACTIVE',
    'RELEASED',
    'COMPLETED',
    'EXPIRED'
);


ALTER TYPE public."ReservationStatus" OWNER TO oasis_admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO oasis_admin;

--
-- Name: branch_inventory; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.branch_inventory (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" uuid NOT NULL,
    "availableQuantity" integer DEFAULT 0 NOT NULL,
    "reservedQuantity" integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.branch_inventory OWNER TO oasis_admin;

--
-- Name: branch_packaged_inventory; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.branch_packaged_inventory (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" uuid NOT NULL,
    "packagingUnitId" uuid NOT NULL,
    quantity integer DEFAULT 0 NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "branchInventoryId" uuid NOT NULL
);


ALTER TABLE public.branch_packaged_inventory OWNER TO oasis_admin;

--
-- Name: global_inventory; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.global_inventory (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productId" uuid NOT NULL,
    "totalAvailable" integer DEFAULT 0 NOT NULL,
    "totalReserved" integer DEFAULT 0 NOT NULL,
    "totalDamaged" integer DEFAULT 0 NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.global_inventory OWNER TO oasis_admin;

--
-- Name: inventory_movements; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.inventory_movements (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" uuid NOT NULL,
    type public."InventoryMovementType" NOT NULL,
    quantity integer NOT NULL,
    reason text,
    "performedBy" text NOT NULL,
    "referenceId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.inventory_movements OWNER TO oasis_admin;

--
-- Name: inventory_reservations; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.inventory_reservations (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" uuid NOT NULL,
    quantity integer NOT NULL,
    "referenceId" text NOT NULL,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "completedAt" timestamp(3) without time zone,
    "createdBy" text NOT NULL,
    "releasedAt" timestamp(3) without time zone,
    status public."ReservationStatus" DEFAULT 'ACTIVE'::public."ReservationStatus" NOT NULL
);


ALTER TABLE public.inventory_reservations OWNER TO oasis_admin;

--
-- Name: product_packaging_units; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.product_packaging_units (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productId" uuid NOT NULL,
    "unitType" public."PackagingUnitType" NOT NULL,
    "unitName" text NOT NULL,
    "quantityPerUnit" integer NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.product_packaging_units OWNER TO oasis_admin;

--
-- Name: products; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.products (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    sku text NOT NULL,
    name text NOT NULL,
    description text,
    status public."ProductStatus" DEFAULT 'ACTIVE'::public."ProductStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.products OWNER TO oasis_admin;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
b06138f1-05fc-4173-812e-1c9092155ad2	3e833f098efecc6cf1a32a5820912fc752226a35221132c2ae6e25f9bb25aa0f	2026-05-09 09:20:59.529312+00	20260509082858_init_inventory_schema	\N	\N	2026-05-09 09:20:59.483372+00	1
7a006629-1479-446e-b3e5-a1add80a15b9	75c05a59c886a95f9156239c3e2c42eef24a57d6733e65dd1a07b883db60ad1b	2026-05-09 09:21:20.039216+00	20260509092120_add_global_inventory	\N	\N	2026-05-09 09:21:20.031033+00	1
00baad98-aea2-496e-8f53-2c6c5cdbec5a	9d97def324eb10879e0d6a08767c1c0fb17f32cd3267d7ed6ad6754641362564	2026-05-09 09:49:07.078036+00	20260509094907_add_packaged_inventory	\N	\N	2026-05-09 09:49:07.054116+00	1
a2f1dc3a-9fa5-4961-93ef-b7dd6fa12432	e7b976b0ab48c3b96a56803f0746c1393ec54231abcef36af0e951cc7e7a8f86	2026-05-09 10:03:28.024586+00	20260509100328_upgrade_inventory_reservations	\N	\N	2026-05-09 10:03:28.020884+00	1
9eec5de2-4fb2-4fd6-a7b3-2f1cda362045	a58756033b383e1793b89b2ec6bab4bcbefa7c99a5532f5ef59aa9f4e1845f76	2026-05-13 09:02:12.797328+00	20260513090212_packaged_inventory_relations	\N	\N	2026-05-13 09:02:12.788834+00	1
\.


--
-- Data for Name: branch_inventory; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.branch_inventory (id, "branchId", "productId", "availableQuantity", "reservedQuantity", "createdAt", "updatedAt") FROM stdin;
0f3c76ad-99d8-499c-9793-c87de0a24e46	branch-kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	30	0	2026-05-12 13:31:32.364	2026-05-12 13:31:32.369
9ee7af94-42f6-4a62-a7a6-83a23dc18e96	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	490	150	2026-05-12 13:10:17.874	2026-05-12 14:48:00.421
4283526a-0065-442a-a2cb-fc13510926d7	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	114	126	2026-05-13 05:49:42.157	2026-05-14 09:38:42.523
\.


--
-- Data for Name: branch_packaged_inventory; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.branch_packaged_inventory (id, "branchId", "productId", "packagingUnitId", quantity, "updatedAt", "branchInventoryId") FROM stdin;
\.


--
-- Data for Name: global_inventory; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.global_inventory (id, "productId", "totalAvailable", "totalReserved", "totalDamaged", "updatedAt") FROM stdin;
c4b40cdc-58e0-4394-8092-1ea8a76c84b6	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	570	0	0	2026-05-14 08:34:16.791
\.


--
-- Data for Name: inventory_movements; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.inventory_movements (id, "branchId", "productId", type, quantity, reason, "performedBy", "referenceId", "createdAt") FROM stdin;
9ad1eec2-a46d-4b6d-9ed7-8b9766cd47c8	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_IN	500	Initial warehouse allocation	Joseph Ngige	\N	2026-05-12 13:10:17.882
ab835a78-a80f-42f3-a779-46f98afbb15e	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	PURCHASE	20	Manual stock purchase	Joseph Ngige	\N	2026-05-12 13:31:12.289
ba4e62a3-9a22-4ccc-a28b-4c5bc4a08da9	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_OUT	30	Redistribution to Kisii	Joseph Ngige	\N	2026-05-12 13:31:32.348
bde64575-d0a9-44d2-a61a-cfbf3c88ff02	branch-kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_IN	30	Redistribution to Kisii	Joseph Ngige	\N	2026-05-12 13:31:32.367
a991dea7-2419-4270-8c00-9cd8ec10f859	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_IN	10	low stock	732914ac-0673-45c2-9c47-81efad698ec3	\N	2026-05-13 05:49:42.167
5fea22ec-d4b2-498a-b2e1-e2ce93eeb0f5	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_IN	10	low stock 	732914ac-0673-45c2-9c47-81efad698ec3	\N	2026-05-13 07:49:48.094
a91be6cc-80da-4a83-bc33-2db5c8a80bbc	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_IN	10	low stock	732914ac-0673-45c2-9c47-81efad698ec3	\N	2026-05-13 09:44:15.314
5b647f5c-1653-4933-a1a1-02809be1490e	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_IN	5	low stock	732914ac-0673-45c2-9c47-81efad698ec3	\N	2026-05-13 09:44:49.846
19b1143b-8bea-42bc-8b65-47e17fa2a570	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_IN	50	Transfer from GLOBAL_WAREHOUSE	732914ac-0673-45c2-9c47-81efad698ec3	\N	2026-05-14 08:20:54.545
2a13d510-ed6f-4f03-b89a-cdf1ce6beb08	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TRANSFER_IN	50	Transfer from GLOBAL_WAREHOUSE	732914ac-0673-45c2-9c47-81efad698ec3	\N	2026-05-14 08:34:16.77
\.


--
-- Data for Name: inventory_reservations; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.inventory_reservations (id, "branchId", "productId", quantity, "referenceId", "expiresAt", "createdAt", "completedAt", "createdBy", "releasedAt", status) FROM stdin;
0e03edf5-74f9-407e-ad97-3e6424c859b4	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	30	temporary-order	2026-05-12 13:49:12.5	2026-05-12 13:34:12.531	\N	9fb19147-df81-495c-88c8-0e9cc5e96269	\N	ACTIVE
a6354a7a-fe75-435b-9de8-6ca92df22f2d	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	70	temporary-order	2026-05-12 14:08:23.253	2026-05-12 13:53:23.276	\N	9fb19147-df81-495c-88c8-0e9cc5e96269	\N	ACTIVE
32d414e1-1837-4897-a9cb-24a7084ad24a	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	30	temporary-order	2026-05-12 14:37:21.507	2026-05-12 14:22:21.513	\N	9fb19147-df81-495c-88c8-0e9cc5e96269	\N	ACTIVE
4c07258c-f414-4bc5-a618-e52d3f800f89	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	20	temporary-order	2026-05-12 15:03:00.403	2026-05-12 14:48:00.416	\N	9fb19147-df81-495c-88c8-0e9cc5e96269	\N	ACTIVE
f3150ba0-55ab-467b-b90b-3be798f1bfae	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	2	temporary-order	2026-05-13 06:30:07.072	2026-05-13 06:15:07.087	2026-05-13 06:15:46.614	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
16291b2e-b53f-4637-8224-4c90fadf9832	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 06:28:07.785	2026-05-13 06:13:07.792	2026-05-13 06:17:11.558	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
01e5633f-f512-4eb4-b180-47d0cbeee307	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 06:41:31.683	2026-05-13 06:26:31.69	2026-05-13 06:26:39.698	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
ff9dcd2b-2477-43f4-8cee-dc9ff4eb7b4b	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 07:00:35.565	2026-05-13 06:45:35.58	2026-05-13 06:46:41.128	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
bf09c70e-12dc-47e3-a86b-a70cd440454e	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 07:27:39.666	2026-05-13 07:12:39.68	2026-05-13 07:13:04.694	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
b2e37711-5399-4839-9983-6b5938fad799	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 07:41:33.939	2026-05-13 07:26:33.951	2026-05-13 07:27:51.511	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
508445ec-565d-4a0d-b8a6-dd6adfe322b5	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 08:02:30.861	2026-05-13 07:47:30.869	2026-05-13 07:47:50.543	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
10c6da2b-7401-4afd-ab7f-511087879b1f	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	2	temporary-order	2026-05-13 09:39:42.896	2026-05-13 09:24:42.942	2026-05-13 09:25:16.886	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
31b17e41-6c29-4361-baf4-aa3e7db627f8	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 09:41:18.203	2026-05-13 09:26:18.218	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	2026-05-13 09:26:51.424	RELEASED
1f091fda-58ec-4a71-9898-c7f9b87e565f	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 09:42:20.128	2026-05-13 09:27:20.146	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
f19d17b3-8331-4758-b0d1-42c9d98c3de5	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 09:45:19.425	2026-05-13 09:30:19.443	2026-05-13 09:30:27.065	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
2cf5b379-b74d-4cb3-a2be-5d65d0f21570	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	20	temporary-order	2026-05-13 11:01:52.109	2026-05-13 10:46:52.15	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	2026-05-13 14:53:32.553	RELEASED
37c8add9-75a2-40f9-be22-a6c10e67e2c4	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	20	temporary-order	2026-05-13 11:01:52.107	2026-05-13 10:46:52.151	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	2026-05-13 14:53:42.672	RELEASED
b2a6ef87-cbfc-4cd9-a649-3ec2e660e3a6	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	20	temporary-order	2026-05-13 11:01:52.111	2026-05-13 10:46:52.162	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	2026-05-13 14:53:46.831	RELEASED
06d2f78c-b2ce-4fd2-87c1-f7fca0eb2664	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	20	temporary-order	2026-05-13 11:01:52.09	2026-05-13 10:46:52.132	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	2026-05-13 14:53:51.991	RELEASED
50bb7e95-ece5-48cd-b9fc-09270c5b659d	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	1	temporary-order	2026-05-13 11:01:27.09	2026-05-13 10:46:27.114	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	2026-05-13 14:53:58.819	RELEASED
6bfb4848-719e-4af1-a80b-7d302d12696c	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	10	temporary-order	2026-05-14 07:08:47.314	2026-05-14 06:53:47.349	2026-05-14 06:54:08.256	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	COMPLETED
ef423087-6f03-4171-89f4-6852c87ff486	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	5	temporary-order	2026-05-14 08:26:33.986	2026-05-14 08:11:34.005	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
e5613934-8694-418e-81e1-66611af21b12	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	20	temporary-order	2026-05-14 09:46:53.483	2026-05-14 09:31:53.505	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
826699f9-3eb1-45d6-b680-b671350e9b6a	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	5	temporary-order	2026-05-14 09:53:42.386	2026-05-14 09:38:42.411	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
cfb0b552-b72b-4c63-95cd-acc62df5e5ef	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	5	temporary-order	2026-05-14 09:53:42.411	2026-05-14 09:38:42.424	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
0732e76d-769c-4931-8264-376b6711f0e4	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	5	temporary-order	2026-05-14 09:53:42.423	2026-05-14 09:38:42.431	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
fa7afc58-379b-4553-8111-fb0defa46177	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	5	temporary-order	2026-05-14 09:53:42.478	2026-05-14 09:38:42.485	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
9334c76e-0a7d-4d20-82d1-35c2775ba3b7	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	5	temporary-order	2026-05-14 09:53:42.48	2026-05-14 09:38:42.492	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
7071797c-95b2-420b-be95-7031a61ac891	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	25	temporary-order	2026-05-14 09:53:42.501	2026-05-14 09:38:42.508	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
1dd96121-872b-41ae-89d8-fbbe24b0c94e	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	25	temporary-order	2026-05-14 09:53:42.516	2026-05-14 09:38:42.52	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
e341e837-d38b-45c8-ae08-a94de5d69a20	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	25	temporary-order	2026-05-14 09:53:42.518	2026-05-14 09:38:42.521	\N	5cfce901-dd37-466f-bba6-fc9bd9804744	\N	ACTIVE
\.


--
-- Data for Name: product_packaging_units; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.product_packaging_units (id, "productId", "unitType", "unitName", "quantityPerUnit", "createdAt") FROM stdin;
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.products (id, sku, name, description, status, "createdAt", "updatedAt") FROM stdin;
9bfe43f2-d27a-444d-a69f-0538e5fe354f	TN-190	Nike TN 190	Test sneaker product	ACTIVE	2026-05-11 14:59:07.707	2026-05-11 14:59:07.707
3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	Test sneaker product	ACTIVE	2026-05-11 14:59:25.78	2026-05-11 14:59:25.78
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: branch_inventory branch_inventory_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_inventory
    ADD CONSTRAINT branch_inventory_pkey PRIMARY KEY (id);


--
-- Name: branch_packaged_inventory branch_packaged_inventory_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_packaged_inventory
    ADD CONSTRAINT branch_packaged_inventory_pkey PRIMARY KEY (id);


--
-- Name: global_inventory global_inventory_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.global_inventory
    ADD CONSTRAINT global_inventory_pkey PRIMARY KEY (id);


--
-- Name: inventory_movements inventory_movements_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.inventory_movements
    ADD CONSTRAINT inventory_movements_pkey PRIMARY KEY (id);


--
-- Name: inventory_reservations inventory_reservations_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.inventory_reservations
    ADD CONSTRAINT inventory_reservations_pkey PRIMARY KEY (id);


--
-- Name: product_packaging_units product_packaging_units_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.product_packaging_units
    ADD CONSTRAINT product_packaging_units_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: branch_inventory_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_inventory_branchId_idx" ON public.branch_inventory USING btree ("branchId");


--
-- Name: branch_inventory_branchId_productId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "branch_inventory_branchId_productId_key" ON public.branch_inventory USING btree ("branchId", "productId");


--
-- Name: branch_packaged_inventory_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_packaged_inventory_branchId_idx" ON public.branch_packaged_inventory USING btree ("branchId");


--
-- Name: branch_packaged_inventory_branchId_productId_packagingUnitI_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "branch_packaged_inventory_branchId_productId_packagingUnitI_key" ON public.branch_packaged_inventory USING btree ("branchId", "productId", "packagingUnitId");


--
-- Name: branch_packaged_inventory_branchInventoryId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_packaged_inventory_branchInventoryId_idx" ON public.branch_packaged_inventory USING btree ("branchInventoryId");


--
-- Name: branch_packaged_inventory_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_packaged_inventory_productId_idx" ON public.branch_packaged_inventory USING btree ("productId");


--
-- Name: global_inventory_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "global_inventory_productId_idx" ON public.global_inventory USING btree ("productId");


--
-- Name: global_inventory_productId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "global_inventory_productId_key" ON public.global_inventory USING btree ("productId");


--
-- Name: inventory_movements_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "inventory_movements_branchId_idx" ON public.inventory_movements USING btree ("branchId");


--
-- Name: inventory_movements_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "inventory_movements_productId_idx" ON public.inventory_movements USING btree ("productId");


--
-- Name: inventory_movements_type_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX inventory_movements_type_idx ON public.inventory_movements USING btree (type);


--
-- Name: inventory_reservations_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "inventory_reservations_branchId_idx" ON public.inventory_reservations USING btree ("branchId");


--
-- Name: inventory_reservations_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "inventory_reservations_productId_idx" ON public.inventory_reservations USING btree ("productId");


--
-- Name: product_packaging_units_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "product_packaging_units_productId_idx" ON public.product_packaging_units USING btree ("productId");


--
-- Name: products_sku_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX products_sku_idx ON public.products USING btree (sku);


--
-- Name: products_sku_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX products_sku_key ON public.products USING btree (sku);


--
-- Name: branch_inventory branch_inventory_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_inventory
    ADD CONSTRAINT "branch_inventory_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: branch_packaged_inventory branch_packaged_inventory_branchInventoryId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_packaged_inventory
    ADD CONSTRAINT "branch_packaged_inventory_branchInventoryId_fkey" FOREIGN KEY ("branchInventoryId") REFERENCES public.branch_inventory(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: branch_packaged_inventory branch_packaged_inventory_packagingUnitId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_packaged_inventory
    ADD CONSTRAINT "branch_packaged_inventory_packagingUnitId_fkey" FOREIGN KEY ("packagingUnitId") REFERENCES public.product_packaging_units(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: global_inventory global_inventory_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.global_inventory
    ADD CONSTRAINT "global_inventory_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: inventory_movements inventory_movements_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.inventory_movements
    ADD CONSTRAINT "inventory_movements_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: product_packaging_units product_packaging_units_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.product_packaging_units
    ADD CONSTRAINT "product_packaging_units_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: oasis_admin
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;


--
-- PostgreSQL database dump complete
--

\unrestrict 1fZMgTOxKd9RplzLpW6eITmjcLd7nYJhLDSYgKPDYuuf5YsZEIBZX9Jk0DxoXcP

--
-- Database "oasis_inventory_shadow" dump
--

WARNING:  database "oasis_inventory_shadow" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict l5FiIdALU6NorJvOb1qFvA5cIO1pQ4QkxyloFqIt1YOl1Yd7XSIM4kSP9FQE3Fv

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_inventory_shadow; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_inventory_shadow WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_inventory_shadow OWNER TO oasis_admin;

\unrestrict l5FiIdALU6NorJvOb1qFvA5cIO1pQ4QkxyloFqIt1YOl1Yd7XSIM4kSP9FQE3Fv
\connect oasis_inventory_shadow
\restrict l5FiIdALU6NorJvOb1qFvA5cIO1pQ4QkxyloFqIt1YOl1Yd7XSIM4kSP9FQE3Fv

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: oasis_admin
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO oasis_admin;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: oasis_admin
--

COMMENT ON SCHEMA public IS '';


--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: InventoryMovementType; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."InventoryMovementType" AS ENUM (
    'PURCHASE',
    'SALE',
    'ADJUSTMENT',
    'TRANSFER_IN',
    'TRANSFER_OUT',
    'DAMAGE',
    'RETURN'
);


ALTER TYPE public."InventoryMovementType" OWNER TO oasis_admin;

--
-- Name: PackagingUnitType; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."PackagingUnitType" AS ENUM (
    'PIECE',
    'BOX',
    'SACK',
    'CARTON',
    'PACK',
    'BUNDLE'
);


ALTER TYPE public."PackagingUnitType" OWNER TO oasis_admin;

--
-- Name: ProductStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."ProductStatus" AS ENUM (
    'ACTIVE',
    'DISCONTINUED'
);


ALTER TYPE public."ProductStatus" OWNER TO oasis_admin;

--
-- Name: ReservationStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."ReservationStatus" AS ENUM (
    'ACTIVE',
    'RELEASED',
    'COMPLETED',
    'EXPIRED'
);


ALTER TYPE public."ReservationStatus" OWNER TO oasis_admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: branch_inventory; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.branch_inventory (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" uuid NOT NULL,
    "availableQuantity" integer DEFAULT 0 NOT NULL,
    "reservedQuantity" integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.branch_inventory OWNER TO oasis_admin;

--
-- Name: branch_packaged_inventory; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.branch_packaged_inventory (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" uuid NOT NULL,
    "packagingUnitId" uuid NOT NULL,
    quantity integer DEFAULT 0 NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.branch_packaged_inventory OWNER TO oasis_admin;

--
-- Name: global_inventory; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.global_inventory (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productId" uuid NOT NULL,
    "totalAvailable" integer DEFAULT 0 NOT NULL,
    "totalReserved" integer DEFAULT 0 NOT NULL,
    "totalDamaged" integer DEFAULT 0 NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.global_inventory OWNER TO oasis_admin;

--
-- Name: inventory_movements; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.inventory_movements (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" uuid NOT NULL,
    type public."InventoryMovementType" NOT NULL,
    quantity integer NOT NULL,
    reason text,
    "performedBy" text NOT NULL,
    "referenceId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.inventory_movements OWNER TO oasis_admin;

--
-- Name: inventory_reservations; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.inventory_reservations (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" uuid NOT NULL,
    quantity integer NOT NULL,
    "referenceId" text NOT NULL,
    "expiresAt" timestamp(3) without time zone NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "completedAt" timestamp(3) without time zone,
    "createdBy" text NOT NULL,
    "releasedAt" timestamp(3) without time zone,
    status public."ReservationStatus" DEFAULT 'ACTIVE'::public."ReservationStatus" NOT NULL
);


ALTER TABLE public.inventory_reservations OWNER TO oasis_admin;

--
-- Name: product_packaging_units; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.product_packaging_units (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productId" uuid NOT NULL,
    "unitType" public."PackagingUnitType" NOT NULL,
    "unitName" text NOT NULL,
    "quantityPerUnit" integer NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.product_packaging_units OWNER TO oasis_admin;

--
-- Name: products; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.products (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    sku text NOT NULL,
    name text NOT NULL,
    description text,
    status public."ProductStatus" DEFAULT 'ACTIVE'::public."ProductStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.products OWNER TO oasis_admin;

--
-- Data for Name: branch_inventory; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.branch_inventory (id, "branchId", "productId", "availableQuantity", "reservedQuantity", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: branch_packaged_inventory; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.branch_packaged_inventory (id, "branchId", "productId", "packagingUnitId", quantity, "updatedAt") FROM stdin;
\.


--
-- Data for Name: global_inventory; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.global_inventory (id, "productId", "totalAvailable", "totalReserved", "totalDamaged", "updatedAt") FROM stdin;
\.


--
-- Data for Name: inventory_movements; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.inventory_movements (id, "branchId", "productId", type, quantity, reason, "performedBy", "referenceId", "createdAt") FROM stdin;
\.


--
-- Data for Name: inventory_reservations; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.inventory_reservations (id, "branchId", "productId", quantity, "referenceId", "expiresAt", "createdAt", "completedAt", "createdBy", "releasedAt", status) FROM stdin;
\.


--
-- Data for Name: product_packaging_units; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.product_packaging_units (id, "productId", "unitType", "unitName", "quantityPerUnit", "createdAt") FROM stdin;
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.products (id, sku, name, description, status, "createdAt", "updatedAt") FROM stdin;
\.


--
-- Name: branch_inventory branch_inventory_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_inventory
    ADD CONSTRAINT branch_inventory_pkey PRIMARY KEY (id);


--
-- Name: branch_packaged_inventory branch_packaged_inventory_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_packaged_inventory
    ADD CONSTRAINT branch_packaged_inventory_pkey PRIMARY KEY (id);


--
-- Name: global_inventory global_inventory_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.global_inventory
    ADD CONSTRAINT global_inventory_pkey PRIMARY KEY (id);


--
-- Name: inventory_movements inventory_movements_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.inventory_movements
    ADD CONSTRAINT inventory_movements_pkey PRIMARY KEY (id);


--
-- Name: inventory_reservations inventory_reservations_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.inventory_reservations
    ADD CONSTRAINT inventory_reservations_pkey PRIMARY KEY (id);


--
-- Name: product_packaging_units product_packaging_units_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.product_packaging_units
    ADD CONSTRAINT product_packaging_units_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: branch_inventory_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_inventory_branchId_idx" ON public.branch_inventory USING btree ("branchId");


--
-- Name: branch_inventory_branchId_productId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "branch_inventory_branchId_productId_key" ON public.branch_inventory USING btree ("branchId", "productId");


--
-- Name: branch_packaged_inventory_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_packaged_inventory_branchId_idx" ON public.branch_packaged_inventory USING btree ("branchId");


--
-- Name: branch_packaged_inventory_branchId_productId_packagingUnitI_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "branch_packaged_inventory_branchId_productId_packagingUnitI_key" ON public.branch_packaged_inventory USING btree ("branchId", "productId", "packagingUnitId");


--
-- Name: branch_packaged_inventory_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "branch_packaged_inventory_productId_idx" ON public.branch_packaged_inventory USING btree ("productId");


--
-- Name: global_inventory_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "global_inventory_productId_idx" ON public.global_inventory USING btree ("productId");


--
-- Name: global_inventory_productId_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX "global_inventory_productId_key" ON public.global_inventory USING btree ("productId");


--
-- Name: inventory_movements_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "inventory_movements_branchId_idx" ON public.inventory_movements USING btree ("branchId");


--
-- Name: inventory_movements_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "inventory_movements_productId_idx" ON public.inventory_movements USING btree ("productId");


--
-- Name: inventory_movements_type_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX inventory_movements_type_idx ON public.inventory_movements USING btree (type);


--
-- Name: inventory_reservations_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "inventory_reservations_branchId_idx" ON public.inventory_reservations USING btree ("branchId");


--
-- Name: inventory_reservations_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "inventory_reservations_productId_idx" ON public.inventory_reservations USING btree ("productId");


--
-- Name: product_packaging_units_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "product_packaging_units_productId_idx" ON public.product_packaging_units USING btree ("productId");


--
-- Name: products_sku_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX products_sku_idx ON public.products USING btree (sku);


--
-- Name: products_sku_key; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE UNIQUE INDEX products_sku_key ON public.products USING btree (sku);


--
-- Name: branch_inventory branch_inventory_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_inventory
    ADD CONSTRAINT "branch_inventory_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: branch_packaged_inventory branch_packaged_inventory_packagingUnitId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.branch_packaged_inventory
    ADD CONSTRAINT "branch_packaged_inventory_packagingUnitId_fkey" FOREIGN KEY ("packagingUnitId") REFERENCES public.product_packaging_units(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: global_inventory global_inventory_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.global_inventory
    ADD CONSTRAINT "global_inventory_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: inventory_movements inventory_movements_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.inventory_movements
    ADD CONSTRAINT "inventory_movements_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: product_packaging_units product_packaging_units_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.product_packaging_units
    ADD CONSTRAINT "product_packaging_units_productId_fkey" FOREIGN KEY ("productId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: oasis_admin
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;


--
-- PostgreSQL database dump complete
--

\unrestrict l5FiIdALU6NorJvOb1qFvA5cIO1pQ4QkxyloFqIt1YOl1Yd7XSIM4kSP9FQE3Fv

--
-- Database "oasis_notification" dump
--

WARNING:  database "oasis_notification" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict 98pAPwk1iXzwbwGG5PjTSDhzrT462KefqtBeuW85s2Z82ksMQLpTRVhrqtfl62s

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_notification; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_notification WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_notification OWNER TO oasis_admin;

\unrestrict 98pAPwk1iXzwbwGG5PjTSDhzrT462KefqtBeuW85s2Z82ksMQLpTRVhrqtfl62s
\connect oasis_notification
\restrict 98pAPwk1iXzwbwGG5PjTSDhzrT462KefqtBeuW85s2Z82ksMQLpTRVhrqtfl62s

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: NotificationStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."NotificationStatus" AS ENUM (
    'PENDING',
    'PROCESSING',
    'SENT',
    'FAILED',
    'RETRYING'
);


ALTER TYPE public."NotificationStatus" OWNER TO oasis_admin;

--
-- Name: NotificationType; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."NotificationType" AS ENUM (
    'SMS',
    'EMAIL',
    'PUSH',
    'MPESA_PROMPT'
);


ALTER TYPE public."NotificationType" OWNER TO oasis_admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO oasis_admin;

--
-- Name: notifications; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.notifications (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    type public."NotificationType" NOT NULL,
    status public."NotificationStatus" DEFAULT 'PENDING'::public."NotificationStatus" NOT NULL,
    recipient text NOT NULL,
    subject text,
    message text NOT NULL,
    provider text,
    "referenceId" text,
    retries integer DEFAULT 0 NOT NULL,
    error text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.notifications OWNER TO oasis_admin;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
c542feeb-ebf0-493f-b42f-839c132b75d7	64abc44abb087ede747daa43443b98124cc74f6af5ca7fae1d8e36d2107daa6e	2026-05-10 07:27:26.770194+00	20260510072726_init_notification_schema	\N	\N	2026-05-10 07:27:26.763411+00	1
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.notifications (id, type, status, recipient, subject, message, provider, "referenceId", retries, error, "createdAt", "updatedAt") FROM stdin;
740adbd7-2570-4fa1-b132-f02d5c289b6b	SMS	PENDING	254700000000	\N	Order approved successfully	\N	\N	0	\N	2026-05-10 12:52:57.647	2026-05-10 12:52:57.647
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: notifications notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (id);


--
-- Name: notifications_status_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX notifications_status_idx ON public.notifications USING btree (status);


--
-- Name: notifications_type_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX notifications_type_idx ON public.notifications USING btree (type);


--
-- PostgreSQL database dump complete
--

\unrestrict 98pAPwk1iXzwbwGG5PjTSDhzrT462KefqtBeuW85s2Z82ksMQLpTRVhrqtfl62s

--
-- Database "oasis_notification_shadow" dump
--

WARNING:  database "oasis_notification_shadow" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict P0CTa9CFU5R5KnfvI7CuLgBbF13xo74c85hFq2u7NcqKRIo9frcg1MBhyi3qocO

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_notification_shadow; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_notification_shadow WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_notification_shadow OWNER TO oasis_admin;

\unrestrict P0CTa9CFU5R5KnfvI7CuLgBbF13xo74c85hFq2u7NcqKRIo9frcg1MBhyi3qocO
\connect oasis_notification_shadow
\restrict P0CTa9CFU5R5KnfvI7CuLgBbF13xo74c85hFq2u7NcqKRIo9frcg1MBhyi3qocO

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: oasis_admin
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO oasis_admin;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: oasis_admin
--

COMMENT ON SCHEMA public IS '';


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: oasis_admin
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;


--
-- PostgreSQL database dump complete
--

\unrestrict P0CTa9CFU5R5KnfvI7CuLgBbF13xo74c85hFq2u7NcqKRIo9frcg1MBhyi3qocO

--
-- Database "oasis_order" dump
--

WARNING:  database "oasis_order" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict jxeYmbohbr8UAKB5mIXEwQFGbhYixl5yqyuglQpyFAEoWtMRwbKUHSSzl9Wfshu

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_order; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_order WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_order OWNER TO oasis_admin;

\unrestrict jxeYmbohbr8UAKB5mIXEwQFGbhYixl5yqyuglQpyFAEoWtMRwbKUHSSzl9Wfshu
\connect oasis_order
\restrict jxeYmbohbr8UAKB5mIXEwQFGbhYixl5yqyuglQpyFAEoWtMRwbKUHSSzl9Wfshu

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: OrderStatus; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."OrderStatus" AS ENUM (
    'PENDING',
    'ON_HOLD',
    'APPROVED',
    'REJECTED',
    'COMPLETED',
    'CANCELLED'
);


ALTER TYPE public."OrderStatus" OWNER TO oasis_admin;

--
-- Name: OrderType; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."OrderType" AS ENUM (
    'WHOLESALE',
    'RETAIL'
);


ALTER TYPE public."OrderType" OWNER TO oasis_admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO oasis_admin;

--
-- Name: order_approvals; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.order_approvals (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "orderId" uuid NOT NULL,
    "approvedBy" text NOT NULL,
    "previousStatus" public."OrderStatus" NOT NULL,
    "newStatus" public."OrderStatus" NOT NULL,
    reason text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.order_approvals OWNER TO oasis_admin;

--
-- Name: order_items; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.order_items (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "orderId" uuid NOT NULL,
    "productId" text NOT NULL,
    "productSku" text NOT NULL,
    "productName" text NOT NULL,
    quantity integer NOT NULL,
    "wholesalePrice" numeric(12,2) NOT NULL,
    "retailPrice" numeric(12,2),
    "selectedPrice" numeric(12,2) NOT NULL,
    total numeric(12,2) NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.order_items OWNER TO oasis_admin;

--
-- Name: orders; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.orders (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "employeeId" text NOT NULL,
    "orderType" public."OrderType" NOT NULL,
    status public."OrderStatus" DEFAULT 'PENDING'::public."OrderStatus" NOT NULL,
    subtotal numeric(12,2) NOT NULL,
    total numeric(12,2) NOT NULL,
    notes text,
    "reservationReference" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.orders OWNER TO oasis_admin;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
51dcfbb0-9872-40b8-8ab9-38022b98bcbe	303f65cf609a0ceff95166ea7c5137610f8e102837d185b6c196866d453ab872	2026-05-09 11:29:27.042611+00	20260509112927_init_order_schema	\N	\N	2026-05-09 11:29:27.023337+00	1
\.


--
-- Data for Name: order_approvals; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.order_approvals (id, "orderId", "approvedBy", "previousStatus", "newStatus", reason, "createdAt") FROM stdin;
3e76f6f9-3c59-465f-91fa-ef31ef46b754	2d35c905-5765-45eb-b949-0d7f8eb755be	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 06:15:46.629
f783d412-545f-4b91-9c48-bb8a25577272	f8aa7c74-0088-4866-82e6-69d59a91048f	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 06:17:11.565
68009afd-ff15-4259-aec2-45dc020d4104	bb9d102f-bb97-4155-92de-8a5b79d7e8ce	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 06:26:39.707
44ea8c4e-6901-46a5-81f5-38bf6dd3e291	9572e0ae-a818-4548-9225-cdced8580ac3	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 06:46:41.135
70d95403-947e-4247-97e2-db475671ddb6	1003b50f-1bfa-47f0-9c3e-e869772337d6	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 07:13:04.699
785398bd-0e27-45e6-88dd-59742368038f	cdc496f9-774c-4ce0-a454-324373237ab6	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 07:27:51.521
35abd430-26bd-4933-89c2-fc7c1933cfc9	9a18086e-b28f-4845-a323-7e905d50451f	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 07:47:50.552
99a5d2ed-cef1-40ec-a56b-5849f4fe2059	7055d52c-0bc4-47b1-8d1d-86d824527a0e	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 09:25:16.898
74856992-5ba1-4f94-b56a-615dee01687c	7fb23e55-565c-4e57-b169-a2785f0719fe	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	REJECTED	customer cancelled 	2026-05-13 09:26:51.435
038f9800-f420-4855-9f01-f4f644836386	947a4ea9-128e-41e6-8036-b74653afcb2b	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	ON_HOLD	\N	2026-05-13 09:27:28.243
88e19585-f033-498c-a988-8d87e5592266	86a51708-5a77-4282-888a-1b70546c80da	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-13 09:30:27.076
c4ffbdc4-9494-4b60-a2e0-9d0b39e0b04e	aae7b539-e4dd-4cb8-ac82-fb4f3a80226c	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	REJECTED	oversell	2026-05-13 14:53:32.56
a7e148f7-e26e-4057-a119-88959c47a6bd	812b4d2e-1b45-4547-91a2-e2f1c395d29a	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	REJECTED	oversell	2026-05-13 14:53:42.691
4e0af303-8227-4c4f-88e8-d0bf2b01468c	f11a8549-b5b2-4b5d-9e87-9fac2ccdde57	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	REJECTED		2026-05-13 14:53:46.848
a28e90d8-a181-45b4-aff0-a466b961a756	8989c035-203e-4ba4-a9c9-0154098eca4d	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	REJECTED		2026-05-13 14:53:51.999
2067f89b-80bd-4895-a403-b9852b37c7c1	78e13b49-1047-42af-8111-aaa120b45959	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	REJECTED		2026-05-13 14:53:58.825
1373ff7a-b831-45bf-b1da-a12be80bffe9	a8bef298-7274-4f49-8310-fd586018f31f	732914ac-0673-45c2-9c47-81efad698ec3	PENDING	APPROVED	\N	2026-05-14 06:54:08.27
\.


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.order_items (id, "orderId", "productId", "productSku", "productName", quantity, "wholesalePrice", "retailPrice", "selectedPrice", total, "createdAt") FROM stdin;
439b1f74-c661-4268-814c-126704f1cb3d	b95f1657-485c-4633-9c01-d4315c884bec	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	30	180.00	180.00	180.00	5400.00	2026-05-12 13:34:12.625
c5c4d635-e927-431b-9777-8ca9f8d13f8e	15cea308-3e49-4c42-8fe8-4aa3ccbafc33	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	30	180.00	180.00	180.00	5400.00	2026-05-12 14:22:21.535
a6536518-609e-4c7a-a2ab-f5489a912a3e	213687de-8153-495a-9cea-6165f2b0de3d	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	20	180.00	180.00	180.00	3600.00	2026-05-12 14:48:00.439
5d76890f-5ded-46f1-a0b3-fd262480f69b	f8aa7c74-0088-4866-82e6-69d59a91048f	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 06:13:07.881
492d5be7-dcde-4b1e-82dd-f076541d9002	2d35c905-5765-45eb-b949-0d7f8eb755be	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	2	0.00	\N	0.00	0.00	2026-05-13 06:15:07.128
250f46e1-9389-4799-b94c-2b539df0e597	bb9d102f-bb97-4155-92de-8a5b79d7e8ce	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 06:26:31.714
72932ff7-5392-4b4f-8319-685f8e5a9ec8	9572e0ae-a818-4548-9225-cdced8580ac3	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 06:45:35.597
fd0765d8-7519-4ebf-b062-9dab55eb3f9a	1003b50f-1bfa-47f0-9c3e-e869772337d6	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 07:12:39.698
91e7b158-96cd-4cb2-bb5c-d0177830a01d	cdc496f9-774c-4ce0-a454-324373237ab6	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 07:26:34.063
08bd6484-ab3f-45ba-9290-8f85e41c1fda	9a18086e-b28f-4845-a323-7e905d50451f	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 07:47:30.902
f48783eb-bff3-43b7-afc0-716736c43eb7	7055d52c-0bc4-47b1-8d1d-86d824527a0e	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	2	0.00	\N	0.00	0.00	2026-05-13 09:24:42.974
0d030123-40fb-45ae-88dd-fb71e3743b01	7fb23e55-565c-4e57-b169-a2785f0719fe	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 09:26:18.259
d3f391ff-5091-4f45-8cad-be4dda418a0c	947a4ea9-128e-41e6-8036-b74653afcb2b	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 09:27:20.168
1a83c310-8f4d-497b-aa3f-b3b643537844	86a51708-5a77-4282-888a-1b70546c80da	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 09:30:19.453
8ad7eb40-e80c-4890-9c5e-16cf8db1d511	78e13b49-1047-42af-8111-aaa120b45959	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	1	0.00	\N	0.00	0.00	2026-05-13 10:46:27.133
d1400980-b4f0-4229-8cb0-ba0e1f27e110	8989c035-203e-4ba4-a9c9-0154098eca4d	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	20	0.00	\N	0.00	0.00	2026-05-13 10:46:52.158
dec7ff89-ee89-430d-80e4-49ac3a951142	f11a8549-b5b2-4b5d-9e87-9fac2ccdde57	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	20	0.00	\N	0.00	0.00	2026-05-13 10:46:52.194
2ce305df-cc30-47c8-8090-8710b12afaef	812b4d2e-1b45-4547-91a2-e2f1c395d29a	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	20	0.00	\N	0.00	0.00	2026-05-13 10:46:52.196
029dd009-aaeb-4e03-9328-49c79e99add6	aae7b539-e4dd-4cb8-ac82-fb4f3a80226c	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	20	0.00	\N	0.00	0.00	2026-05-13 10:46:52.197
9ce14e31-cbb7-4061-931b-71855a536ba2	a8bef298-7274-4f49-8310-fd586018f31f	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	10	0.00	\N	250.00	2500.00	2026-05-14 06:53:47.384
ce246985-a303-4e10-9991-078e605361dd	1f0abc08-57e5-40db-8df8-88044bcf1053	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	5	0.00	\N	250.00	1250.00	2026-05-14 08:11:34.018
7413cacf-d064-4cf7-97b3-d3f63e791d31	7e1c4c4b-20ed-4418-93fd-fa68fedcd8de	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	20	180.00	\N	180.00	3600.00	2026-05-14 09:31:53.525
c475e359-75fb-444c-b393-09950717ee95	38252334-ca61-476f-b2c8-26723651690b	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	5	0.00	\N	250.00	1250.00	2026-05-14 09:38:42.43
82b4ac34-c892-4128-a628-93e46aa6949a	7b273382-65f7-4252-985b-7cf37c70bd1e	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	5	0.00	\N	250.00	1250.00	2026-05-14 09:38:42.439
d53b6800-ca7b-481b-8cd2-4712bb49dea0	ea6e76f8-af8a-4357-bb58-16909ac1f6ed	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	5	0.00	\N	250.00	1250.00	2026-05-14 09:38:42.441
eaee3db2-0662-4925-b210-9e0201071d18	dc23c4fe-c7d1-45a2-83ee-7aae3d117188	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	5	0.00	\N	250.00	1250.00	2026-05-14 09:38:42.491
c4b4720a-9d3f-474a-b301-e6fc60b7aa22	c1afc01d-63ae-435f-867f-8dcc7d01c3cb	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	5	0.00	\N	250.00	1250.00	2026-05-14 09:38:42.498
4f6d67f7-7775-4870-a5ae-b07751be3d46	b4401bd4-0e74-4eb7-8679-7955e77e814a	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	25	0.00	\N	0.00	0.00	2026-05-14 09:38:42.514
f877eb75-30db-45fe-86fa-38f70e6ce3bf	71d19ca5-55f7-458d-b4ee-fcfb17741e54	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	25	0.00	\N	0.00	0.00	2026-05-14 09:38:42.525
6e03e5c7-f692-4668-bda2-4692f3459dad	a3a6cce5-bf47-4034-a36c-8fdce8636da5	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	TN-370	Nike TN 370	25	0.00	\N	0.00	0.00	2026-05-14 09:38:42.526
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.orders (id, "branchId", "employeeId", "orderType", status, subtotal, total, notes, "reservationReference", "createdAt", "updatedAt") FROM stdin;
b95f1657-485c-4633-9c01-d4315c884bec	branch-nairobi-west	9fb19147-df81-495c-88c8-0e9cc5e96269	WHOLESALE	PENDING	5400.00	5400.00	\N	["0e03edf5-74f9-407e-ad97-3e6424c859b4"]	2026-05-12 13:34:12.625	2026-05-12 13:34:12.625
15cea308-3e49-4c42-8fe8-4aa3ccbafc33	branch-nairobi-west	9fb19147-df81-495c-88c8-0e9cc5e96269	WHOLESALE	PENDING	5400.00	5400.00	\N	["32d414e1-1837-4897-a9cb-24a7084ad24a"]	2026-05-12 14:22:21.535	2026-05-12 14:22:21.535
213687de-8153-495a-9cea-6165f2b0de3d	branch-nairobi-west	9fb19147-df81-495c-88c8-0e9cc5e96269	WHOLESALE	PENDING	3600.00	3600.00	Customer anataka delivery mosocho	["4c07258c-f414-4bc5-a618-e52d3f800f89"]	2026-05-12 14:48:00.439	2026-05-12 14:48:00.439
2d35c905-5765-45eb-b949-0d7f8eb755be	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["f3150ba0-55ab-467b-b90b-3be798f1bfae"]	2026-05-13 06:15:07.128	2026-05-13 06:15:46.623
f8aa7c74-0088-4866-82e6-69d59a91048f	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["16291b2e-b53f-4637-8224-4c90fadf9832"]	2026-05-13 06:13:07.881	2026-05-13 06:17:11.562
bb9d102f-bb97-4155-92de-8a5b79d7e8ce	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["01e5633f-f512-4eb4-b180-47d0cbeee307"]	2026-05-13 06:26:31.714	2026-05-13 06:26:39.705
9572e0ae-a818-4548-9225-cdced8580ac3	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["ff9dcd2b-2477-43f4-8cee-dc9ff4eb7b4b"]	2026-05-13 06:45:35.597	2026-05-13 06:46:41.133
1003b50f-1bfa-47f0-9c3e-e869772337d6	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["bf09c70e-12dc-47e3-a86b-a70cd440454e"]	2026-05-13 07:12:39.698	2026-05-13 07:13:04.697
cdc496f9-774c-4ce0-a454-324373237ab6	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["b2e37711-5399-4839-9983-6b5938fad799"]	2026-05-13 07:26:34.063	2026-05-13 07:27:51.516
9a18086e-b28f-4845-a323-7e905d50451f	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["508445ec-565d-4a0d-b8a6-dd6adfe322b5"]	2026-05-13 07:47:30.902	2026-05-13 07:47:50.547
7055d52c-0bc4-47b1-8d1d-86d824527a0e	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["10c6da2b-7401-4afd-ab7f-511087879b1f"]	2026-05-13 09:24:42.974	2026-05-13 09:25:16.893
7fb23e55-565c-4e57-b169-a2785f0719fe	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	REJECTED	0.00	0.00	\N	["31b17e41-6c29-4361-baf4-aa3e7db627f8"]	2026-05-13 09:26:18.259	2026-05-13 09:26:51.429
947a4ea9-128e-41e6-8036-b74653afcb2b	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	ON_HOLD	0.00	0.00	\N	["1f091fda-58ec-4a71-9898-c7f9b87e565f"]	2026-05-13 09:27:20.168	2026-05-13 09:27:28.232
86a51708-5a77-4282-888a-1b70546c80da	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	APPROVED	0.00	0.00	\N	["f19d17b3-8331-4758-b0d1-42c9d98c3de5"]	2026-05-13 09:30:19.453	2026-05-13 09:30:27.07
aae7b539-e4dd-4cb8-ac82-fb4f3a80226c	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	REJECTED	0.00	0.00	\N	["2cf5b379-b74d-4cb3-a2be-5d65d0f21570"]	2026-05-13 10:46:52.197	2026-05-13 14:53:32.556
812b4d2e-1b45-4547-91a2-e2f1c395d29a	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	REJECTED	0.00	0.00	\N	["37c8add9-75a2-40f9-be22-a6c10e67e2c4"]	2026-05-13 10:46:52.196	2026-05-13 14:53:42.686
f11a8549-b5b2-4b5d-9e87-9fac2ccdde57	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	REJECTED	0.00	0.00	\N	["b2a6ef87-cbfc-4cd9-a649-3ec2e660e3a6"]	2026-05-13 10:46:52.194	2026-05-13 14:53:46.837
8989c035-203e-4ba4-a9c9-0154098eca4d	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	REJECTED	0.00	0.00	\N	["06d2f78c-b2ce-4fd2-87c1-f7fca0eb2664"]	2026-05-13 10:46:52.158	2026-05-13 14:53:51.997
78e13b49-1047-42af-8111-aaa120b45959	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	REJECTED	0.00	0.00	\N	["50bb7e95-ece5-48cd-b9fc-09270c5b659d"]	2026-05-13 10:46:27.133	2026-05-13 14:53:58.822
a8bef298-7274-4f49-8310-fd586018f31f	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	RETAIL	APPROVED	2500.00	2500.00	\N	["6bfb4848-719e-4af1-a80b-7d302d12696c"]	2026-05-14 06:53:47.384	2026-05-14 06:54:08.264
1f0abc08-57e5-40db-8df8-88044bcf1053	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	RETAIL	PENDING	1250.00	1250.00	\N	["ef423087-6f03-4171-89f4-6852c87ff486"]	2026-05-14 08:11:34.018	2026-05-14 08:11:34.018
7e1c4c4b-20ed-4418-93fd-fa68fedcd8de	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	PENDING	3600.00	3600.00	\N	["e5613934-8694-418e-81e1-66611af21b12"]	2026-05-14 09:31:53.525	2026-05-14 09:31:53.525
38252334-ca61-476f-b2c8-26723651690b	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	RETAIL	PENDING	1250.00	1250.00	\N	["826699f9-3eb1-45d6-b680-b671350e9b6a"]	2026-05-14 09:38:42.43	2026-05-14 09:38:42.43
7b273382-65f7-4252-985b-7cf37c70bd1e	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	RETAIL	PENDING	1250.00	1250.00	\N	["cfb0b552-b72b-4c63-95cd-acc62df5e5ef"]	2026-05-14 09:38:42.439	2026-05-14 09:38:42.439
ea6e76f8-af8a-4357-bb58-16909ac1f6ed	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	RETAIL	PENDING	1250.00	1250.00	\N	["0732e76d-769c-4931-8264-376b6711f0e4"]	2026-05-14 09:38:42.441	2026-05-14 09:38:42.441
dc23c4fe-c7d1-45a2-83ee-7aae3d117188	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	RETAIL	PENDING	1250.00	1250.00	\N	["fa7afc58-379b-4553-8111-fb0defa46177"]	2026-05-14 09:38:42.491	2026-05-14 09:38:42.491
c1afc01d-63ae-435f-867f-8dcc7d01c3cb	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	RETAIL	PENDING	1250.00	1250.00	\N	["9334c76e-0a7d-4d20-82d1-35c2775ba3b7"]	2026-05-14 09:38:42.498	2026-05-14 09:38:42.498
b4401bd4-0e74-4eb7-8679-7955e77e814a	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	PENDING	0.00	0.00	\N	["7071797c-95b2-420b-be95-7031a61ac891"]	2026-05-14 09:38:42.514	2026-05-14 09:38:42.514
71d19ca5-55f7-458d-b4ee-fcfb17741e54	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	PENDING	0.00	0.00	\N	["1dd96121-872b-41ae-89d8-fbbe24b0c94e"]	2026-05-14 09:38:42.525	2026-05-14 09:38:42.525
a3a6cce5-bf47-4034-a36c-8fdce8636da5	kisii	5cfce901-dd37-466f-bba6-fc9bd9804744	WHOLESALE	PENDING	0.00	0.00	\N	["e341e837-d38b-45c8-ae08-a94de5d69a20"]	2026-05-14 09:38:42.526	2026-05-14 09:38:42.526
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: order_approvals order_approvals_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.order_approvals
    ADD CONSTRAINT order_approvals_pkey PRIMARY KEY (id);


--
-- Name: order_items order_items_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_pkey PRIMARY KEY (id);


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- Name: order_approvals_orderId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "order_approvals_orderId_idx" ON public.order_approvals USING btree ("orderId");


--
-- Name: order_items_orderId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "order_items_orderId_idx" ON public.order_items USING btree ("orderId");


--
-- Name: order_items_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "order_items_productId_idx" ON public.order_items USING btree ("productId");


--
-- Name: orders_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "orders_branchId_idx" ON public.orders USING btree ("branchId");


--
-- Name: orders_employeeId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "orders_employeeId_idx" ON public.orders USING btree ("employeeId");


--
-- Name: orders_status_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX orders_status_idx ON public.orders USING btree (status);


--
-- Name: order_approvals order_approvals_orderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.order_approvals
    ADD CONSTRAINT "order_approvals_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES public.orders(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: order_items order_items_orderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT "order_items_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES public.orders(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict jxeYmbohbr8UAKB5mIXEwQFGbhYixl5yqyuglQpyFAEoWtMRwbKUHSSzl9Wfshu

--
-- Database "oasis_order_shadow" dump
--

WARNING:  database "oasis_order_shadow" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict tR83Ng0iZKNHZyxQStRhxLu7v47y4WknL2ItG62f8iydSLwy8HkXHnrdxFyIpbH

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_order_shadow; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_order_shadow WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_order_shadow OWNER TO oasis_admin;

\unrestrict tR83Ng0iZKNHZyxQStRhxLu7v47y4WknL2ItG62f8iydSLwy8HkXHnrdxFyIpbH
\connect oasis_order_shadow
\restrict tR83Ng0iZKNHZyxQStRhxLu7v47y4WknL2ItG62f8iydSLwy8HkXHnrdxFyIpbH

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- PostgreSQL database dump complete
--

\unrestrict tR83Ng0iZKNHZyxQStRhxLu7v47y4WknL2ItG62f8iydSLwy8HkXHnrdxFyIpbH

--
-- Database "oasis_pricing" dump
--

WARNING:  database "oasis_pricing" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict UVCN88ERPcV2xRL1ftpE8MFHYLGqqqHCcbalX3lhvnbXCBrhD8a39pUwxzFZZdS

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_pricing; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_pricing WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_pricing OWNER TO oasis_admin;

\unrestrict UVCN88ERPcV2xRL1ftpE8MFHYLGqqqHCcbalX3lhvnbXCBrhD8a39pUwxzFZZdS
\connect oasis_pricing
\restrict UVCN88ERPcV2xRL1ftpE8MFHYLGqqqHCcbalX3lhvnbXCBrhD8a39pUwxzFZZdS

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: PricingType; Type: TYPE; Schema: public; Owner: oasis_admin
--

CREATE TYPE public."PricingType" AS ENUM (
    'WHOLESALE',
    'RETAIL',
    'RECOMMENDED'
);


ALTER TYPE public."PricingType" OWNER TO oasis_admin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO oasis_admin;

--
-- Name: price_history; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.price_history (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "productPriceId" uuid NOT NULL,
    "branchId" text NOT NULL,
    "productId" text NOT NULL,
    "pricingType" public."PricingType" NOT NULL,
    "previousAmount" numeric(12,2),
    "newAmount" numeric(12,2) NOT NULL,
    "changedBy" text NOT NULL,
    reason text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.price_history OWNER TO oasis_admin;

--
-- Name: product_prices; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.product_prices (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" text NOT NULL,
    "pricingType" public."PricingType" NOT NULL,
    amount numeric(12,2) NOT NULL,
    currency text DEFAULT 'KES'::text NOT NULL,
    active boolean DEFAULT true NOT NULL,
    "createdBy" text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.product_prices OWNER TO oasis_admin;

--
-- Name: recommended_prices; Type: TABLE; Schema: public; Owner: oasis_admin
--

CREATE TABLE public.recommended_prices (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "branchId" text NOT NULL,
    "productId" text NOT NULL,
    "recommendedAmount" numeric(12,2) NOT NULL,
    "confidenceScore" double precision NOT NULL,
    "generatedBy" text NOT NULL,
    reason text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "expiresAt" timestamp(3) without time zone
);


ALTER TABLE public.recommended_prices OWNER TO oasis_admin;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
a07de034-e719-44d8-8cb4-c6bd6d2855ca	1643741eb8df751af35e53cfeb363bd2a851c3b3ddff350b504bea25e8617001	2026-05-10 05:39:37.974405+00	20260510053937_init_pricing_schema	\N	\N	2026-05-10 05:39:37.950737+00	1
\.


--
-- Data for Name: price_history; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.price_history (id, "productPriceId", "branchId", "productId", "pricingType", "previousAmount", "newAmount", "changedBy", reason, "createdAt") FROM stdin;
0add54e3-4be0-4309-81b6-32b1f0582b13	c409a3a8-f469-44d5-a064-3993fb535f24	branch-nairobi-west	9bfe43f2-d27a-444d-a69f-0538e5fe354f	RETAIL	\N	160.00	Joseph Ngige	\N	2026-05-11 15:27:46.904
d1b29919-a726-48ed-bb0f-ae02aad3772c	c047f8d8-d4f8-4a60-86b1-d12fc17512d4	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	RETAIL	\N	180.00	Joseph Ngige	\N	2026-05-11 15:29:27.382
01e9a223-07a8-4bb9-ac9c-25b66c91640b	2948ee2a-f4ac-4932-97bd-64d11131ae1e	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	WHOLESALE	\N	180.00	Joseph Ngige	\N	2026-05-11 15:35:30.992
a1805bff-11aa-4387-96d1-a8b87175bd9e	13253052-4417-43e7-92df-154d484a2021	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	WHOLESALE	\N	180.00	732914ac-0673-45c2-9c47-81efad698ec3	\N	2026-05-14 09:30:26.165
\.


--
-- Data for Name: product_prices; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.product_prices (id, "branchId", "productId", "pricingType", amount, currency, active, "createdBy", "createdAt", "updatedAt") FROM stdin;
c409a3a8-f469-44d5-a064-3993fb535f24	branch-nairobi-west	9bfe43f2-d27a-444d-a69f-0538e5fe354f	RETAIL	160.00	KES	t	Joseph Ngige	2026-05-11 15:27:46.897	2026-05-11 15:27:46.897
c047f8d8-d4f8-4a60-86b1-d12fc17512d4	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	RETAIL	180.00	KES	t	Joseph Ngige	2026-05-11 15:29:27.379	2026-05-11 15:29:27.379
2948ee2a-f4ac-4932-97bd-64d11131ae1e	branch-nairobi-west	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	WHOLESALE	180.00	KES	t	Joseph Ngige	2026-05-11 15:35:30.986	2026-05-11 15:35:30.986
13253052-4417-43e7-92df-154d484a2021	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	WHOLESALE	180.00	KES	t	732914ac-0673-45c2-9c47-81efad698ec3	2026-05-14 09:30:26.121	2026-05-14 09:30:26.121
\.


--
-- Data for Name: recommended_prices; Type: TABLE DATA; Schema: public; Owner: oasis_admin
--

COPY public.recommended_prices (id, "branchId", "productId", "recommendedAmount", "confidenceScore", "generatedBy", reason, "createdAt", "expiresAt") FROM stdin;
dafff80d-571e-4aa1-b11e-3816423734fb	kisii	3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0	250.00	0.85	claude-haiku	Applying a 39% markup to the wholesale price of KES 180 yields KES 250, which aligns with typical Kenyan retail margins and provides a round number with strong market positioning.	2026-05-14 09:46:56.143	\N
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: price_history price_history_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.price_history
    ADD CONSTRAINT price_history_pkey PRIMARY KEY (id);


--
-- Name: product_prices product_prices_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.product_prices
    ADD CONSTRAINT product_prices_pkey PRIMARY KEY (id);


--
-- Name: recommended_prices recommended_prices_pkey; Type: CONSTRAINT; Schema: public; Owner: oasis_admin
--

ALTER TABLE ONLY public.recommended_prices
    ADD CONSTRAINT recommended_prices_pkey PRIMARY KEY (id);


--
-- Name: price_history_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "price_history_branchId_idx" ON public.price_history USING btree ("branchId");


--
-- Name: price_history_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "price_history_productId_idx" ON public.price_history USING btree ("productId");


--
-- Name: product_prices_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "product_prices_branchId_idx" ON public.product_prices USING btree ("branchId");


--
-- Name: product_prices_pricingType_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "product_prices_pricingType_idx" ON public.product_prices USING btree ("pricingType");


--
-- Name: product_prices_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "product_prices_productId_idx" ON public.product_prices USING btree ("productId");


--
-- Name: recommended_prices_branchId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "recommended_prices_branchId_idx" ON public.recommended_prices USING btree ("branchId");


--
-- Name: recommended_prices_productId_idx; Type: INDEX; Schema: public; Owner: oasis_admin
--

CREATE INDEX "recommended_prices_productId_idx" ON public.recommended_prices USING btree ("productId");


--
-- PostgreSQL database dump complete
--

\unrestrict UVCN88ERPcV2xRL1ftpE8MFHYLGqqqHCcbalX3lhvnbXCBrhD8a39pUwxzFZZdS

--
-- Database "oasis_pricing_shadow" dump
--

WARNING:  database "oasis_pricing_shadow" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict MzXrzaSl0JZocyTATgRu6YRMo670PHyjhgc71q5q4v0yqMXKQL2PBK5YjbixwLF

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: oasis_pricing_shadow; Type: DATABASE; Schema: -; Owner: oasis_admin
--

CREATE DATABASE oasis_pricing_shadow WITH TEMPLATE = template0 ENCODING = 'UTF8' LOCALE_PROVIDER = libc LOCALE = 'en_US.utf8';


ALTER DATABASE oasis_pricing_shadow OWNER TO oasis_admin;

\unrestrict MzXrzaSl0JZocyTATgRu6YRMo670PHyjhgc71q5q4v0yqMXKQL2PBK5YjbixwLF
\connect oasis_pricing_shadow
\restrict MzXrzaSl0JZocyTATgRu6YRMo670PHyjhgc71q5q4v0yqMXKQL2PBK5YjbixwLF

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: oasis_admin
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO oasis_admin;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: oasis_admin
--

COMMENT ON SCHEMA public IS '';


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: oasis_admin
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;


--
-- PostgreSQL database dump complete
--

\unrestrict MzXrzaSl0JZocyTATgRu6YRMo670PHyjhgc71q5q4v0yqMXKQL2PBK5YjbixwLF

--
-- Database "postgres" dump
--

\connect postgres

WARNING:  database "postgres" has no actual collation version, but a version was recorded
--
-- PostgreSQL database dump
--

\restrict zztNwDZQiJ0bVmB0OsI3G1cklHqp24IyNBbPix0WcPBWGQSKu8x86vRywGZcdOc

-- Dumped from database version 16.14
-- Dumped by pg_dump version 16.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- PostgreSQL database dump complete
--

\unrestrict zztNwDZQiJ0bVmB0OsI3G1cklHqp24IyNBbPix0WcPBWGQSKu8x86vRywGZcdOc

--
-- PostgreSQL database cluster dump complete
--

