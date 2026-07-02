#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# migrate.sh — Run Prisma migrations for all services
# Run this BEFORE starting services for the first time, or after schema changes.
#
# Usage (from monorepo root):
#   ./scripts/migrate.sh
#
# Requires: .env loaded or DATABASE_URL set per service
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

# Load the docker .env so we have POSTGRES_USER/PASSWORD.
# `source` (not `export $(... | xargs)`) — xargs re-parses the file as
# whitespace/quote-delimited tokens, which shatters multi-line quoted
# values (the JWT keys) into garbage. Sourcing lets bash's own parser,
# which already understands KEY="value" syntax, do the job correctly.
ENV_FILE="infrastructure/docker/.env"
if [ -f "$ENV_FILE" ]; then
  set -a
  source "$ENV_FILE"
  set +a
else
  echo "❌ Missing $ENV_FILE — copy from .env.example and fill values"
  exit 1
fi

BASE_URL="postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:5433"

echo "🗄️  Running Prisma migrations for all services..."
echo ""

run_migration() {
  local SERVICE=$1
  local DB=$2

  echo "▶ Migrating $SERVICE → $DB"
  # `pnpm --filter X prisma ...` (no `exec`) tries to run a package.json
  # script literally named "prisma" — there isn't one, so pnpm just warns
  # "None of the selected packages has a "prisma" script" and exits 0,
  # silently skipping the migration entirely. `exec` is required to
  # actually invoke the prisma binary. `--filter X exec` also runs from
  # that package's own directory, so the schema path is relative to it,
  # not the repo root.
  DATABASE_URL="${BASE_URL}/${DB}" \
    pnpm --filter "@oasis/${SERVICE}" exec prisma migrate deploy \
    --schema=./schema.prisma
  echo "  ✅ $SERVICE done"
  echo ""
}

run_migration "prisma-auth"         "oasis_auth"
run_migration "prisma-employee"     "oasis_employee"
run_migration "prisma-inventory"    "oasis_inventory"
run_migration "prisma-order"        "oasis_order"
run_migration "prisma-pricing"      "oasis_pricing"
run_migration "prisma-notification" "oasis_notification"

echo "🎉 All migrations complete"
