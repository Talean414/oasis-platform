# OASIS Platform — AI Context File

This file exists so any AI assistant (Claude Code, etc.) working in this repo has full context without needing re-explanation. Read this first.

## What OASIS Is

OASIS is a retail management platform for a shoe business in Kenya (shopoasis.ke) with 3 physical branches. It handles inventory, pricing, order creation, employee management, and real-time operations.

**Owner:** Talean414
**Branches:** kisii, oyugis, boutique
**Global warehouse:** branchId = `global`

## Business model (owner-confirmed 2026-11-19)

OASIS serves a **small, customer-only (B2C) retail business**. That shapes what exists and what deliberately does not:

- **Staff = employees + admins.** There are exactly two kinds of staff accounts:
  - **Employees** — use the Oasis Staff app (`apps/employee`) to serve customers: search products, take orders, record cash tendered, see their own sales history.
  - **Admins** — use the admin website (`apps/admin`) to run the business: inventory, employees, orders, pricing, discounts, audit. **Admins are split into three levels — `manager`, `branch admin`, `super admin` — which today carry the SAME roles/permissions** (single small business). Non-SUPER_ADMIN scope is limited to their own branch at the gateway; only that differs in practice. Do not build level-differentiated features unless the owner asks.
- **Customer-only.** Every sale is to a customer. The default path is a walk-in retail customer. A wholesale mode exists (`sales.wholesale_mode`, ON for boutique only) but is outside the default customer flow; anything wholesale/B2B needs explicit owner sign-off.
- **No physical till, no cash drawer, no cashier role — ever (today).** Sales are taken on staff devices at the point of sale (the employee app). Payment is recorded there (cash tender, change computed server-side; M-Pesa later). Older code comments and docs said "the till" as shorthand for that flow — **read every such reference as "the point of sale in the employee app", never as a register at a counter.**
- **"Kiosk" is a locked app mode, not hardware** — the employee app can be pinned into a restricted mode (e.g. at a shared device) with an admin override PIN; it is not a customer-facing self-service kiosk.
- **No employee login appears on the public site** (not started yet); **no B2B portal** until explicitly requested.

**Compatibility notes (intentional, do not "fix" without a migration plan):** the audit API JSON key stays `byCashier` (admin reads it); the persisted order-status reason `SALE_COMPLETED_REASON` stored in historical audit rows stays `Sale completed on full payment at the till`; the receipt payload key stays `cashier`. Internal comments/UI copy were cleaned up 2026-11-19; these three persist for data/API compatibility.

## The Three Client Apps

1. **Admin website** (`admin.shopoasis.ke`) — `apps/admin`, Next.js 15 (React 19), deployed on Vercel. Main panel for inventory management, employee management, order management, pricing, kiosk control. **UI/UX overhaul not started yet** — see "How to Continue".
2. **Employee app** ("Oasis Staff") — `apps/employee`, React Native (Expo 52, React 18), Android APK. Branch-scoped: an employee from kisii only sees kisii's dashboard/stock. Order calculation (wholesale + retail) happens here. **Just went through a full UX/UI overhaul** — see "Recent Work" below.
3. **Public site** (`shopoasis.ke`) — **not started yet**. Will be the customer-facing storefront for online ordering, showing live stock by size.

## Business Domain

**Selling modes:**
- **Wholesale** — bulk pairs, pairing rule applies (see below)
- **Retail** — individual pairs, any quantity, no pairing rule

**Products are shoes with size runs ("size groups").** E.g. Nike TN 370 might have a group "36-41". A product can have multiple size groups (multi-run products, e.g. TN 190 has both 36-41 and 40-45). The same size number in two different groups of the same product = two completely separate variants, separate stock, separate SKU.

**Wholesale pairing rule:** sizes pair inward from the ends of a size group. In group 36-41: 36↔41, 37↔40, 38↔39. Can't buy 36 without 41 — except leniency: if one mirror size is out of stock, the odd one can still sell solo. No pairing across different size groups. **Now enforced server-side** in order-service before reservation (previously only checked client-side in the employee app, and that client check failed *open* on error — a compromised or buggy client could bypass it entirely). Order-service now fails *closed* instead.

**Pricing is per size group, and wholesale/retail have separate prices.** `ProductVariant` has both `wholesalePrice` and `retailPrice` (originally added by migration `20260702000000_split_wholesale_retail_price`, now part of `20261118000000_inventory_baseline`). Admin sets both per size group via `updateSizeGroupPrice`; order-service resolves the authoritative price server-side at order-creation time (never trusts the client-submitted price, only logs a mismatch if one is seen). The employee app reads prices directly from the product/variant data already returned by search — it no longer calls the old `pricing-service` at all. **`pricing-service` was decommissioned 2026-11-19** (code, gateway routes/proxy, compose service, prisma-pricing, Dockerfiles, observability, flag `pricing.legacy_service` all removed). Nothing wrote to it and only the then-unused AI-recommendation endpoint was ever called (from the employee app; that call was removed). Its `oasis_pricing` database on the production server was left untouched — drop it manually if not needed. Variant prices on `ProductVariant` are now the only price source.

**Stock flow:** Supplier → (usually) global warehouse → transferred to a branch shelf → employee sells from shelf. **Occasionally stock skips the warehouse** and goes straight to a branch — supported since 2026-11-19 as an explicit option in the receiving flow (lands in the branch back store, then crack-open to shelf), not the default path.

**Supplier delivery documents:** Stock arrives in sacks that are pre-labeled by the supplier with the size group and total pair count, e.g. a sack labeled "TN370, 36-41, 60 pairs." The warehouse receiving UI (Phase A-D, already built) takes a size-group + packaging-unit input and does an even split across sizes on crack-open — **as of 2026-11-19 a manual per-size override is supported** ("Custom size split" toggle in the crack-open panel; server-validated: the breakdown must sum exactly to the unpacked pairs).

## Tech Stack

Monorepo, pnpm workspaces.

```
apps/
  admin/              Next.js 15 (React 19) → admin.shopoasis.ke (Vercel)
  employee/            Expo 52 / React Native (React 18) → Android APK
  web/                (future) public storefront

services/                                    (see docker-compose.yml — this is authoritative over any older brief)
  auth-service/        NestJS, port 3001, container oasis-auth       — DB: oasis_auth
  employee-service/    NestJS, port 3002, container oasis-employee   — DB: oasis_employee
  inventory-service/   NestJS, port 3003, container oasis-inventory  — DB: oasis_inventory
  order-service/       NestJS, port 3004, container oasis-order      — DB: oasis_order
  realtime-service/    NestJS, port 3006, container oasis-realtime   — WebSocket, no DB, now requires a valid JWT at connection
  notification-service/NestJS, port 3007, container oasis-notification — DB: oasis_notification. 100% inert — sendSms/sendEmail/sendPush are logger.warn stubs, nothing calls this service at all, no MPESA code exists despite the name suggesting scaffolding.
  api-gateway/         NestJS, port 3000, container oasis-gateway    — single entry point, proxies to all above

packages/
  prisma-auth/          Prisma schema for oasis_auth
  prisma-employee/      Prisma schema for oasis_employee
  prisma-inventory/     Prisma schema for oasis_inventory
  prisma-order/         Prisma schema for oasis_order
  prisma-notification/  Prisma schema for oasis_notification
  contracts/, events/, types/   orphaned (no importers). REMOVED 2026-11-19, along with Dockerfiles/tsconfig paths referencing them. security/, utils/ still in use.
```

**IMPORTANT:** `docker-compose.yml` (in `infrastructure/docker/`) is the source of truth for service topology, ports, and env vars — not older chat summaries. If any doc conflicts with the compose file, trust the compose file. `infrastructure/docker/.env.example` now documents every required var — check a service's env schema against it before assuming a var is optional.

## Infrastructure

- **`oasis_backup.sql` was removed from git tracking (2026-07-21)** — it was a full production DB dump committed to the repo. It still exists in git *history*; if the repo was ever shared, rotate DB credentials and consider a history scrub (git filter-repo).
- **Deployed 2026-07-21 via git-bundle + deploy.sh directly on the VPS** (local GitHub push credentials unavailable; the VPS deploy key is read-only so it cannot push back). Backend is live at commits `1a9a69e`+`docker-group fix`. (**Update 2026-11-19:** `origin/main` == local `main` == `b050556`; the branch holding this session's work is +1 commit (`e0f8b91`) plus uncommitted Phase 0 changes. VPS deploy still needs a credentialed machine — see `docs/PHASE0-human-runbook.md` §0.8.) Service control verified end-to-end in production (stop/start/restart pricing, 403s for EMPLOYEE, 400s for unknown service/action). Gateway needed `group_add: docker-gid` to read the socket as its non-root user — that fix is in compose now.
- VPS: `oasis-prod-1` (65.108.48.234), Docker, path `/home/ubuntu/oasis-platform`
- Postgres: container `oasis-postgres`, host port `5433` → container `5432`, user `oasis_admin`
- Postgres volume: external volume `docker_oasis_postgres_data`
- Redis: container `oasis-redis`, used by auth-service
- Cloudflare → Caddy → Docker network (`internal` + `public` bridge networks in compose)
- Public API: `https://api.shopoasis.ke/api`
- Admin: `https://admin.shopoasis.ke` (Vercel, auto-deploys on push)
- Observability stack available via `docker-compose.observability.yml`: Prometheus, Loki, Promtail, Grafana (port 3100), postgres-exporter, redis-exporter, node-exporter
- Backend services deploy via CI pipeline on git push to `main`; Vercel auto-deploys admin separately. **The deploy pipeline was hardened this session** — see "Recent Work". `scripts/deploy.sh` is the canonical deploy path (also what `.github/workflows/deploy.yml` now calls) — don't hand-roll a different sequence.

## Data Model (Key Concepts)

- **Product** — a shoe model (e.g. "Nike TN 370"). Name, SKU prefix, status. **Known gap:** creating a product with no size range now silently creates zero variants (the old DEFAULT-variant auto-creation was removed in an earlier commit), but the admin "add product" form still tells users it creates a DEFAULT variant. Not yet fixed.
- **ProductSizeGroup** — a size run for a product (e.g. "36-41"). Has `sizeRunMin`, `sizeRunMax`, `pairingRuleApplies`, `pairingLeniencyEnabled`.
- **ProductVariant** — one size within one size group. Has `size`, `sku`, `wholesalePrice`, `retailPrice` (both required, split as of this session).
- **StockLocation** — physical location, `type` ∈ {WAREHOUSE, BACK_STORE, SHELF}, belongs to a branch (or `global` for warehouse).
- **ShelfStock** — pairs on a branch shelf, per variant per location. `pairCount`, `reservedPairs`, `lowStockThreshold`. **Still not auto-provisioned** when a product/size-group is created — only appears once the first transfer targets that variant/location (via `upsert`).
- **PackagedStock** — whole packaged units, typically in warehouse, per variant per location. Two stock natures overall: PACKAGED (whole units) vs LOOSE (pairs, shelf).
- **InventoryReservation** — created when an order is placed, expires after 15 min if not completed. **Expiry is now actually enforced** — a `@Cron(EVERY_MINUTE)` job runs `ReservationsService.expireReservations()` (this logic existed before but was never wired to anything — abandoned orders locked stock forever until this session).
- **Order** — created by an employee at a branch. Items reference productId/variantId/size/qty/price. States: PENDING → APPROVED / REJECTED. On approval, reservation completes and stock decrements. On rejection, reservation releases and stock returns. Branch ownership on create/approve is now enforced both at the gateway and inside order-service (a non-SUPER_ADMIN can no longer create an order for another branch or approve/reject another branch's order).

## Roles

SUPER_ADMIN, BRANCH_ADMIN (currently has identical route access to SUPER_ADMIN in every `@Roles(...)` list — intended to diverge later; the exact spot to add BRANCH_ADMIN-specific scoping is the `user.role === 'SUPER_ADMIN' ? ... : user.branchId` ternaries in `gateway.controller.ts`), EMPLOYEE (branch-scoped).

**Branch-scoping is now enforced inline in `gateway.controller.ts`** (2026-07-21 session): alerts, back-store read + crack-open, shelf thresholds, and both transfer routes all derive the effective branch from the caller's JWT for non-SUPER_ADMIN (`user.role === 'SUPER_ADMIN' ? param : user.branchId` pattern). Also that session: `POST /auth/register` is no longer @Public (admin-only now); reservation routes at the gateway are SUPER_ADMIN-only (order-service talks to inventory-service directly, so the order flow is unaffected); refresh tokens re-validate the branch assignment against employee-service on every refresh and revoke the session if it's gone (fixes stale-branch-until-relogin). The old `BranchGuard` file is still unused.

## What's Working ✅

- Employee login, product search
- Order creation end-to-end (wholesale + retail), with server-side price resolution and pairing re-validation (no longer trusts the client for either)
- Pairing validation, enforced both client-side (`/api/pairing/validate/:productId`) and now server-side inside order-service before every wholesale reservation
- Admin panel: product list, size group config UI, per-size-group wholesale + retail pricing, add product
- Global inventory endpoint
- Real-time order notifications — realtime-service now verifies the caller's JWT at socket connection and enforces branch scoping on `join_branch` (previously anyone could connect and guess a branch name to watch its live order feed)
- Multi-size selection in employee app — genuinely batched now: an employee enters quantities for several sizes at once in one grid and adds them all to the order in a single action, then the form clears for the next product. (Previously: select one size → type qty → tap add → repeat per size.)
- Reservation expiry — actually runs now (see Data Model)
- Stock race conditions — reservations, transfers (both directions), and stock movements now run their availability-check-then-write inside serializable transactions with retry-on-conflict, so concurrent requests can't oversell the same stock. `branchToBranchTransfer`'s previous "atomic" wrapper was fake (it called into another service's own separate transaction) — now genuinely atomic.
- All DB migrations applied on production, and the migration tooling itself now actually works (see "Recent Work" — it silently did nothing for a long time)
- Deploy pipeline: env-var validation, migrations, build, restart, and a post-deploy health check all run automatically on push to `main`
- Employee app: shared theme (`src/theme.ts`) + component library (`src/components/`), split screens instead of one 1,177-line file, error boundary so a crash doesn't kill the whole app, login screen restyled to match

## Recent Work (this session — large batch, read before assuming something is broken or missing)

1. **Critical security/correctness audit and fixes** — pricing split-brain, client-trusted order prices, unenforced pairing rule, missing branch-ownership checks, dead reservation-expiry code, stock race conditions, unauthenticated realtime socket, unguarded employee-service, credential logging on the admin login page. All fixed — see the git log around commit `237ef0b` for the full list and reasoning.
2. **Deploy pipeline hardening** — `scripts/check-env.sh` (new), `infrastructure/docker/.env.example` (new, was missing and also accidentally `.gitignore`d — fixed), `.github/workflows/deploy.yml` now calls `scripts/deploy.sh` instead of a divergent inline script and verifies health post-deploy, `.github/workflows/ci.yml` now also builds the admin app.
3. **Two real bugs found and fixed live in production during the first deploy under the new pipeline:**
   - `scripts/migrate.sh` loaded `.env` via `export $(grep ... | xargs)`, which shattered the multi-line JWT keys — fixed by `source`-ing the file instead.
   - `scripts/migrate.sh` invoked `pnpm --filter X prisma migrate deploy` (missing `exec`), which pnpm silently treats as "run script named prisma" and no-ops with exit 0 when no such script exists — **migrations had never actually been running via this script**, ever. Fixed and verified against all 6 schemas live.
   - Also fixed: every service's Docker healthcheck used `wget http://localhost:PORT/...`, and on this environment busybox wget resolves `localhost` to the IPv6 loopback first (services only listen on IPv4), causing permanently-false "unhealthy" status even when the service was serving traffic fine. Switched to `127.0.0.1` everywhere (`docker-compose.yml` + every service's `Dockerfile`).
4. **Employee app UX/UI overhaul** (admin panel intentionally not started yet — see "How to Continue"). Core fix: multi-size batch ordering (see "What's Working"). Also: shared `theme.ts`, `src/components/` library (Button, Input, Card, Badge, ErrorBoundary, plus screen-specific SearchPanel/SizeQuantityGrid/CartList/OrderSummary), `CalculatorScreen.tsx` split from 1,177 to ~724 lines, `LoginScreen.tsx` restyled onto the shared theme. **As of this writing, needs on-device verification** — the first test showed the old UI, traced to the tester having an older APK still installed rather than a code/build problem (verified by extracting the new APK's JS bundle directly and confirming the new code strings are present, old ones are gone). Confirm a clean uninstall + reinstall of the latest `build-*.apk` actually shows the new flow before trusting this is done.

## Known Bugs (still open)

1. ~~No shelf stock row created when a product/size group is added~~ **Fixed 2026-07-21** — `createSizeGroup` now provisions zero-count `ShelfStock` rows on every SHELF location inside the same transaction. (Pre-existing size groups created before this fix still have no rows until a transfer touches them.)
2. ~~Misleading DEFAULT-variant text on add-product form~~ **Fixed 2026-07-21** — hint now says a blank size run creates a product with no sizes.
3. ~~Cart has no persistence~~ **Already fixed** (cart-draft.store.ts, MMKV-backed, restore toast on relaunch) — this entry was stale.
4. ~~expo-updates active~~ **Fixed 2026-07-21** — `updates.enabled: false` in app.json (needs a fresh APK build to take effect). Re-enable only once OTA is actually fixed.
5. **Kiosk override PIN** comes from `EXPO_PUBLIC_KIOSK_PIN` (set in an untracked `apps/employee/.env.production` or as an EAS production environment variable — see `apps/employee/.env.example`). **Fail-closed since 2026-11-19:** a release build without the variable ships with the unlock DISABLED (no prompt, no PIN field); the `1234` fallback exists only in dev (`__DEV__`). Still ships in the JS bundle; deterrent only. All on-disk `build-*.apk` predate the fix and contain 1234. Rotation runbook: `docs/PHASE0-human-runbook.md` §0.7.
6. **Metro's React-19 `blockList`** (employee app) is a fragile hardcoded package list — a new dependency that ships its own React 19 copy won't be caught automatically.
7. ~~Branch reassignment doesn't take effect until re-login~~ **Fixed 2026-07-21** — refresh re-validates the assignment and revokes the session if it changed (see auth.service.ts refreshToken).

## Missing Features (priority order)

1. ~~Full receiving flow, direct-to-shelf option~~ **Done 2026-11-19** — receiving now accepts an optional `destinationBranchId` ("Deliver to" select in the admin receive forms; gateway forces non-SUPER_ADMIN to their own branch). Direct deliveries land in the branch BACK_STORE (never auto-created — missing location = hard error), skipping the warehouse; the normal crack-open flow takes them to the shelf from there. Crack-open also accepts a `sizeBreakdown` per-size override (server enforces: all variants belong to the group, integers ≥ 0, sum == unpacked pairs, else 400 and nothing is written). Both paths covered by `test/receive-and-crack.e2e-spec.ts` (7 tests, real Postgres).
2. **Shelf stock auto-provisioning** at product/size-group creation time (see Known Bugs #1) — the real fix behind that bug.
3. **Oyugis and Boutique branch setup** — shelf locations exist in the DB, but no products/pricing configured; only Kisii is fully operational.
4. **Admin panel UX/UI overhaul — phase 1 done (2026-07-21):** upgraded design tokens (shadows/gradients/focus ring in globals.css), shared SVG icon set (`src/components/ui/Icon.tsx`), restyled AdminShell (grouped nav sections, avatar, theme toggle in shell, persisted theme), home dashboard hero revenue metric + 7-day sparkline, and two NEW tabs: **Reports** (`ReportsPanel.tsx` — client-side sales analytics over APPROVED orders via the `since` filter: revenue-by-day chart, top products, wholesale/retail split, per-branch) and **System** (`SystemPanel.tsx` — polls new admin-only gateway endpoint `GET /health/services`, a fan-out health check over all downstream services with latency/uptime; see `system-health.controller.ts`). Phase 2 (same day): all older panel stylesheets token-harmonized (LowStockBanner's hardcoded amber palette was light-mode-broken — now tokenized; radii/titles/elevation unified). **System tab now has service CONTROL**: SUPER_ADMIN can restart/stop/start any backend service (not the gateway itself — deliberate, self-lockout) via new gateway endpoints `GET /system/containers` + `POST /system/services/:name/:action` (`system-control.controller.ts`, Docker Engine API over /var/run/docker.sock; compose now mounts the socket into oasis-gateway — remove the mount to disable, endpoints degrade to 503 and UI hides buttons). Confirm dialogs on restart/stop; every action is audit-logged with the acting user. Also fixed: EmployeesPanel crashed on a non-array /employees response (now guarded). Verified against a local mock gateway; needs a real-backend pass after deploy.
5. **Public website** (`shopoasis.ke`) — not started.

## Known Production Data (for testing/debugging — Kisii branch)

```
Nike TN 370 productId:     3dc3bda9-de2b-40fd-aef9-a07b2b53aeb0
  DEFAULT variant:          10e007b9-41fa-4399-a5e4-d05af0c2cdf5  (SKU: TN-370)  — 949 kisii shelf pairs
  size 36 variant:           9aa0fa53-7a6f-40a5-8177-6af5b577635d  — 30 pairs
  size 37 variant:           11fcc70c-f368-49f8-9014-655bbf0d4b0d  — 30 pairs
  size 38 variant:           fa32b377-5cf0-4245-97b5-670183a42af4  — 30 pairs
  size 39 variant:           5995a19d-a611-44a1-930a-532477e3eb91  — 30 pairs
  size 40 variant:           5b8d5c0e-01ae-425a-9695-7283abb4ffb6  — 30 pairs
  size 41 variant:           77232d4d-c800-44a9-a056-9c4b80d205c1  — 30 pairs

Nike TN 190 productId:     9bfe43f2-d27a-444d-a69f-0538e5fe354f
  DEFAULT variant:           ea03a2c1-73e7-43c1-b759-12969615406d  (SKU: TN-190)

kisii SHELF locationId:    b0b46a02-0662-46d9-a18e-b8dbbee6995c
Employee ID (kisii):       e850f694-efa0-472c-9260-9eaad2a4f69d

EAS project ID:            11d8b481-6c0c-4882-904d-af9372b0bd25
EAS branch/runtimeVersion: production / 1.0.0
```

Note: the `price` column referenced above pre-dates this session's `wholesalePrice`/`retailPrice` split — if querying live data, use the new column names.

## Other Technical Notes

- OTA updates are broken on-device (`expo-updates-error-recovery` crashes) — see Known Bugs #4. Pure JS/TSX changes to the employee app *do* show up live via `expo start --dev-client` connected to Metro, without a fresh build — confirmed working this session. A fresh APK build (`eas build --local`) is only actually required for native module changes, or for handing a build to someone who isn't running a dev-client session.
- React version split: root `package.json` hoists React 19 (needed for Next.js 15 admin) — **this pin is load-bearing**, removing it (even temporarily/uncommitted) breaks pnpm's hoisting and produces a mismatched React 18/19 pair at the root, which breaks the admin build with cryptic hook errors. Employee app uses a Metro `blockList` to force React 18 at bundle time (see Known Bugs #6 for its fragility).
- `pnpm.overrides` intentionally NOT used (was causing issues previously).
- `order-service` now uses `forbidNonWhitelisted: true` like every other service (2026-07-21). Note: very old queued offline orders from pre-Phase-5 APKs could in theory carry unknown fields and now get 400 instead of being stripped — considered acceptable.
- Migrations now actually run via `scripts/migrate.sh` (fixed this session — see "Recent Work"). The old manual `prisma migrate resolve --applied` workaround should no longer be necessary going forward, but if you find yourself needing it again, that's a signal the automated path broke again.
- Docker services reach each other via internal DNS: `inventory-service:3003`, `order-service:3004`, `oasis-gateway:3000`, etc.
- All service healthchecks use `http://127.0.0.1:PORT/...` now, not `http://localhost:PORT/...` — see "Recent Work" #3 for why this matters on this environment specifically.

## How to Continue

1. **Confirm the employee app changes actually look right on-device** (clean uninstall + fresh install of the latest APK, or a dev-client session) before building further on top of it — it hasn't been visually confirmed by a human yet as of this writing.
**Repo health note (2026-11-19):** the employee app (`apps/employee`) is NOT typecheck-clean — `tsc --noEmit` reports 2 pre-existing errors in `src/app/index.tsx` (react-navigation vs @types/react). It is also not covered by the CI typecheck (which only walks `services/*/`). The admin app builds clean; all 7 services typecheck and pass tests. Don't be surprised by the index.tsx errors.

2. **Admin panel UX/UI overhaul** — the explicit next request, same approach as the employee app: survey current screens for concrete pain points and inconsistency first, propose a visual direction, then execute. Don't assume the employee app's component library transfers directly — admin is Next.js/React, not React Native, so it needs its own (parallel-concept) shared theme/components, likely already partially informed by the CSS-module patterns already in `apps/admin/src/components/`.
3. After that, the remaining items in Known Bugs and Missing Features above, roughly in the order listed. (The two "real features hiding behind bug reports" were handled 2026-11-19: direct-to-shelf receiving now works via `destinationBranchId` on the receive endpoint — see Missing Features #1; and shelf auto-provisioning for pre-existing groups is covered by the idempotent backfill migration `packages/prisma-inventory/migrations/20261119000000_backfill_shelf_stock_rows/`, applied on the next `./scripts/migrate.sh` on the prod box.)

Confirm current file contents before patching anything; this file may still lag behind the actual code on fast-moving areas.
