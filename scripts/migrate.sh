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

# Postgres container, used only for the _prisma_migrations bookkeeping table.
# Prisma's CLI can write that table but cannot list or delete rows in it.
PG_CONTAINER="${PG_CONTAINER:-oasis-postgres}"

echo "🗄️  Running Prisma migrations for all services..."
echo ""

# ─────────────────────────────────────────────────────────────────────────────
# Baselining a replaced migration chain
#
# Prisma refuses to deploy a database whose _prisma_migrations history names
# migrations that no longer exist in the migrations directory:
#
#   The following migration(s) are applied to the database but missing from
#   the local migrations directory: 20260526...
#
# That is the normal state of a production database after a chain is squashed
# into a single baseline (as the inventory chain was), and it cannot be cleared
# with `migrate deploy` alone. The documented fix is to baseline: drop the stale
# bookkeeping rows and mark the baseline migration as already applied.
#
# A baseline is only honest if the database really matches schema.prisma, so the
# live schema is diffed against the schema first. Additive differences are
# applied; anything that would drop data aborts the deploy for a human.
# ─────────────────────────────────────────────────────────────────────────────
reconcile_replaced_chain() {
  local SERVICE=$1
  local DB=$2
  local BASELINE=$3
  local PKG_DIR="packages/$SERVICE"

  # Only meaningful where the postgres container is reachable (the VPS).
  command -v docker >/dev/null 2>&1 || return 0
  docker inspect "$PG_CONTAINER" >/dev/null 2>&1 || return 0

  # A database with no migration history yet is created from scratch by
  # `migrate deploy`; nothing to reconcile.
  local applied
  applied=$(docker exec "$PG_CONTAINER" \
    psql -U "$POSTGRES_USER" -d "$DB" -tAc \
    "select migration_name from _prisma_migrations" 2>/dev/null) || return 0

  local stale=()
  while IFS= read -r name; do
    [ -z "$name" ] && continue
    [ -d "$PKG_DIR/migrations/$name" ] || stale+=("$name")
  done <<<"$applied"

  [ ${#stale[@]} -eq 0 ] && return 0

  echo "⚠  ️$DB carries history from a replaced migration chain:"
  for name in "${stale[@]}"; do echo "     - $name"; done
  echo "   Reconciling onto baseline $BASELINE."

  # 1. Bring the live schema in line with schema.prisma.
  local diff_sql
  diff_sql=$(mktemp)
  local diff_err
  diff_err=$(mktemp)

  if ! DATABASE_URL="${BASE_URL}/${DB}" \
    pnpm --filter "@oasis/${SERVICE}" exec prisma migrate diff \
      --config prisma.config.ts \
      --from-config-datasource --to-schema ./schema.prisma \
      --script >"$diff_sql" 2>"$diff_err"; then
    echo "❌ Could not compare $DB with schema.prisma:"
    cat "$diff_err"
    rm -f "$diff_sql" "$diff_err"
    exit 1
  fi

  # A comment-only script means the schemas already match.
  if grep -qE '^[A-Za-z]' "$diff_sql"; then
    if grep -qiE '(^|[[:space:]])DROP[[:space:]]' "$diff_sql"; then
      echo "❌ Reconciling $DB would drop existing objects. Refusing to continue:"
      sed 's/^/     /' "$diff_sql"
      rm -f "$diff_sql" "$diff_err"
      exit 1
    fi
    echo "   Applying additive schema changes:"
    sed 's/^/     /' "$diff_sql"
    DATABASE_URL="${BASE_URL}/${DB}" \
      pnpm --filter "@oasis/${SERVICE}" exec prisma db execute \
        --config prisma.config.ts --file "$diff_sql"
  else
    echo "   Schema already matches schema.prisma."
  fi
  rm -f "$diff_sql" "$diff_err"

  # 2. Replace the stale bookkeeping rows with the baseline.
  local quoted
  quoted=$(printf "'%s'," "${stale[@]}")
  quoted=${quoted%,}
  docker exec "$PG_CONTAINER" \
    psql -U "$POSTGRES_USER" -d "$DB" -c \
    "delete from _prisma_migrations where migration_name in (${quoted})" >/dev/null

  DATABASE_URL="${BASE_URL}/${DB}" \
    pnpm --filter "@oasis/${SERVICE}" exec prisma migrate resolve \
      --config prisma.config.ts --applied "$BASELINE"

  echo "   ✅ $DB baselined on $BASELINE"
  echo ""
}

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

# The inventory chain was squashed into a single baseline, so a database
# migrated from the old 14-migration chain has to be reconciled first.
reconcile_replaced_chain "prisma-inventory" "oasis_inventory" \
  "20261118000000_inventory_baseline"
run_migration "prisma-inventory"    "oasis_inventory"

run_migration "prisma-order"        "oasis_order"
run_migration "prisma-pricing"      "oasis_pricing"
run_migration "prisma-notification" "oasis_notification"

echo "🎉 All migrations complete"
