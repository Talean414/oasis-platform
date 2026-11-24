#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy.sh — Full production deploy
# Usage:
#   ./scripts/deploy.sh              # deploy all services
#   ./scripts/deploy.sh auth-service # deploy one service only
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

COMPOSE_DIR="infrastructure/docker"
ENV_FILE="$COMPOSE_DIR/.env"
# Both compose files — services + observability stack
COMPOSE_FILES="-f $COMPOSE_DIR/docker-compose.yml -f $COMPOSE_DIR/docker-compose.observability.yml"

if [ ! -f "$ENV_FILE" ]; then
  echo "❌ Missing $ENV_FILE"
  exit 1
fi

SERVICE=${1:-""}

echo "🚀 Oasis Platform Deploy"
echo "━━━━━━━━━━━━━━━━━━━━━━━━"

echo "📥 Pulling latest code..."
git pull origin main

# Check env AFTER pulling — a new required var shows up in .env.example only
# once the pull brings it in, and we need to catch it before touching containers.
echo "🔍 Checking required environment variables..."
bash scripts/check-env.sh

echo "🗄️  Running database migrations..."
bash scripts/migrate.sh

if [ -n "$SERVICE" ]; then
  echo "🔨 Building $SERVICE..."
  docker compose $COMPOSE_FILES --env-file "$ENV_FILE" build "$SERVICE"
  echo "♻️  Restarting $SERVICE..."
  docker compose $COMPOSE_FILES --env-file "$ENV_FILE" up -d --no-deps "$SERVICE"
else
  echo "🔨 Building all services..."
  docker compose $COMPOSE_FILES --env-file "$ENV_FILE" build
  echo "♻️  Starting everything..."
  # --remove-orphans clears out containers for services that have left the
  # compose file (pricing-service was decommissioned). Without it they keep
  # running on the old image, holding ports and confusing `compose ps`.
  docker compose $COMPOSE_FILES --env-file "$ENV_FILE" up -d --remove-orphans
fi

echo ""
echo "📊 Service status:"
docker compose $COMPOSE_FILES --env-file "$ENV_FILE" ps

# `up -d` returns as soon as containers are created, long before the app
# inside them has booted. The gateway health poll in deploy.yml only proves
# the gateway answers — a service crash-looping on a missing env var or a
# bad migration would still leave the deploy looking green. Ask Docker for
# each container's own healthcheck result and fail loudly if one never
# comes up, so a broken release is a red workflow instead of a silent one.
echo ""
echo "⏳ Waiting for every service to become healthy..."
SERVICES=$(docker compose $COMPOSE_FILES --env-file "$ENV_FILE" config --services)
UNHEALTHY=""
for attempt in $(seq 1 40); do
  UNHEALTHY=""
  for svc in $SERVICES; do
    cids=$(docker compose $COMPOSE_FILES --env-file "$ENV_FILE" ps -q "$svc" 2>/dev/null || true)
    if [ -z "$cids" ]; then
      UNHEALTHY="$UNHEALTHY $svc(no-container)"
      continue
    fi
    # A service can run more than one container; every one of them has to be
    # up before the service counts as healthy.
    for cid in $cids; do
      state=$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}' "$cid" 2>/dev/null || echo unknown)
      case "$state" in
        healthy|none) ;;
        *) UNHEALTHY="$UNHEALTHY $svc($state)" ;;
      esac
    done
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
    cid=$(docker compose $COMPOSE_FILES --env-file "$ENV_FILE" ps -q "$svc" 2>/dev/null || true)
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
