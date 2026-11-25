#!/usr/bin/env python3
"""Local disposable Postgres for e2e tests (pgserver, unix socket).

Creates oasis_inventory_test and oasis_order_test, applies the committed
migration SQL in order, then stays alive so the socket remains available.
Requires: pip install pgserver (not part of the app runtime).
"""
import glob
import sys
import time

import pgserver

PG_DATA = sys.argv[1] if len(sys.argv) > 1 else "/tmp/oasis_pgdata"
import os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

srv = pgserver.get_server(PG_DATA)
print("listening:", srv.get_uri(), flush=True)

srv.psql("DROP DATABASE IF EXISTS oasis_inventory_test;")
srv.psql("DROP DATABASE IF EXISTS oasis_order_test;")
srv.psql("CREATE DATABASE oasis_inventory_test;")
srv.psql("CREATE DATABASE oasis_order_test;")

# pgserver ships no contrib modules (uuid-ossp is missing). Provide a shim so
# the committed migration SQL (uuid_generate_v4()) runs unchanged. pg_catalog
# placement makes the function resolve even under a dumped empty search_path.
for db in ("oasis_inventory_test", "oasis_order_test"):
    srv.psql(f"""
\\c {db}
CREATE OR REPLACE FUNCTION pg_catalog.uuid_generate_v4() RETURNS uuid
AS $$ SELECT gen_random_uuid() $$ LANGUAGE sql VOLATILE;
CREATE OR REPLACE FUNCTION public.uuid_generate_v4() RETURNS uuid
AS $$ SELECT gen_random_uuid() $$ LANGUAGE sql VOLATILE;
""")


def apply_migrations(db: str, package: str) -> None:
    files = sorted(glob.glob(f"{ROOT}/packages/{package}/migrations/*/migration.sql"))
    for f in files:
        sql = open(f).read()
        srv.psql(f"\\c {db}\n" + sql)
        print(f"applied {f} -> {db}", flush=True)


apply_migrations("oasis_inventory_test", "prisma-inventory")
apply_migrations("oasis_order_test", "prisma-order")
print("MIGRATIONS_DONE", flush=True)

while True:
    time.sleep(3600)
