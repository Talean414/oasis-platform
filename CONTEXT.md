# OASIS Platform — AI Context File

This file exists so any AI assistant (Claude Code, etc.) working in this repo has full context without needing re-explanation. Read this first.

## What OASIS Is

OASIS is a retail management platform for a shoe business in Kenya (shopoasis.ke) with 3 physical branches. It handles inventory, pricing, order creation, employee management, and real-time operations.

**Owner:** Talean414
**Branches:** kisii, oyugis, boutique
**Global warehouse:** branchId = `global`

## The Three Client Apps

1. **Admin website** (`admin.shopoasis.ke`) — `apps/admin`, Next.js 15 (React 19), deployed on Vercel. Main panel for inventory management, employee management, order management, pricing, kiosk control.
2. **Employee app** ("Oasis Staff") — `apps/employee`, React Native (Expo 52, React 18), Android APK. Branch-scoped: an employee from kisii only sees kisii's dashboard/stock. Order calculation (wholesale + retail) happens here.
3. **Public site** (`shopoasis.ke`) — **not started yet**. Will be the customer-facing storefront for online ordering, showing live stock by size.

## Business Domain

**Selling modes:**
- **Wholesale** — bulk pairs, pairing rule applies (see below)
- **Retail** — individual pairs, any quantity, no pairing rule

**Products are shoes with size runs ("size groups").** E.g. Nike TN 370 might have a group "36-41". A product can have multiple size groups (multi-run products, e.g. TN 190 has both 36-41 and 40-45). The same size number in two different groups of the same product = two completely separate variants, separate stock, separate SKU.

**Wholesale pairing rule:** sizes pair inward from the ends of a size group. In group 36-41: 36↔41, 37↔40, 38↔39. Can't buy 36 without 41 — except leniency: if one mirror size is out of stock, the odd one can still sell solo. No pairing across different size groups.

**Pricing is per size group, not per product and not per variant.** Example: TN370 group 36-41 = KES 180/pair, but if TN370 also had a group 40-45, that could be priced at KES 200/pair. All sizes within one group share one price. *(This is a known bug currently — pricing is implemented per-product. Needs fixing to be per-size-group.)*

**Stock flow:** Supplier → (usually) global warehouse → transferred to a branch shelf → employee sells from shelf. **Occasionally stock skips the warehouse and goes straight to a branch shelf** — this is rare but must be supported as an option in the receiving flow, not the default path.

**Supplier delivery documents:** Stock arrives in sacks that are pre-labeled by the supplier with the size group and total pair count, e.g. a sack labeled "TN370, 36-41, 60 pairs." It is NOT itemized qty-per-individual-size — admin receiving flow needs to take a size-group + total-pairs input and can rely on/offer even distribution across the sizes in that group (with manual override), rather than requiring per-size entry one at a time.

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
  pricing-service/     NestJS, port 3005, container oasis-pricing    — DB: oasis_pricing
  realtime-service/    NestJS, port 3006, container oasis-realtime   — WebSocket, no DB
  notification-service/NestJS, port 3007, container oasis-notification — DB: oasis_notification (email/sms/push/mpesa scaffolding)
  api-gateway/         NestJS, port 3000, container oasis-gateway    — single entry point, proxies to all above

packages/
  prisma-auth/          Prisma schema for oasis_auth
  prisma-employee/      Prisma schema for oasis_employee
  prisma-inventory/     Prisma schema for oasis_inventory
  prisma-order/         Prisma schema for oasis_order
  prisma-pricing/       Prisma schema for oasis_pricing
  prisma-notification/  Prisma schema for oasis_notification
  contracts/, events/, security/, types/, utils/   shared packages
```

**IMPORTANT:** `docker-compose.yml` (in `infrastructure/docker/`) is the source of truth for service topology, ports, and env vars — not older chat summaries. If any doc conflicts with the compose file, trust the compose file.

## Infrastructure

- VPS: `oasis-prod-1`, Docker, path `/opt/oasis-platform`
- Postgres: container `oasis-postgres`, host port `5433` → container `5432`, user `oasis_admin`
- Postgres volume: external volume `docker_oasis_postgres_data`
- Redis: container `oasis-redis`, used by auth-service
- Cloudflare → Caddy → Docker network (`internal` + `public` bridge networks in compose)
- Public API: `https://api.shopoasis.ke/api`
- Admin: `https://admin.shopoasis.ke` (Vercel, auto-deploys on push)
- Observability stack available via `docker-compose.observability.yml`: Prometheus, Loki, Promtail, Grafana (port 3100), postgres-exporter, redis-exporter, node-exporter
- Backend services deploy via CI pipeline on git push; Vercel auto-deploys admin separately

## Data Model (Key Concepts)

- **Product** — a shoe model (e.g. "Nike TN 370"). Name, SKU prefix, status.
- **ProductSizeGroup** — a size run for a product (e.g. "36-41"). Has `sizeRunMin`, `sizeRunMax`, `pairingRuleApplies`, `pairingLeniencyEnabled`. **Price belongs here** (per size group — see pricing note above; currently mis-implemented as per-product, needs fix). One product can have multiple size groups.
- **ProductVariant** — one size within one size group. Has `size`, `sku`. A product with no configured size groups gets a `DEFAULT` variant.
- **StockLocation** — physical location, `type` ∈ {WAREHOUSE, BACK_STORE, SHELF}, belongs to a branch (or `global` for warehouse).
- **ShelfStock** — pairs on a branch shelf, per variant per location. `pairCount`, `reservedPairs`, `lowStockThreshold`.
- **PackagedStock** — whole packaged units, typically in warehouse, per variant per location. Two stock natures overall: PACKAGED (whole units) vs LOOSE (pairs, shelf).
- **Reservation** — created when an order is placed, expires after 15 min if not completed.
- **Order** — created by an employee at a branch. Items reference productId/variantId/size/qty/price. States: PENDING → APPROVED / REJECTED. On approval, reservation completes and stock decrements. On rejection, reservation releases and stock returns.

## Roles

SUPER_ADMIN, BRANCH_ADMIN (currently has same route access as SUPER_ADMIN — intended to diverge later), EMPLOYEE (branch-scoped).

## What's Working ✅

- Employee login, product search
- Order creation end-to-end (wholesale + retail)
- Pairing validation (`/api/pairing/validate/:productId`)
- Admin panel: product list, size group config UI, pricing display, add product
- Global inventory endpoint
- Real-time order notifications
- Multi-size selection in employee app (add several sizes to one cart, submit together)
- All DB migrations applied on production

## Known Bugs (fix in this order)

1. **Size count wrong in admin** — e.g. "26-30 (1 sizes)" should read "5 sizes." It's counting size groups instead of variants within the group.
2. **Pricing is per-product, needs to be per-size-group** — e.g. TN370's 36-41 group should be priced independently from a hypothetical 40-45 group on the same product. Move price onto `ProductSizeGroup`.
3. **Size group disappears from admin UI after adding a second one** — frontend state reset bug when adding multiple size groups to one product.
4. **No shelf stock row created when a product/size group is added** — currently requires manual `psql` INSERT. Product/size-group creation flow should auto-provision shelf stock rows (at zero) for relevant locations.
5. **Full receiving flow missing** — no admin UI to record a supplier delivery and route it to warehouse (or occasionally direct-to-shelf), then transfer warehouse → branch shelf. This needs to support the sack-labeling reality: size group + total pair count → split across sizes (default even split, manual override allowed).

## Missing Features (priority order, after the bugs above)

1. Full receiving flow (bug 5 above is really this feature)
2. Per-size-group pricing (bug 2 above is really this feature)
3. Oyugis and Boutique branch setup — only Kisii is fully operational today
4. Public website (`shopoasis.ke`) — not started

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

## Other Technical Notes

- OTA updates are broken on-device (`expo-updates-error-recovery` crashes). Every JS change to the employee app requires a fresh APK build (`eas build --local`) and reinstall — no OTA shortcut currently.
- React version split: root `package.json` hoists React 19 (needed for Next.js 15 admin). Employee app uses a Metro `blockList` to force React 18 at bundle time and prevent React 19 copies of zustand/use-sync-external-store/next/radix-ui leaking in.
- `pnpm.overrides` intentionally NOT used (was causing issues previously).
- `order-service` has `forbidNonWhitelisted: false`, so extra fields sent by clients are silently stripped rather than causing 400s.
- Migrations are applied manually on production via `prisma migrate resolve --applied ... --config /app/packages/prisma-inventory/prisma.config.ts` (adjust package name per service) when needed.
- Docker services reach each other via internal DNS: `inventory-service:3003`, `order-service:3004`, `oasis-gateway:3000`, etc.

## How to Continue

Start by picking up **Bug 1 (size count)** through **Bug 5 (full receiving flow)** in order — each builds understanding needed for the next, and Bug 2 (per-size-group pricing) and Bug 5 (receiving flow) are really the two real features hiding inside the bug list. Confirm current file contents before patching anything; this file may lag behind the actual code.
