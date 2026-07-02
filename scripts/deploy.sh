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
  docker compose $COMPOSE_FILES --env-file "$ENV_FILE" up -d
fi

echo ""
echo "📊 Service status:"
docker compose $COMPOSE_FILES --env-file "$ENV_FILE" ps

echo ""
echo "✅ Deploy complete"
echo "📈 Grafana: http://$(hostname -I | awk '{print $1}'):3100"
