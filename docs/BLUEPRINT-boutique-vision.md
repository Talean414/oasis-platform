# OASIS — The Owner's Vision, Mapped to Code (Boutique-first to 100%)

**Written:** 2026-11-19 · Companion to `docs/ROADMAP-boutique-launch-and-erp.md` and `CONTEXT.md`
**Method:** every claim below was checked against the working tree on `arena/7f795471-oasis-platform` (f6ba86f). File references are real.
Legend: ✅ built & matches vision · 🔨 exists, incomplete/misaligned · ❌ not built

---

## 1. The vision, as the owner described it

**1.1 Three shops + one store.**
- **Kisii**, **Oyugis** — shelves hold cracked-open goods; each branch sells **wholesale and retail**, with the wholesale **pairing rule**.
- **Boutique** — retail-oriented like Kisii/Oyugis, **plus** a wholesale operation with **pairing OFF entirely** (any size combination; see 1.4).
- **Global store (warehouse)** — holds **unopened** goods only (sacks/boxes). Stock flows store → branch back store → crack open → shelf → sale.

**1.2 Receipts.**
- **Retail receipt**: NO refunds; exchange allowed for defective goods or wrong size **if the product comes back in the same condition it left the shop** and with the receipt.
- **Wholesale receipt**: NO refunds; **goods once sold cannot be returned** (and no exchange).

**1.3 Wholesale pairing (Kisii & Oyugis — NOT boutique).**
- Sizes pair inward from the ends toward the middle. Run 40–45: **40↔45, 41↔44**; the middle **42 and 43 are free** and may be sold solo; pairs below/above the middle must be bought together.
- **Retail customers: no rule** — sell whatever they want.
- **Leniency, only when stock demands it:** if size 40 is out of stock it **and only it** may sell solo without 45. (Odd size may leave without its mirror only when the mirror is unavailable — never by choice.)
- The middle sizes may be taken solo "if they wish to take it that way" — that is by design, not leniency.

**1.4 Boutique wholesale = pairing OFF entirely.**
A boutique wholesale customer may take **any combination of sizes** from a run. The pairing rule does not apply at boutique at all — any size-run combination is legal (owner decision 2026-11-20, superseding "very lenient").

**1.5 Boutique storefront — `shopoasis.ke`** (Phase 7 / `storefront.enabled`).
- "Most convenient site ever": pick **size, colour — everything**; **optional** reward-points signup (guest checkout must work for impatient customers); "literally everything perfect and convenient."
- **Strict bot/abuse protection.**
- **M-Pesa integration** for online payment.

**1.6 Employee app — day-to-day operations, "fun and interactive".**
- Completes purchases (cash tender today).
- **Connects to the printer and prints receipts after payment.**
- **M-Pesa** — an employee can prompt a customer (STK push to the customer's phone).
- Fun, interactive UX for daily work.

**1.7 Admin site — the heartbeat of the shop.**
Manage *everything* a shop needs, in very detailed mini-panels:
- **Product registration & management** — product recorded by **art number, name, description, colour, size range, design** + all other defining fields; wholesale price, retail price, everything related to the product.
- **Retail price is negotiable** between employee and customer — **the admin price is NOT final**, and admins should NOT have to enter it manually. An **AI-powered recommendation engine** takes the **wholesale price** and recommends a retail price by algorithm. An employee may set their own price as long as they stay at or above the **50%-of-listed floor** (see **Decision D1**); going below the floor requires a clear, recorded admin-side exception.
- **Store inventory**: track **every sack and box with its quantity** — sacks up to **60 pairs** inside, boxes of **24, 36 or 12** pairs — and everything in between (configurable nesting).
- **Supplier tracking** — name, last supply, and everything supply-related.
- **Employees** — day-to-day; **salary management**: employees borrow money, take products on account; system unifies it and **calculates what an employee owes by end of month**; **negative balances allowed** (a month's salary may not even cover the debt).
- **Kiosk mode** control (lock/unlock devices).
- **Three admin levels (manager / branch admin / super admin) — unified for now**, differentiate later as the company grows.

**1.8 Rollout.** Finish the system **100% → boutique first** → then Oyugis/Kisii.

---

## 2. Verified state of the repo (2026-11-19, f6ba86f)

### 2.1 Topology & stock flow — ✅ on track
- `StockLocation` (WAREHOUSE/BACK_STORE/SHELF per branch) in `packages/prisma-inventory/schema.prisma`. Kisii + Oyugis SHELF locations exist in prod; Boutique SHELF/BACK_STORE exist; warehouse = `global`.
- Stock moves store → shelf: `transferToBranch` → back store; **crack-open** moves to shelf with **even split or custom per-size split** (`crackOpenUnits`, 0.3) — sacks of "TN370, 36-41, 60 pairs" handled exactly like the supplier label.
- Direct-to-branch delivery supported (0.3) — receiving can land straight in a branch back store.
- Shelf auto-provisioning: 2026-07-21 fix for new groups + **backfill migration** `20261119000000_backfill_shelf_stock_rows` (applies on next `migrate.sh`).
- **Boxes of 24/36/12**: `PackagingUnit` with `unitType: BOX` and any `countOfChild` — created via admin UI today (`InventoryPanel` → packaging units; `createPackagingUnit`). No hardcoded sizes — the owner sets 24/36/12/60 as products need them. ✅

### 2.2 Wholesale pairing + leniency — ✅ matches the owner's rule exactly
`services/inventory-service/src/modules/pairing/services/pairing.service.ts`:
- `getMirrorSize()`: mirrors inward from both ends; **odd runs** have one free middle; **even runs — both middle sizes free** (confirmed in code comment: "38 and 39 are each free in 36–41"; in 40–45, both **42 and 43** are free). Exactly "till they reach the middle which is 42 and 43".
- `canSellSolo()` with `PER_MIRROR_PAIR`: odd size may sell solo only if shelf count for it **exceeds** its mirror (`thisCount > mirrorCount`) — "40 does not have its pair 45, then and only then … lenient." `WHOLE_RUN` scope exists too (lower half vs upper half totals).
- Enforced **server-side in order-service for WHOLESALE only** (`orders.service.ts` step 3, fails closed) + mirrored client-side in the employee app. Retail bypasses pairing entirely. ✅
- `SALE_WHOLESALE_SOLO` movement type tracks leniency sales for reporting. ✅
- Wholesale prices per size group on the variant (`ProductSizeGroup` rows, one SKU per size, `sku` unique). ✅

**Gap 2.2a — Boutique wholesale leniency (✅ done 2026-11-20):** resolved with a branch-scoped pairing bypass. New inventory-service flag module (mirror of the gateway loader, fail-closed) + flag `sales.boutique_wholesale_free_pairing` (default OFF; ON for boutique only) in `config/features.json`. `validateWholesaleBasket` resolves the branch (param or shelf-location lookup) and, when the flag is ON for that branch, returns `{valid:true}` with a warning — **without** touching pairing logic or shelf stock counts, and **keeping** variant-existence and variant-belongs-to-product checks. Order-service revalidation gets the same answer server-side (fails closed if the flag file is missing). Retail is untouched. Kisii/Oyugis unaffected. Shelf-stock reservation/availability checks in order-service are unchanged. E2E-tested against real Postgres (boutique 40-solo/mixed pass; kisii/oyugis rejected; boutique-only flag).

### 2.3 Receipts — 🔨 policy matches; printing path missing at the point of sale
- Retail vs wholesale **policy blocks already match the owner's wording** (`apps/admin/src/components/ReceiptPrint.ts`):
  - RETAIL: "Goods may be returned or exchanged if defective or if the size does not fit … same condition … with this receipt."
  - WHOLESALE: "Wholesale goods, once sold, cannot be returned or exchanged."
- Receipt builder (`services/order-service/src/common/receipt.ts`): VAT-inclusive totals, per-line/VAT breakdown, sequential `RCT-<id>`, payments tendered/applied/change, flags `missingBusinessDetails` (name, KRA PIN, VAT number). Print path = admin `window.print()` of HTML.
- **Gap 2.3a (❌):** the employee app **cannot print** — no Bluetooth/ESC-POS code anywhere in `apps/employee`. Owner's flow: employee completes payment **→ app connects to printer → receipt prints**. Missing entirely.
- **Gap 2.3b (❌):** KRA details for the boutique receipt (`RECEIPT_BUSINESS_NAME`, `RECEIPT_KRA_PIN`, `RECEIPT_VAT_NUMBER`, address, phone — read from env in `receiptBusinessFromEnv()`) are not yet set for boutique (or any branch).
- **Gap 2.3c (❌):** no `MPESA` payment method rows yet; receipt prints CASH/MPESA once that lands.

### 2.4 Boutique storefront — ❌ nothing exists
- `apps/web` does not exist; `storefront.enabled` flag OFF; no public API; no cart; no bot protection; no rewards; no M-Pesa online; order pipeline not exposed to the web. Reward signup flow, guest checkout, live size/colour stock — all missing. The design direction ("most convenient site ever") means this is a real build, not a theme.

### 2.5 Employee app — 🔨 core ops built; "fun & interactive" + printing missing
- Built: search, multi-size batch ordering with **collapsed size groups** (overhauled UI — still awaiting 0.1 on-device sign-off), cart/review, cash tender with server-side change calc, offline queue with retry, order history, kiosk mode (locked app, PIN exit), haptics, theme/density/font-scale settings, wholesale/RETAIL modes, `DiscountPanel`, `CashTenderPanel`.
- **Gap 2.5a (❌):** ESC/POS printer integration (see 2.3a) + **charge-completion → print** one-tap flow.
- **Gap 2.5b (❌):** M-Pesa prompt (STK push to customer's phone) — Daraja not implemented; `payments.mpesa_stk` flag OFF.
- **Gap 2.5c (🔨):** "fun and interactive" — currently utilitarian with haptics. Needs a deliberate UX pass (motion, sounds, micro-celebrations, maybe streaks). Polish backlog, cheap once flow is right.

### 2.6 Admin site — 🔨 mixed: operations ✅ / HR-money ❌ / suppliers ❌ / pricing AI ❌
Mini-panels present: AdminShell (nav), InventoryPanel (warehouse/back-store/shelf/packaging/crack-open/receive/transfer/custom split), EmployeesPanel (onboard/transfer/branch roles incl. MANAGER/BRANCH_ADMIN), OrderQueue (pending orders, holds, rejects), DiscountApprovals (review/approve), AuditPanel (read-only day audit: sales, voids, holds, **cash per employee**), ReportsPanel (client-side analytics), KioskPanel (remote lock/unlock devices), LowStockBanner, SystemPanel (SUPER_ADMIN service control), Products & prices UIs.
- **Gap 2.6a — AI retail-price recommendation (❌):** previous pricing-service + AI recommender was **decommissioned 2026-11-19** (nothing called it; anchored to dead tables). A **new** recommendation engine (wholesale → suggested retail, algorithmic, per size group) is required by the vision, plus one-click "apply suggested" and **bulk apply for a product**. Zero code exists today.
- **Gap 2.6b — negotiable retail price with 50% floor (❌):** today `ProductVariant.retailPrice` is the *exact* price (order-service resolves it server-side; employee cannot deviate; discounts are separate, approval-gated). The vision needs a per-sale **price override**: employee enters their price; server validates **≥ 50% of listed retail** (see D1 — owner decision 2026-11-20; anything below the floor requires a clear, recorded admin-side exception); stores override + reason on the line for audit; receipt/audit show both listed and charged price.
- **Gap 2.6c — employee money (❌):** no salary model; no loans/advances; no "products taken on account"; no month-end balance ledger; **negative balances** unrepresented. Nothing exists — not even a sketch (`grep -i loan|salary|advance|borrow|deduction` = 0 hits in source).
- **Gap 2.6d — suppliers (🔨):** receiving records only free-text `supplierRef` + `notes`. No Supplier entity: no name registry, last-supply tracking, price lists, PO/GRN, payment terms, performance. (`supply.purchase_orders` flag exists OFF.)
- **Gap 2.6e — product record fidelity (🔨):** Product has `name, description, category, sizeRunMin/Max, pairing flags`. Missing the owner's list: **art number** (today only `ProductVariant.sku` per size — no product-level art number; decide art-number = SKU prefix), **colour** (only `BoutiqueColorCount` exists — for boutique shelf colour pairs, flag `inventory.colors` OFF; no product-level colour), **design**, **images** (no assets anywhere).
- **Gap 2.6f — admin role unification:** roles exist (`EMPLOYEE/MANAGER/BRANCH_ADMIN/SUPER_ADMIN`); all three admin levels share permissions today — **matches "unify for now"** ✅ (scoping: non-SUPER_ADMIN limited to own branch ✅).
- **Gap 2.6g — returns/exchanges (❌):** see ROADMAP A3. Receipt policy is printed but the flow (search order → reason → restock → exchange same-type) doesn't exist. Owner's policy is **exchange-only** (no refunds ever) — scope accordingly.
- **Gap 2.6h — finance-lite/P&L (❌):** nothing (reports.finance flag OFF). Needed eventually for "calculates at end of month" payroll reconciliation context, but post-launch.

### 2.7 Kiosk & device control — ✅
Kiosk = locked app mode with PIN override (fails closed since 2026-11-19) + remote lock/unlock from admin (KioskPanel) + live exit-attempt logs. Matches "kiosk mode" duty of admin. ✅

### 2.8 Cross-cutting (CI/flags/deploy) — ✅
CI green w/ tests (branch, 3-job); flags discipline (`sales.wholesale_mode` boutique-only; everything else OFF); backfill migration ready; direct-to-branch receiving shipped.

---

## 3. Rollout reality check — boutique first

The vision says **finish 100% → boutique → then Oyugis → Kisii**. The foundation favours it: boutique has the wholesale flag, BoutiqueColorCount schema exists, kiosk, direct receiving, and its shelf locations are provisioned. But "100%" is a lot of build (below). **Owner decision D10 (2026-11-20): everything is 100% complete before boutique go-live — there is no pre/post-launch split and nothing is deferred to hypercare.** Phases A and B below are both hard gates for launch. Recommended order:

**Phase A — Boutique core (gate for launch):**
1. Boutique wholesale leniency (pairing bypass) — Step 2.
2. Product record fidelity + **AI retail recommendation** + 50%-floor price override — Steps 3+1.
3. Employee app: printer integration + M-Pesa STK prompt + "complete sale → STK → print" flow; fun/interactive pass.
4. Receipts: KRA/business details wired for boutique env; pos.receipts ON boutique; employee print path live.
5. Returns/exchanges (exchange-only) — Step 4.
6. Store inventory truthfulness check — boxes/sacks audit panel, counts config screen exists; verify 60/24/36/12 config and movement history UI.
7. Employees: lifecycle (suspend/terminate/password reset, S9) — **minimum to run a boutique crew**; salary ledger (Step 5) can land before or right after launch.

**Phase B — Boutique completeness (also gate for launch — D10):**
8. Boutique storefront shopoasis.ke — apps/web (Next.js): catalogue (size/colour), live stock, guest checkout, optional rewards signup + points, strict bot protection (managed Turnstile + rate limits + WAF), M-Pesa online (Daraja STK + C2B webhook for reconciliation), orders → order-service (`source=WEB`), boutique order management in admin.
9. Rewards program rules (accrual/redemption/expiry) — needs D4 decisions.
10. Salary management + month-end owner report (Steps 5+).
11. Suppliers entity + last supply + price history (Step 6).
12. Finance-lite snapshot: daily takings, monthly cash position — Phase B2 item in roadmap.

**Phase C — roll-out (after boutique is live):** Oyugis → Kisii (data, pilot, flags on per branch), then ERP phases (procurement, finance, HR). Hypercare after launch = monitoring/fixes only; it may NOT carry unfinished scope (D10).

---

## 4. Blueprint — work items in detail

**Step 1 — Retail price override + AI recommendation (✅ DONE 2026-11-20, two commits: server core `ef5b7d6` + UI).**
- Schema: the line already snapshotted the listed price (`OrderItem.retailPrice`); added **`OrderItem.overrideReason`** (nullable, migration `20261120000000_order_item_override_reason`) for the negotiation reason. `listedPrice` as a separate column was deliberately not added (redundant with `retailPrice`). The committed generated Prisma client was hand-patched offline (binaries.prisma.sh unreachable from this workspace): DMMF inlineSchema + runtimeDataModel gained the field; `strings` is index-frozen so `overrideReason` was **appended at the end**; TS declarations cloned (36 property sites + 1 union); verified by replaying the full migration chain on a fresh DB and by the real-PG e2e suite.
- **AI recommendation engine** (`PricingRecommendationService` in inventory-service, `GET /pricing/recommend?wholesalePrice=`): advisory suggested retail from a configurable curve — `config/pricing.json`: ×2.2 (<500), ×1.9 (500–1499), ×1.6 (≥1500), rounded to nearest 50 KES. **Curve is the proposed one, pending owner sign-off** — tune the file, not code. Fail-open to built-in defaults on file errors (advisory only). Gateway proxies the endpoint (SUPER_ADMIN/BRANCH_ADMIN/MANAGER).
- **Admin**: one-tap "✨ Suggest" next to all three retail-price inputs (new product, new size group, size-group price edit) — applies the suggestion; the admin may still type any price (recommendation is a starting point, not a lock). Bulk apply per product: the size-group edit already applies to all sizes in the group (that IS the product-level bulk path for prices).
- **Server floor enforcement (D1)** in `orders.service.createOrder` (RETAIL only): charged > listed → refused; charged < **ceil(listed × 0.50)** → refused with the floor spelled out ("charge at least X, or use an admin-approved discount" — the existing discount-approval flow IS the below-floor admin exception); anything in [floor, listed] is accepted as negotiation and recorded. **WHOLESALE unchanged.** The old server-overwrite of the negotiated price (`selectedPrice := serverPrice`) was removed — the negotiated price now reaches the line, with the listed snapshot beside it.
- **Audit**: structured log event `price.override` per negotiated line (orderId, branchId, employeeId, variantId, listedPrice, chargedPrice, delta, reason) + `price.below_floor` / `price.above_list` refusals. Below-floor sales cannot be created at all, so there is nothing to bypass audit.
- **Employee app**: RETAIL edit panel gains "Negotiated price" + optional reason inputs with inline floor validation (client-side floor hint; server re-validates). Save blocked below floor; review/submit paths unchanged.
- **Flags**: none added. Floor is an unconditional server invariant (not a feature); the recommendation is advisory and always available to admin roles. (The proposed `pricing.ai_recommended` / `pricing.override_floor` flags were dropped as unnecessary complexity.)
- Tests: order-service unit 118/118 (in-floor negotiation accepted & stored, below-floor refused, above-list refused, WHOLESALE mismatch refused, audit event asserted) + real-PG e2e 6/6; inventory-service 26/26 (pricing curve specs); gateway tsc clean; admin `next build` green; employee tsc — only the 2 known pre-existing index.tsx errors.

**Step 2 — Boutique wholesale leniency. ✅ DONE 2026-11-20 (flag-based, not BranchConfig).**
- Config: flag `sales.boutique_wholesale_free_pairing` in `config/features.json` (default OFF; boutique ON; kisii/oyugis absent = OFF). No schema migration needed — deliberately implemented as a feature flag (runtime-flippable, fail-closed, consistent with the rest of the flag system) instead of the proposed `BranchConfig` table.
- Inventory-service gained its own small flag module (`src/features/`) mirroring the api-gateway loader (env `FEATURES_FILE`, default `../../config/features.json`, 30s cache, fail-closed to ALL_OFF). Dockerfile now COPYs `config/` and compose mounts `../../config:/app/config:ro` (same pattern as the gateway).
- Enforce in `pairing.service.validateWholesaleBasket`: resolve branch (param, else via shelf-location lookup); when flag ON → bypass the pairing rule for **all size groups** (variant/product sanity checks still run) and return `{valid:true}` + warning. Order-service revalidation passes `branchId`, so the server answer is identical. Retail untouched. Stock availability is still checked separately by order-service (`checkAvailability`), so the bypass never oversells.
- Employee app: no change needed — it already surfaces pairing warnings inline; boutique sees the "bypassed" warning instead of errors.
- Tests: inventory-service unit (boutique bypass, wrong-product rejection, kisii/oyugis enforced) + real-Postgres e2e (`test/pairing-boutique.e2e-spec.ts`) + flag-resolution unit tests. 19/19 unit + 19/19 e2e green.
- Follow-up (optional): admin UI badge/toggle for the flag; hide "free pairing" hint until web/employee UX pass.

**Step 3 — Product record fidelity. ✅ DONE 2026-11-20 (data layer + admin; receipt/storefront read the fields in Steps 4/7).**
- Schema/migration: `Product.artNumber` (text, **UNIQUE**), `Product.design`, `Product.colours`, `Product.images` (all nullable) — migration `20261120010000_product_art_number_design_colours_images`. Colours and images are comma-separated text for now (first image = primary); they get promoted to proper tables with the storefront work (Step 7). **Colour management UI deliberately deferred** until that promotion — comma-separated entry is the interim contract.
- **Art number semantics (D3):** the company-issued product-level number (e.g. `TN 190`), unique per product. **SKU is unchanged** — internal per-variant fcode used to track shop inventory.
- The committed generated Prisma client was hand-patched offline again (binaries.prisma.sh unreachable): `inlineSchema` (incl. `@unique`), `runtimeDataModel`, ScalarFieldEnum in index.js/edge.js/index-browser.js, `strings` appended (index-frozen), TS declarations cloned + `AtLeast` unique-arg union extended with artNumber. Verified by: full fresh migration-chain replay (only the known cosmetic `uuid-ossp` error), live unique-lookup/CRUD roundtrip, inventory-service unit 26/26, new real-PG e2e `product-fidelity.e2e-spec.ts` 7/7 (e2e total 26/26), gateway unaffected (pass-through proxy), admin `next build` green.
- Service: `createProduct`/`updateProduct` accept `artNumber, design, colours, images` (trimmed; empty string → NULL so the unique index never sees `''`). Duplicate art number → `ConflictException` naming the owner (HTTP 409); keeping your own art number on update is allowed; clearing works with `''` or `null`.
- **Admin**: new-product form gains artNumber/design/colours/images inputs; inline Edit gains a "Product details" panel (same four fields + description textarea); the art number shows as a mono badge next to the product name in the list. Save persists everything.
- **Not in this step:** art number on receipts (order lines carry `productSku` = variant fcode; the receipt renderer is rebuilt with the Step 4 ESC/POS work) and storefront display (Step 7). Employees can't edit product records — admin only.

**Step 4 — Employee app: printer + M-Pesa + print-after-payment.**
- Printer: ESC/POS over Bluetooth (e.g. `react-native-thermal-receipt-printer` or Web-Serial-free native module); receipt payload = server receipt (already VAT-compliant) rendered to ESC/POS; settings: pair printer per device; fail gracefully ("printer not connected — ask admin to print from the office").
- M-Pesa: Daraja STK push initiated from the app for the outstanding balance (S10 design exists in roadmap; build STK + C2B reconciler + idempotent callbacks into order-service or new `payments` module; `payments.mpesa_stk` then `payments.mpesa_c2b` flags; sandbox → prod after KRA/safeties).
- Flow: employee taps **Take payment** → choose CASH or SEND M-Pesa prompt → on payment confirmed (or cash recorded) → **Print receipt** button (auto-opens print dialog on this flow). Fun/interactive pass: success animation + haptics + sound, keyboard-friendlier numpad.
- Effort: L (hardware test needed — owner supplies printer).

**Step 5 — Salary & employee money ledger (admin "heartbeat" minipanel).**
- Schema (new migration, or `employee-service` DB — decide): `EmployeeAccount` (employeeId, branchId, currency=KES), `EmployeeLedgerEntry` (type: `SALARY` | `LOAN_ADVANCE` | `PRODUCT_TAKE` | `DEDUCTION` | `ADJUSTMENT`, amount (+/-), note, relatedProductId/orderId/movementId nullable, occurredAt, recordedBy). Balance = SUM(entries); negative allowed by design.
- Month-end: admin → per employee: salary accrual record, ledger sum, net payable or net owed (negative) — printable statement; owner signs off; post to next month.
- Admin UI: per-employee minipanel inside EmployeesPanel (balance badge red/green, ledger table, add loan/purchase/deduction quick actions); products taken link product search → staff purchase not on sale orders (a `STAFF` order type or direct ledger entry w/ product ref; decide D6).
- No interest/loans-with-terms unless owner wants (D5). Flag: `employees.salary` (new), ON when ready.
- Effort: L.

**Step 6 — Suppliers.**
- Schema: `Supplier` (name, contact, payment terms, leadTimeDays, notes) + `SupplierProduct` (price list, last quoted) + `SupplyRecord` (or reuse `Shipment` models: wire them — supplierId, receivedAt, unitType, unitsReceived, pairsTotal, invoiceRef) + `lastSupplyAt` on supplier view.
- Admin: Suppliers minipanel (list/search/add/edit, price history, last delivery); receiving forms link a Supplier (replace free-text `supplierRef` with dropdown + keep raw ref). Effort: M.

**Step 7 — Storefront `shopoasis.ke` (apps/web).**
- New Next.js app (React 19, same monorepo); pages: Home, Category/Listing, Product detail (**size + colour selection**, live stock by size from boutique branch first), Cart, **Guest checkout** (M-Pesa STK + C2B; optional **Create account / earn points** at confirmation — never before order), Order tracking (link w/ code), Account (orders, points balance).
- API gateway additions: public read endpoints (catalog, size/colour availability — rate-limited), `POST /public/orders` (creates order `source=WEB`, same stock reservation + pairing bypass RETAIL semantics — web is RETAIL customer), and idempotent KCB Buni payment handling. STK callbacks are unsigned; signed IPNs use the existing KCB RSA verifier. A real sandbox round-trip and the owner's callback-trust decision remain prerequisites.
- **Bot protection**: managed Turnstile/hCaptcha on checkout + strict rate limits (per IP/session on catalog writes & checkout), WAF rules (Cloudflare recommended — D7), captcha score on signup, order velocity limits, SMS one-code at payment time optional later.
- **Rewards** (D4): online-only initially; optional phone-linked wallet, never require signup to order. Earn 1 point per KES 20 spent; initially 1 point = KES 1, with an admin-configurable redemption cap initially 30% of cart. Points expire after 180 days of inactivity. Every fifth purchase or order over KES 2,000 unlocks a mystery reward. Proposed additional mechanisms include double-point happy hours, VIP tiers based on 90-day spend, and SMS/WhatsApp reminders seven days before expiry. Reward inventory/probabilities, tier thresholds, inactivity definition and notification provider require decisions; do not hard-code examples as approved rules. Verify phone ownership before wallet access or redemption.
- **Fulfilment decision:** boutique stock initially; pickup and delivery independently switchable. Checkout selects a delivery method (bus/shuttle parcel desk, courier door/branch network, local rider, or store pickup), then an available channel and its served destination branch/town. Price from the cart's trusted total weight or bulky-item classification using the selected channel and destination's configured rate tier; show delivery and the full total before payment. Collect recipient name, Kenyan phone, pickup branch/town and optional address/landmark. Store channels, served branches and rate tiers in the database with admin management; do not treat example carrier names or tariffs as confirmed coverage. Packaging/handling buffer is optional and its policy remains to be decided. Never accept a delivery order without a valid server-calculated fee. After checkout, staff record waybill, actual courier cost and dispatch status (pending drop-off, in transit, ready for pickup, collected) separately from the customer's channel selection. Account for carrier restrictions for fragile, high-value or prohibited goods. Loyalty redemption cap applies to product subtotal only, never shipping. Offer WhatsApp ordering/contact and a chatbot for navigation; number and implementation remain to be specified. The storefront should be beautiful, cool and transparent.
- Hosting decision: deploy the storefront to Vercel for `shopoasis.ke`; the existing VPS hosts the backend. Keep payment secrets on the backend, not in browser-exposed Vercel variables.
- Owner wants admin-controlled switches for catalogue-only browsing, boutique pickup and delivery rather than a permanent fulfilment choice. Boutique admins can persist these preferences; catalogue and quote require both the preference and the separate `storefront.enabled` safety flag. Pickup and delivery preferences do not enable ordering: server-enforced checkout capability gates and public ordering flows remain to be built and tested. The delivery settings panel also manages carrier channels, destinations and rate tiers; those toggles do not enable checkout. Enter verified coverage and fees before launch.
- Effort: XL. Needs design pass first (mock 2-3 screens) — align with "most convenient site ever".

**Step 8 — Exchanges (exchange-only returns).** ✅ DONE 2026-11-22 (server + employee-app UI).
Implemented: order lookup → select lines + replacement goods → parity check (replacement value ≤ exchange credit at the price actually paid; anything above the credit must be a new sale) → restock returned pairs (`RETURN` movements, server-resolved SHELF location via internal `POST /movements/restock`) → **zero-value replacement order** (`exchangeOfOrderId` → original, auto-completed same-action, no payment, `EXCHANGE_COMPLETED_REASON` trail) → replacement stock moved out via reservations completed immediately. Exchanged quantities tracked per line (`exchangedQuantity`, remaining-aware); two exchanges per original line possible until exhausted. Exchange UI: employee app (Exchange screen from Order history, COMPLETED/APPROVED sales only). No threshold/admin gate by owner decision — auto-completes like a cash sale. No refund tender type anywhere. Flag: employee-app exchange flow on completed sales. Effort actual: L.

**Step 9 — Employee lifecycle (S9).** suspend/terminate/password-reset/edit role/branch reassign (cron removes sessions); flag `employees.lifecycle`. Effort: S/M.

**Step 10 — Ops hardening for go-live:** boutique env (`RECEIPT_*`), alerting on failed STK callbacks, daily reconciliation report (audit + M-Pesa statements), stock count before launch, staff training session, signage for receipt exchange policy (defect/fit only), 2-week hypercare, then oyugis → kisii.

---

## 5. Decisions the owner must make (blocking where noted)

- **D1 — the floor. ✅ ANSWERED 2026-11-20: 50%.** Charged price may not go below **50% of the listed retail** (e.g. 2200 → floor 1100) without a **clear admin-side exception** (recorded: who approved it, why, how far below). Everything at or above 50% is negotiable employee→customer, no approval. Supersedes the 70% proposal.
- **D2 — boutique wholesale. ✅ ANSWERED 2026-11-20: pairing OFF entirely.** Any size-run combination at boutique wholesale; no volume thresholds, no exceptions per group. Kisii/Oyugis keep the full rule + leniency. (Supersedes "very lenient".) Implemented 2026-11-20 — see Step 2.
- **D3 — art number. ✅ ANSWERED 2026-11-20:** the art number is the **company-issued number** (e.g. `TN 190`) — a **product-level** attribute. **SKU stays as the internal fcode** identifying a specific sellable variant, used to track inventory in the shops. Add `Product.artNumber` (unique); do NOT rename SKU anywhere; SKU semantics = internal variant fcode. (Step 3.)
- **D4 — rewards.** Signup UX (optional at checkout), accrual rate (KES/pt), redemption value, expiry, points in-store too (employee app) or web-only? (Step 7.)
- **D5 — salary ledger.** Entries allowed, deduction order at month-end, whether loans carry interest, what "products taken" counts as (cost price vs retail — recommend cost), payslip delivery (paper/SMS/app). (Step 5.)
- **D6 — staff purchases.** Via a `STAFF` order type in the same pipeline (reuses pairing/stock) or a direct ledger entry? (Recommend `STAFF` order — stock truth stays correct.)
- **D7 — storefront hosting & bot protection.** Cloudflare (WAF + Turnstile) vs hCaptcha+vercel-only? Domain/DNS control (shopoasis.ke A record currently points to VPS?).
- **D8 — printer. ✅ ANSWERED 2026-11-20: 80mm Bluetooth ESC/POS.** Build the print path for 80mm ESC/POS Bluetooth (model TBD — driver stays model-agnostic). (Step 5.)
- **D9 — M-Pesa. ✅ DECIDED 2026-11-22: KCB Paybill via KCB Buni.** Shared Paybill **522522**, funds routed by the Oasis KCB account number (`KCB_ACCOUNT_NUMBER`), invoice/account reference `<account>-OAS-<8 hex>` (≤20 chars). 2026-11-22: integration reworked from Safaricom Daraja to KCB Buni (`mm/api/request/1.0.0/stkpush`, OAuth at `/token`, shared shortcode flow). STK flow built end-to-end (order-service payments module, gateway routes incl. public Daraja-style callback at `/api/payments/mpesa/callback` and public IPN endpoint at `/api/payments/kcb/ipn` to register in the Buni dashboard, employee-app `MpesaTenderPanel` behind flag `payments.mpesa_stk` (OFF), e2e with mocked Buni on real Postgres). **Callback cryptography (verified against Buni's OpenAPI-derived SDK, 2026-11-22):** the **STK `callbackUrl` is UNSIGNED** — it receives a Daraja-shaped STK result with no `Signature` header, so RSA verification does NOT apply there. Protection = capability token: when `KCB_STK_CALLBACK_TOKEN` is set, initiation appends `?token=<secret>` to the registered callbackUrl and the route rejects anything without it; otherwise the callback is recorded in *tolerant* mode (loud `mpesa.callback_unverified` logging for statement reconciliation) or refused entirely in *strict* mode (`KCB_CALLBACK_STRICT=true` — sale stays PENDING for admin reconciliation). The **IPN route IS signed**: RSA-SHA256 over the raw body, base64, `Signature` header, verified against the PEM KCB issues (`KCB_IPN_PUBLIC_KEY`); without the PEM IPNs are logged but not verified, and the log says so. IPN kinds: `till` (ack echoes header.messageID/originatorConversationID), `account` (`{transactionID, statusCode, statusMessage}`), `validation` (the one unsigned route — we refuse it: zero would let arbitrary debits through). Gateway relays the IPN **raw bytes** (`rawBody: true`, axios `transformRequest` pass-through) so the signature verifies byte-for-byte. STK push also requires `routeCode` (assigned per integration — put it in `KCB_ROUTE_CODE`), `operation` (default `STKPush`) and a per-call `messageId`; Buni answers with two verdicts — `header.statusCode` and `response.ResponseCode` — both must be zero. Sandbox base `https://uat.buni.kcbgroup.com`; production endpoint supplied per integration (not yet confirmed). **Secrets live only in the box's untracked `.env`** — the sandbox consumer key/secret the owner shared in chat must be rotated (they are in conversation history); same applies to the PEM and callback token, which we will never commit. Still needed from owner: confirm Buni app ownership + production credentials, IPN inbox claim and reconciliation implementation, whether receipts must show the M-Pesa reference, and enable `payments.mpesa_stk` per branch at pilot time. Still needed from owner: the paybill number, account-reference convention, who owns the Daraja app, production keys/certificates, and whether receipts must show the M-Pesa reference. STK push via Daraja; C2B/validation webhook for reconciliation. (Step 5.)
- **D10 — bundle scope. ✅ ANSWERED 2026-11-20: everything, 100%, BEFORE boutique go-live.** No pre/post-launch split; salary ledger, suppliers, storefront, exchanges — all hard gates for launch. Hypercare = post-launch monitoring/fixes only, never unfinished scope.
- **D11 — exchanges. ✅ ANSWERED 2026-11-20: exchange only — NEVER a refund, even for defects.** No cash/M-Pesa refund path in the system at all. Defective/ill-fitting goods get a same-type exchange (receipt + same condition rules). (Step 8.)
- **D12 — storefront fulfilment.** Web orders fulfil from **boutique shelf** (recommend) — what about Oyugis/Kisii stock? Pickup at boutique vs delivery (Nairobi only at first?)?

---

## 6. What we already have that most shops don't

Server-enforced wholesale pairing with leniency; append-only movements with `performedBy` everywhere; cash tender with serializable transactions (race-tested e2e); server-resolved prices (client never trusted); branch-scoped authorization at the gateway; feature flags per branch; VAT-inclusive receipts with KRA fields; CI with real-Postgres concurrency tests; the whole receiving → crack-open → shelf chain. The gaps are all **product-scope** gaps (storefront, HR-money, suppliers, pricing-AI), not architecture debt — the foundation is launch-worthy.

**Status 2026-11-20:** D1 (50% floor), D2 (pairing fully off), D10 (all-or-nothing before launch) answered and implemented. **Step 1** (negotiable retail + 50% floor + AI recommendation) done and pushed — `ef5b7d6` (server core) + `0f6cc7f` (UI + blueprint). **Step 2** (boutique wholesale pairing bypass) done and pushed — `0399cdd` + `86d3d6f`. **Step 3** (product record fidelity: art number / design / colours / images) done and pushed — see Step 3 write-up above. **Next:** Step 4 (receipts + 80mm BT printer + M-Pesa STK), then Steps 5/8/9 (salary ledger, exchange-only returns, employees lifecycle) and Steps 6/7 (suppliers, storefront). Storefront and salary ledger are also pre-launch gates (D10), not post-launch.
