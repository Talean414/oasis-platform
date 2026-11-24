#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# bootstrap-admin.sh — create the first SUPER_ADMIN on a fresh database
#
# Registration is admin-only (@Roles on the gateway) and a brand new database
# has no users, so there is no way to create the first account through the
# API. This writes the minimum the platform needs to be usable at all:
#
#   1. an auth user (status ACTIVE) with an argon2 password hash
#   2. an employee row linked to that user
#   3. an active SUPER_ADMIN branch assignment
#   4. SHELF and BACK_STORE stock locations for the branch
#
# Run AFTER scripts/migrate.sh has created the tables.
#
# Usage (from monorepo root, with the stack running):
#   BOOTSTRAP_EMAIL=you@example.com \
#   BOOTSTRAP_PASSWORD='choose-a-real-password' \
#   bash scripts/bootstrap-admin.sh
#
# Optional: BOOTSTRAP_FIRST_NAME, BOOTSTRAP_LAST_NAME, BOOTSTRAP_PHONE,
#           BOOTSTRAP_BRANCH (default: boutique)
#
# Refuses to run if a SUPER_ADMIN already exists, so it cannot be used to
# quietly add a second one to a live system.
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

ENV_FILE="infrastructure/docker/.env"
[ -f "$ENV_FILE" ] || { echo "❌ Missing $ENV_FILE"; exit 1; }
set -a; source "$ENV_FILE"; set +a

: "${BOOTSTRAP_EMAIL:?set BOOTSTRAP_EMAIL}"
: "${BOOTSTRAP_PASSWORD:?set BOOTSTRAP_PASSWORD (8+ characters)}"
[ ${#BOOTSTRAP_PASSWORD} -ge 8 ] || { echo "❌ BOOTSTRAP_PASSWORD must be 8+ characters"; exit 1; }

EMAIL="$BOOTSTRAP_EMAIL"
BRANCH="${BOOTSTRAP_BRANCH:-boutique}"
FIRST="${BOOTSTRAP_FIRST_NAME:-Shop}"
LAST="${BOOTSTRAP_LAST_NAME:-Owner}"
PHONE="${BOOTSTRAP_PHONE:-}"

PG_CONTAINER="${PG_CONTAINER:-oasis-postgres}"
psql_db() { docker exec -i "$PG_CONTAINER" psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$1" -tA "${@:2}"; }

docker inspect "$PG_CONTAINER" >/dev/null 2>&1 || {
  echo "❌ Container $PG_CONTAINER is not running — start the stack first"
  exit 1
}

# ── Guard: never a second super admin ────────────────────────────────────────
EXISTING=$(psql_db oasis_employee -c \
  "select count(*) from branch_assignments where role = 'SUPER_ADMIN' and active")
[ "$EXISTING" = "0" ] || {
  echo "❌ $EXISTING active SUPER_ADMIN assignment(s) already exist."
  echo "   This script only bootstraps a fresh database. Manage staff from the"
  echo "   admin panel (Employees tab) instead."
  exit 1
}

# ── Password hash ────────────────────────────────────────────────────────────
# Generated with the auth service's own argon2 build, so the hash is exactly
# what the login path will verify against.
echo "🔐 Hashing password..."
HASH_JS="require('argon2').hash(process.env.BOOTSTRAP_PASSWORD).then(h => process.stdout.write(h))"
if [ -d services/auth-service/node_modules/argon2 ]; then
  HASH=$(cd services/auth-service && BOOTSTRAP_PASSWORD="$BOOTSTRAP_PASSWORD" node -e "$HASH_JS")
else
  # A deploy box builds Docker images and never installs node_modules on the
  # host, so argon2 (a native module) is not available there. The running
  # auth container has it compiled for this exact architecture.
  echo "   no local node_modules — hashing inside oasis-auth"
  HASH=$(docker exec -e BOOTSTRAP_PASSWORD="$BOOTSTRAP_PASSWORD" \
    "${AUTH_CONTAINER:-oasis-auth}" node -e "$HASH_JS" 2>&1) || HASH=""
fi
[ -n "$HASH" ] || { echo "❌ Could not hash the password"; echo "   Output: ${HASH:-<empty>}"; exit 1; }

# ── 1. Auth user ─────────────────────────────────────────────────────────────
# "updatedAt" is written explicitly: Prisma's @updatedAt is applied by the
# client, not by the database, so the column has no default and a raw INSERT
# that omits it fails the NOT NULL constraint. Same for employees below.
echo "👤 Creating auth user $EMAIL..."
USER_ID=$(psql_db oasis_auth \
  -v email="$EMAIL" -v phone="$PHONE" -v hash="$HASH" <<'SQL'
INSERT INTO users (email, "phoneNumber", "passwordHash", status, "updatedAt")
VALUES (:'email', NULLIF(:'phone', ''), :'hash', 'ACTIVE', now())
RETURNING id;
SQL
)
[ -n "$USER_ID" ] || { echo "❌ User insert returned no id"; exit 1; }
echo "   user id: $USER_ID"

# ── 2 + 3. Employee and branch assignment ────────────────────────────────────
echo "🧑‍💼 Creating employee and SUPER_ADMIN assignment for branch '$BRANCH'..."
psql_db oasis_employee \
  -v uid="$USER_ID" -v first="$FIRST" -v last="$LAST" -v phone="$PHONE" \
  -v branch="$BRANCH" <<'SQL'
WITH new_employee AS (
  INSERT INTO employees
    ("authUserId", "firstName", "lastName", "phoneNumber", status, "updatedAt")
  VALUES (:'uid', :'first', :'last', NULLIF(:'phone', ''), 'ACTIVE', now())
  RETURNING id
)
INSERT INTO branch_assignments
  ("employeeId", "branchId", role, "assignedBy", "isPrimary", "startsAt", active)
SELECT id, :'branch', 'SUPER_ADMIN', :'uid', true, now(), true FROM new_employee;
SQL

# ── 4. Stock locations ───────────────────────────────────────────────────────
# Without a SHELF location nothing can be sold; without BACK_STORE nothing can
# be received. One of each per branch, hence the unique constraint.
echo "📦 Ensuring $BRANCH has SHELF and BACK_STORE locations..."
psql_db oasis_inventory -v branch="$BRANCH" <<'SQL'
INSERT INTO stock_locations ("branchId", type, "isBoutique")
VALUES (:'branch', 'SHELF', true), (:'branch', 'BACK_STORE', true)
ON CONFLICT ON CONSTRAINT stock_locations_branch_type_key DO NOTHING;
SQL

echo ""
echo "✅ Bootstrap complete"
echo "   Login at https://admin.shopoasis.ke as $EMAIL"
echo "   Branch '$BRANCH' is ready for products and stock (Inventory tab)."
echo ""
echo "Next: load products + size groups + prices, then receive stock — see"
echo "docs/DEPLOY-runbook.md §7."
