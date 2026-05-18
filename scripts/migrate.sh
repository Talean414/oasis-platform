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

# Load the docker .env so we have POSTGRES_USER/PASSWORD
ENV_FILE="infrastructure/docker/.env"
if [ -f "$ENV_FILE" ]; then
  export $(grep -v '^#' "$ENV_FILE" | xargs)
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
  local SCHEMA=$3

  echo "▶ Migrating $SERVICE → $DB"
  DATABASE_URL="${BASE_URL}/${DB}" \
    pnpm --filter "@oasis/${SERVICE}" prisma migrate deploy \
    --schema "$SCHEMA"
  echo "  ✅ $SERVICE done"
  echo ""
}

run_migration "prisma-auth"         "oasis_auth"         "packages/prisma-auth/schema.prisma"
run_migration "prisma-employee"     "oasis_employee"     "packages/prisma-employee/schema.prisma"
run_migration "prisma-inventory"    "oasis_inventory"    "packages/prisma-inventory/schema.prisma"
run_migration "prisma-order"        "oasis_order"        "packages/prisma-order/schema.prisma"
run_migration "prisma-pricing"      "oasis_pricing"      "packages/prisma-pricing/schema.prisma"
run_migration "prisma-notification" "oasis_notification" "packages/prisma-notification/schema.prisma"

echo "🎉 All migrations complete"
