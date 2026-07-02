# ── Stage 1: base ─────────────────────────────────────────────────────────────
FROM node:22-alpine AS base

RUN corepack enable && corepack prepare pnpm@10.18.3 --activate

WORKDIR /app

# ── Stage 2: deps ─────────────────────────────────────────────────────────────
# Install dependencies from monorepo root so pnpm resolves workspace:* packages
FROM base AS deps

# Copy workspace manifests first for Docker layer caching
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./

COPY packages/prisma-auth/package.json         ./packages/prisma-auth/
COPY packages/prisma-employee/package.json     ./packages/prisma-employee/
COPY packages/prisma-inventory/package.json    ./packages/prisma-inventory/
COPY packages/prisma-order/package.json        ./packages/prisma-order/
COPY packages/prisma-pricing/package.json      ./packages/prisma-pricing/
COPY packages/prisma-notification/package.json ./packages/prisma-notification/

COPY packages/contracts/package.json           ./packages/contracts/
COPY packages/events/package.json              ./packages/events/
COPY packages/types/package.json               ./packages/types/
COPY packages/security/package.json            ./packages/security/
COPY packages/utils/package.json               ./packages/utils/

COPY services/notification-service/package.json ./services/notification-service/

# Improve reliability on slower networks
RUN pnpm config set fetch-retries 10 && \
    pnpm config set fetch-timeout 600000 && \
    pnpm config set network-concurrency 1

RUN pnpm install --frozen-lockfile

# ── Stage 3: builder ──────────────────────────────────────────────────────────
# ── Stage 3: builder ──────────────────────────────────────────────────────────
FROM base AS builder
COPY --from=deps /app ./
COPY packages/ ./packages/
COPY tsconfig.base.json ./
COPY services/notification-service/ ./services/notification-service/

# Generate ALL Prisma clients (each package needs its own generate)
WORKDIR /app/packages/prisma-auth
RUN pnpm exec prisma generate --schema=./schema.prisma

WORKDIR /app/packages/prisma-employee
RUN pnpm exec prisma generate --schema=./schema.prisma

WORKDIR /app/packages/prisma-inventory
RUN pnpm exec prisma generate --schema=./schema.prisma

WORKDIR /app/packages/prisma-order
RUN pnpm exec prisma generate --schema=./schema.prisma

WORKDIR /app/packages/prisma-pricing
RUN pnpm exec prisma generate --schema=./schema.prisma

WORKDIR /app/packages/prisma-notification
RUN pnpm exec prisma generate --schema=./schema.prisma

# Build notification service
WORKDIR /app/services/notification-service
RUN pnpm build

# ── Stage 4: runner ───────────────────────────────────────────────────────────
FROM node:22-alpine AS runner

RUN corepack enable && corepack prepare pnpm@10.18.3 --activate

RUN addgroup -g 1001 -S nodejs && adduser -S nestjs -u 1001

WORKDIR /app

# Preserve FULL pnpm workspace structure so symlinks remain valid
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nestjs:nodejs /app/package.json ./package.json
COPY --from=builder --chown=nestjs:nodejs /app/pnpm-workspace.yaml ./pnpm-workspace.yaml

# Shared workspace packages
COPY --from=builder --chown=nestjs:nodejs /app/packages ./packages

# Full service directory (preserves pnpm workspace topology)
COPY --from=builder --chown=nestjs:nodejs /app/services/notification-service ./services/notification-service

WORKDIR /app/services/notification-service

USER nestjs

EXPOSE 3007

HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
    CMD wget -qO- http://127.0.0.1:3007/api/health || exit 1

CMD ["node", "dist/main"]
