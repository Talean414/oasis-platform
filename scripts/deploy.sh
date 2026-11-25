#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy.sh — Full production deploy
# Usage:
#   ./scripts/deploy.sh              # deploy all services
#   ./scripts/deploy.sh auth-service # deploy one service only
#
# Safe to run on a fresh box (no containers, no volume, no database) and on an
# existing one: it brings up just postgres first so migrations have something
# to talk to, then migrates, then builds and starts everything.
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

COMPOSE_DIR="infrastructure/docker"
ENV_FILE="$COMPOSE_DIR/.env"
# Both compose files — services + observability stack
COMPOSE_FILES="-f $COMPOSE_DIR/docker-compose.yml -f $COMPOSE_DIR/docker-compose.observability.yml"

if [ ! -f "$ENV_FILE" ]; then
  echo "❌ Missing $ENV_FILE"
  echo "   First deploy: bash scripts/generate-env.sh, then fill in the TODO values."
  exit 1
fi

SERVICE=${1:-""}

compose() { docker compose $COMPOSE_FILES --env-file "$ENV_FILE" "$@"; }

# Health of a service's first container: healthy | starting | unhealthy |
# missing | none (no healthcheck defined) | unknown.
service_health() {
  local cid
  cid=$(compose ps -q "$1" 2>/dev/null | head -n1)
  if [ -z "$cid" ]; then echo "missing"; return; fi
  docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}' "$cid" 2>/dev/null || echo unknown
}

wait_for_service() {
  local svc=$1 attempts=${2:-40}
  local i state
  for i in $(seq 1 "$attempts"); do
    state=$(service_health "$svc")
    case "$state" in
      healthy|none) return 0 ;;
    esac
    echo "   waiting for $svc ($i/$attempts, $state)..."
    sleep 3
  done
  return 1
}

echo "🚀 Oasis Platform Deploy"
echo "━━━━━━━━━━━━━━━━━━━━━━━━"

echo "📥 Pulling latest code..."
# Pull whatever this checkout is actually on. Hardcoding `main` silently did
# nothing when the box was on a feature branch, so a deploy could run the
# previous commit while reporting success. --ff-only keeps a diverged branch
# from being merged behind the operator's back.
BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$BRANCH" = "HEAD" ]; then
  echo "   detached HEAD — skipping pull (deploying the commit already checked out)"
else
  git pull --ff-only origin "$BRANCH"
fi

# Check env AFTER pulling — a new required var shows up in .env.example only
# once the pull brings it in, and we need to catch it before touching containers.
echo "🔍 Checking required environment variables..."
bash scripts/check-env.sh

# Postgres has to be running before migrate.sh: it connects over
# localhost:5433. On a fresh box nothing is up yet, so this is the difference
# between a working first deploy and "connection refused".
echo ""
echo "🗄️  Starting postgres..."
compose up -d postgres
if ! wait_for_service postgres 30; then
  echo "❌ postgres never became healthy"
  docker logs --tail 30 oasis-postgres 2>&1 || true
  exit 1
fi

echo ""
echo "🗄️  Running database migrations..."
bash scripts/migrate.sh

if [ -n "$SERVICE" ]; then
  echo "🔨 Building $SERVICE..."
  compose build "$SERVICE"
  echo "♻️  Restarting $SERVICE..."
  compose up -d --no-deps "$SERVICE"
else
  echo "🔨 Building all services..."
  compose build
  echo "♻️  Starting everything..."
  # --remove-orphans clears out containers for services that have left the
  # compose file (pricing-service was decommissioned). Without it they keep
  # running on the old image, holding ports and confusing `compose ps`.
  compose up -d --remove-orphans
fi

echo ""
echo "📊 Service status:"
compose ps

# `up -d` returns as soon as containers are created, long before the app
# inside them has booted. The gateway health poll in deploy.yml only proves
# the gateway answers — a service crash-looping on a missing env var or a
# bad migration would still leave the deploy looking green. Ask Docker for
# each container's own healthcheck result and fail loudly if one never
# comes up, so a broken release is a red workflow instead of a silent one.
echo ""
echo "⏳ Waiting for every service to become healthy..."
SERVICES=$(compose config --services)
UNHEALTHY=""
for attempt in $(seq 1 40); do
  UNHEALTHY=""
  for svc in $SERVICES; do
    state=$(service_health "$svc")
    case "$state" in
      healthy|none) ;;
      *) UNHEALTHY="$UNHEALTHY $svc($state)" ;;
    esac
  done
  [ -z "$UNHEALTHY" ] && break
  echo "   attempt $attempt/40 — still starting:$UNHEALTHY"
  sleep 3
done

if [ -n "$UNHEALTHY" ]; then
  echo ""
  echo "❌ These services never became healthy:$UNHEALTHY"
  echo "   Last logs:"
  for svc in $SERVICES; do
    cid=$(compose ps -q "$svc" 2>/dev/null | head -n1)
    [ -z "$cid" ] && continue
    echo "--- $svc ---"
    docker logs --tail 30 "$cid" 2>&1 || true
  done
  exit 1
fi

echo "   ✅ all services healthy"
echo ""
echo "✅ Deploy complete"
echo "📈 Grafana: http://$(hostname -I | awk '{print $1}'):3100"
