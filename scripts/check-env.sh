#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# check-env.sh — Verify infrastructure/docker/.env has every var that
# infrastructure/docker/.env.example declares, before a deploy touches
# anything. A missing var here means a service will crash-loop in
# production after containers restart — better to fail loudly now.
#
# Usage (from monorepo root):
#   bash scripts/check-env.sh
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

ENV_DIR="infrastructure/docker"
ENV_FILE="$ENV_DIR/.env"
EXAMPLE_FILE="$ENV_DIR/.env.example"

if [ ! -f "$EXAMPLE_FILE" ]; then
  echo "❌ Missing $EXAMPLE_FILE — can't determine required variables"
  exit 1
fi

if [ ! -f "$ENV_FILE" ]; then
  echo "❌ Missing $ENV_FILE — copy $EXAMPLE_FILE and fill in real values"
  exit 1
fi

# Required variable names — only lines in .env.example with NO default value
# (e.g. "POSTGRES_PASSWORD=") count as required. Lines with a default already
# filled in (e.g. "LOG_LEVEL=info", "GRAFANA_USER=admin") are optional —
# docker-compose.yml falls back to that same default when unset.
#
# RECEIPT_* are deliberately optional: the receipt simply says which business
# details are missing until the owner supplies the KRA PIN/VAT number, and a
# blank receipt header must never block a deploy.
REQUIRED_VARS=$(grep -oE '^[A-Z_]+=$' "$EXAMPLE_FILE" | sed 's/=$//' | grep -v '^RECEIPT_' || true)

# ── Does the file actually parse? ────────────────────────────────────────────
# .env is read by two different parsers. docker compose takes everything after
# "=" as the value, spaces included. bash — which migrate.sh uses to `source`
# the file — reads an unquoted value with a space as "KEY=value" followed by a
# command to run, so a receipt business name like
#
#     RECEIPT_BUSINESS_NAME=Oasis Boutique
#
# kills the deploy minutes later with "Boutique: command not found", from a
# line that looks perfectly fine to grep. Compose accepts the same line
# silently, which is why every check above passes and only the deploy fails.
#
# Run bash's own parser over a copy in a subshell: same rules, same line
# numbers, and nothing leaks into this script.
PARSE_ERROR=$(bash -c 'set -euo pipefail; set -a; source "$0"; set +a' "$ENV_FILE" 2>&1) || {
  echo "❌ $ENV_FILE is not valid — bash cannot read it, so migrate.sh will fail:"
  echo ""
  echo "$PARSE_ERROR" | sed 's/^/   /'
  echo ""
  echo "Most likely an unquoted value containing a space. Quote it:"
  echo '   RECEIPT_BUSINESS_NAME="Oasis Boutique"'
  echo ""
  echo "Use double quotes; escape any \" inside the value as \\\"."
  exit 1
}

MISSING=()
for VAR in $REQUIRED_VARS; do
  # Grep the actual .env for KEY=<something-non-empty>, ignoring comments.
  VALUE=$(grep -E "^${VAR}=" "$ENV_FILE" | grep -v '^#' | head -n1 | cut -d'=' -f2- || true)
  if [ -z "$VALUE" ]; then
    MISSING+=("$VAR")
  fi
done

if [ ${#MISSING[@]} -gt 0 ]; then
  echo "❌ $ENV_FILE is missing (or has empty) required variables:"
  for VAR in "${MISSING[@]}"; do
    echo "   - $VAR"
  done
  echo ""
  echo "Add these to $ENV_FILE before deploying — see $EXAMPLE_FILE for context."
  exit 1
fi

echo "✅ $ENV_FILE has all required variables"
