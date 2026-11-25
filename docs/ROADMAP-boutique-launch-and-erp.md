# OASIS Platform — Roadmap: Boutique Launch → All-round ERP

**Branch context:** `arena/7f795471-oasis-platform` · **Date created:** 2026-11-19
**Companion docs:** `CONTEXT.md` (architecture + operational truth — read that first), `config/features.json` (the feature-flag map this roadmap drives), **`docs/BLUEPRINT-boutique-vision.md` (the owner's full vision mapped to the code — decisions D1–D12, work items Steps 1–10 — read this for the target system; this roadmap is the execution ledger)**

This roadmap turns the current state of the platform into the two goals in order:

- **Phase A — Boutique launch-ready point of sale**: finish, test and flip the switches so the boutique trades real customer sales every day.
- **Phases B & C — All-round ERP**: procurement → finance → CRM → HR → storefront, built on the point-of-sale revenue engine.

**Business model (owner-confirmed 2026-11-19):** the business is small and **customer-only (B2C)**. Two kinds of staff exist: **employees** (Oasis Staff app — serve customers, take orders, record cash tenders) and **admins** (admin website). Admins are split into **manager / branch admin / super admin**, which today all carry the same roles (single small business; only non-SUPER_ADMIN branch scoping differs). There is **no physical till, no cash drawer and no cashier role** — sales happen at the point of sale in the employee app; older code/docs that said "the till" meant exactly that, never a register at a counter. "Kiosk" is a locked app mode on a staff device, not self-service hardware. Do not build role-differentiated admin features or B2B flows until the owner asks. See `CONTEXT.md` → Business model.

Every item lists **where things stand today** (verified against the code) and **done-when** criteria. Status keys:

- ✅ **Done** — built and verified
- 🟡 **Built, not live** — code exists, flag OFF and/or untested in production
- 🔨 **Partial** — something exists, real gaps remain
- ❌ **Not started** — nothing meaningful in the repo
- ⏸️ **Deferred by owner decision** — deliberate, revisit later

---

## 0. Ground rules

1. **Flags gate every launch.** `config/features.json` — "Keep every feature OFF until its boutique step is finished and tested." Ship → pilot → flip flag → monitor. No big-bang go-lives.
2. **The point of sale is the source of truth for money.** Sales complete in the employee app when payment is recorded; exceptions (voids, manual approvals, discount reviews) are what admin reviews. Any new sales feature must preserve: server-side price resolution, serializable stock transactions, branch scoping, and the "refuse, don't silently charge" pattern.
3. **Build shop-specific, integrate commodity.** Accounting, payroll, eTIMS, SMS are commodity — integrate where a solid Kenyan/mature vendor exists. Build inventory, POS, pricing, pairing, kiosk in-house.
4. **Update this file as you go.** Tick items, date them, and note production verification. `CONTEXT.md` should stay the "what is true right now" source; this file is the "what happens next and why" source.
5. **Before any go-live:** on-device confirmation (employee app), Oyugis + Boutique product/pricing data, backend deploy green, flags rolled in one branch at a time.

---

## Phase 0 — Boutique foundation hardening (do first, small, boring)

| # | Item | Status | Done when |
|---|------|--------|-----------|
| 0.1 | **On-device verification of employee app overhaul** (multi-size batch ordering, theme, stuck-UI fix) | 🟡 human | Runbook: `docs/PHASE0-human-runbook.md` §0.1 — itemized checklist (boot, offline queue, collapsed size groups incl. two-group batch order → variant-correct cart, stock dots, theme/density persistence, no stuck spinners). Needs a staff Android device (this *is* the point of sale — no till hardware exists) + a test employee account + one admin account; the tester signs off |
| 0.2 | **Oyugis and Boutique branch setup** — products, size groups, wholesale + retail prices, stock | 🟡 human (after prod `migrate.sh` applies the 0.4 backfill) | Runbook: `docs/PHASE0-human-runbook.md` §0.2 — per branch: products + size groups + BOTH prices + packaging units; opening stock via warehouse receive **or** deliver-direct-to-branch (0.3) + crack-open (custom split for lopsided sacks); employees/roles; flags unchanged; end-to-end acceptance per branch (retail + wholesale) |
| 0.3 | **Direct-to-shelf receiving + per-size split override** | ✅ 2026-11-19 | `receive` accepts `destinationBranchId` ("Deliver to" select in both admin receive forms; non-SUPER_ADMIN locked to own branch at the gateway). Direct deliveries land in the branch BACK_STORE (never auto-created — missing = hard 400), then crack-open to the shelf. Crack-open accepts `sizeBreakdown` (exact per-size pairs; server validates membership, integers ≥ 0, and sum == unpacked pairs — else 400, nothing written). Admin: crack panel has a "Custom size split" toggle with per-size inputs, even-split autofill and a running total; Confirm gates on a valid split. Movements carry `performedBy` from the JWT. Covered by `test/receive-and-crack.e2e-spec.ts` (7 tests, real Postgres) |
| 0.4 | **Shelf auto-provisioning for pre-existing size groups** | ✅ *backfill migration written & verified 2026-11-19; prod applies on next `./scripts/migrate.sh` (or direct psql)* | `packages/prisma-inventory/migrations/20261119000000_backfill_shelf_stock_rows/migration.sql` — INSERT … SELECT zero-count ShelfStock rows for every (SHELF stock_location × product_variant) missing one; `ON CONFLICT ON CONSTRAINT shelf_stock_location_variant_key DO NOTHING`; verified on a scratch DB: 0 → 2 rows (2 SHELF branches, BACK_STORE excluded), re-run inserts nothing. NOTE: this also closes the gap for DEFAULT variants, not only size groups |
| 0.5 | **Repo hygiene**: untracked the 9 `apps/employee/build-*.apk` (files kept on disk; **history purge NOT done** — needs a coordinated filter-repo decision if the repo was ever shared); deleted orphaned packages (`contracts`, `events`, `types`) + Dockerfile/`tsconfig.base.json` refs; **pricing-service DECISION: decommission** — code, gateway routes+proxy, compose service, prisma-pricing, observability, flag `pricing.legacy_service` all removed 2026-11-19 (nothing in any app called it; AI-recommendation was anchored to the dead price tables). `oasis_pricing` prod DB left untouched | ✅ *mostly* — history purge remains a git-surgery decision | `git ls-files "*.apk"` empty; `tsc` clean; all tests pass |
| 0.6 | **CI actually runs tests.** CI previously = typecheck + admin build only | ✅ 2026-11-19 | `ci.yml` now has `unit-tests` (all services, `passWithNoTests` so empty suites don't fail) and `e2e-tests` (postgres:16 service; committed migration SQL applied via psql; runs the two real-Postgres concurrency suites) both gating PRs. **Verified locally**: 163 unit tests pass; e2e 8/8 inventory + 6/6 order against a real Postgres 16. Also: `services/test/start-test-postgres.py` spins a disposable local Postgres for e2e (pgserver + uuid-ossp shim) |
| 0.7 | **Rotate kiosk override PIN** away from `1234` | 🟡 human (in-repo fail-closed landed 2026-11-19) | `CalculatorScreen` now ships the kiosk unlock DISABLED when built without `EXPO_PUBLIC_KIOSK_PIN` (1234 dev-only); runbook `docs/PHASE0-human-runbook.md` §0.7 — create the EAS production env var (or local release build), rebuild APK, verify old PIN rejected; all on-disk APKs are pre-fix (1234) and must be replaced |
| 0.8 | **Commit / push / deploy sync** | 🟡 user decision | Re-measured 2026-11-19: `origin/main` == local `main` == `b050556`; session branch is +1 (`e0f8b91`) + uncommitted Phase 0 work. VPS still at 2026-07-21 state. Runbook `docs/PHASE0-human-runbook.md` §0.8 — push branch (needs explicit OK), merge to main decision, VPS git-bundle + `migrate.sh` + restart, Vercel deploy decision |

---

## Phase A — Boutique launch-ready point of sale

Target: boutique trades real customer sales daily, with the payment methods it needs, every exception handled, and every report the owner needs to close the day. **Done = boutique owner signs off + 2 weeks stable trading + all `pos.*` flags that ship are ON for boutique only.**

There is no till hardware to buy or install — the point of sale is the Oasis Staff app on staff devices. “POS” in this document always means that.

### A1. Discounts — finish and enable 🟡
Built: `order_discounts` table, branch thresholds + `reviewAfter`, gateway routes (`@RequireFeature('pos.discounts')`), admin `DiscountApprovals.tsx`, employee `DiscountPanel.tsx`, review-after flow for employees (apply now, admin reviews) vs. decide-before-apply.
Remaining: set real thresholds per branch (0% default = every discount needs approval), boutique pilot with `reviewAfter=true` (apply-at-once, manager reviews), employee training, flag `pos.discounts` ON for boutique only.
**Done when:** a full day of boutique discounted sales reconciles in the audit panel with zero unreviewed items past 24h.

### A2. Receipts — printing at the point of sale + business details 🟡
Built: server receipt builder (`services/order-service/src/common/receipt.ts`) with VAT line, tender/change, barcode number; admin prints via pop-up `window.print()` (`apps/admin/src/components/ReceiptPrint.ts`). **Employee app cannot print.**
Remaining:
- Print path at the point of sale (e.g. a Bluetooth/network thermal printer the employee's Android opens, or a print-server URL; or boutique policy = print from admin after the sale — decide explicitly with the owner).
- Confirm boutique business details are complete (name, **KRA PIN, VAT number**, address, phone) — receipt builder already flags `missingBusinessDetails`; wire env so boutique receipts are compliant.
- Decide digital receipt: SMS (Phase B4) or explicit "not at launch" — note on the receipt policy block.
- Flag `pos.receipts` ON for boutique only after the above.
**Done when:** every boutique sale produces a compliant printed receipt with correct VAT and the employee who served.

### A3. Returns, exchanges and refunds (S7) ❌ — biggest POS gap
Exists: `MovementType.RETURN` in schema; approvals service refuses voids once cash taken; receipts print NO REFUNDS. Nothing else.
Build:
- Schema (new migration): `Return`/`CreditNote` or reuse order with negative lines + `RETURN` movements; refund recorded as an `OrderPayment` of kind `REFUND` (PaymentMethod enum needs `REFUND` or separate table).
- Employee app flow (the point of sale): scan/search a receipt/order → select lines → reason (defective / wrong size / fit) → restock to shelf (`RETURN` movement) → cash refund tender or exchange (new sale with credit note applied).
- Wholesale stays NO-RETURN policy; retail follows the printed policy (defect/fit only).
- Admin: refund approvals above threshold (reuse discount-threshold pattern), audit visibility.
- Gateway + feature flag `pos.returns` ON for boutique only.
**Done when:** defective-size exchange at the boutique restocks correctly, refunds reconcile in the daily audit/cash-tender report, and a rejected refund leaves stock untouched.

### A4. Shift / cash-drawer / Z-report (S11) — REMOVED from plan
Owner-corrected (2026-11-19): the business has **no physical till, cash drawer, float or drop safe** — employees take sales on staff devices at the point of sale; there is nothing to cash-count at close. A shift/float model solves a problem this business does not have.
- `getAudit()` still computes cash tendered per employee for a window and admin AuditPanel remains a read-only review — that is the daily control a shop without a drawer needs.
- Flag `pos.z_report` stays OFF and is marked NOT APPLICABLE in `config/features.json`; do not enable it, and revisit only if the business ever adopts a drawer.
- Nothing was built for the old S11 design — nothing to remove.

### A5. Multi-tender (S4) 🟡
Exists: cash tender w/ change (`cash-tender.ts`), payments recorded (`order_payments` S4 migration), `pos.multi_tender` flag. **Card + split tender unbuilt.**
In Kenya the realistic set is: **cash + M-Pesa (A6) + split**. Physical card POS terminal is optional (bank-issued, works standalone) — treat "card" as *recorded as paid by card*, tendered outside the app, unless a card SDK is on the table.
Build: `PaymentMethod` enum add `MPESA`, `CARD`, `SPLIT` handling across record-payment, balance logic (already sum-based), receipt printing (methods list already supports several payments per order), employee app UI (`CashTenderPanel` extension), `pos.multi_tender` flag.
**Done when:** a sale split cash + M-Pesa completes, balances, and prints correctly.

### A6. M-Pesa Daraja (S10) 🟡 (plumbing built 2026-11-22; KCB Buni selected; sandbox pilot pending)
Built 2026-11-22 (branch `arena/7f795471-oasis-platform`), provider **KCB Buni** (D9, 2026-11-22): shared Paybill 522522, routing by Oasis KCB account number; invoice reference `<account>-OAS-<8hex>`. `PaymentMethod` gains `MPESA`; Order gains live-STK columns (`mpesaPhone`, `mpesaMerchantRequestId`, `mpesaCheckoutRequestId` @unique, `mpesaStkStatus`, `mpesaStkResultCode`, `mpesaStkResultDesc`) — migration `20261122000000_order_mpesa_stk`, applied to the test DB only so far. order-service `payments` module: initiate STK push (`/mm/api/request/1.0.0/stkpush`, OAuth via `/token`, shared shortcode flow, one live prompt per sale, balance-only, branch-scoped, compare-and-set persist) + public Buni callback (`/api/payments/mpesa/callback`). **Buni has no documented STK status-query endpoint** — callbacks are recorded in tolerant mode (loud `mpesa.callback_unverified` log for statement reconciliation) unless `KCB_CALLBACK_STRICT=true`, which leaves sales PENDING until an admin reconciles. Callbacks are idempotent; M-Pesa never pays out change (over-balance excess logged for manual reconciliation). Gateway: `POST /orders/:orderId/payments/mpesa` (JWT + `RequireFeature('payments.mpesa_stk')` + FeatureGuard, OFF) + `@Public() POST /payments/mpesa/callback` + `@Public() POST /api/payments/kcb/ipn` (IPN, log-only until owner decides IPN semantics). Employee app: `MpesaTenderPanel` below the cash panel — phone input, prompt dispatch, polls the order (2 min give-up), fail-closed on the flag. Env: all `KCB_*` optional; order-service boots without them; routes 503 naming the missing vars. Tested: e2e on real Postgres with mocked Buni (initiate/branch-guard/already-paid/in-flight/duplicate-callback/1032-cancel/strict-vs-tolerant callback/over-balance/IPN ack), unit suite green. Signed/unsigned split wired 2026-11-22: IPN = RSA-SHA256 over raw body, `Signature` header, `KCB_IPN_PUBLIC_KEY` (till/account/validation kinds, kind-correct acks, validation refused); STK callback = unsigned by design, capability-token gate via `KCB_STK_CALLBACK_TOKEN` (initiation registers the callback with `?token=`), tolerant/strict recording per `KCB_CALLBACK_STRICT`. STK push sends `routeCode`/`operation`/`messageId` headers (routeCode from your Buni pack) and treats `header.statusCode` AND `response.ResponseCode` as two independent verdicts (both must be 0); `transactionDescription` capped at Buni's 13-char limit. **NOT sandbox-tested against real Buni yet.** Remaining D9 items: rotate the consumer secret shared in chat, confirm production credentials + Buni app ownership, IPN semantics, receipt reference question, enable `payments.mpesa_stk` per branch at pilot.
Original plan (sandbox → prod):
- Daraja app: consumer key/secret, shortcode (Safaricom's “Till number” / Buy Goods, or Paybill), passkey; STK Push for the customer-present-at-sale case; C2B confirmation URL as reconciliation webhook for paybill customers.
- New payments module in order-service (or notification-adjacent): initiate STK → poll/webhook result → on success insert `OrderPayment{method: MPESA}` → complete reservation → print.
- Idempotency (duplicate callbacks), timeout handling, sandbox test suite, feature flag `payments.mpesa_stk` then `payments.mpesa_c2b`.
- Reconcile against Safaricom statements weekly (until B2/finance exists).
**Done when:** a boutique sale is paid by M-Pesa in the employee app and the receipt prints with zero manual steps, sandbox-tested, then piloted.

### A7. Employee lifecycle (S9) — minimum for launch ❌/🟡
Exists: create/onboard, branch assignments, kiosk PIN. No edit/suspend/terminate/password reset.
Build: suspend (blocks login, keeps history), terminate (revokes sessions, archives), password/PIN reset, role edit, branch reassignment already works on refresh (fixed 2026-07-21). Flag `employees.lifecycle`.
**Done when:** a boutique employee can be hired, suspended (e.g. after a payment dispute), and reinstated/terminated without touching the DB.

### A8. Cost price, COGS and adjustments (S8) ❌/🟡
Exists: `BoutiqueColorCount` model; `DAMAGE`/`ADJUSTMENT` movement types; low-stock thresholds. No cost price anywhere.
Build:
- `ProductVariant.costPrice` (migration) + admin entry (per size group, or default per product w/ override) + receipt/margin reporting uses it.
- Admin adjustments UI: damage/loss/found/correction with reason + approval above threshold; writes `ADJUSTMENT`/`DAMAGE` movements.
- Color counts wired to UI if boutique sells color variants (flag `inventory.colors`).
- Flags `inventory.cogs`, `inventory.adjustments`.
**Done when:** boutique margin report shows real COGS/gross margin per product; a damaged pair is written off through the app with an audit trail.

### A9. eTIMS (S12) ⏸️ — deferred by owner, but prep must start
Not launch-blocking (owner decision: OFF at launch). Prep now: KRA onboarding (eTIMS sandbox credentials), review options (direct TIMS integration vs middleware, e.g. a Kenyan eTIMS provider), map receipt → eTIMS invoice (receipt numbering, KRA PIN, VAT breakdown already present). Enable only after sandbox tests pass + KRA signs off.

### A10. SMS notifications (S13) 🟡→❌
Exists: inert `notification-service` (logger.warn stubs, zero callers). Build: wire Africa's Talking (or Twilio) behind `notifications.sms`; send receipt-on-sale SMS when customer opts in (needs SMS number capture at the point of sale — tie to Phase B3 customer record or anonymous per-sale number); fulfillment alerts later.

### A11. Boutique go-live sequence
1. Phase 0 + A1–A8 done and tested on staging/local backend with a real APK.
2. 2-week Kisii pilot of each flipped flag (one flag at a time).
3. Boutique data load + dry run (dummy stocks, end-to-end day-in-the-life script).
4. Boutique owner + staff sign-off; flags ON for boutique; Kisii unaffected.
5. Daily reconciliation for 2 weeks (audit panel + M-Pesa statements); then declare boutique launch-ready.

**Launch exit checklist:** cash + M-Pesa + split work · receipts compliant, printed at the point of sale or from admin · returns/exchanges restock + refund · discounts controlled · suspended-employee flow works · Oyugis + Boutique data loaded · CI green with tests · flags documented in `config/features.json` with boutique-only branch overrides removed to `true` where shipped.

---

## Phase B — ERP core (post-launch, funded by boutique trading)

### B1. Procurement & supply (Phase 5) ❌
Today: free-text `supplierRef`, receive into warehouse only, dead `Shipment`/`ShipmentLine` schema (no code), no PO/GRN/stocktake. This is the next biggest operational win after POS.
Build: `Supplier` model; **purchase orders** (draft → send → partial/complete receive); **GRN** with 3-way match (PO ↔ GRN ↔ invoice); **direct-to-branch** receiving (as shipped in 0.3) as a receiving-flow option; **auto-reorder suggestions** from low stock + sales velocity; **stocktake/cycle counts** (flag `supply.stocktake`) — freeze shelf, count, variance report; damage/loss flow finalized (A8); supplier price lists. Decommission or wire the dead `Shipment` models (they were designed for this — use them for GRN lines or drop them).
Flags: `supply.purchase_orders`, `supply.stocktake`.
**Done when:** a reorder cycle runs without spreadsheets: suggestion → PO → delivery → GRN → stock on shelf, and a monthly cycle count produces a variance report.

### B2. Finance-lite (reports.finance) ❌
Build (or integrate — see C1): expense capture (petty cash, utility bills, rent, salaries as journals), **cashbook** reconciliation vs point-of-sale cash-tender records + M-Pesa statements, VAT output summary (input VAT from supplier invoices later), **monthly P&L** per branch and consolidated, simple **inventory valuation** (cost-price from A8 × stock), exports (Excel/PDF). No double-entry GL yet — deliberate stepping stone.
**Done when:** owner gets a monthly P&L + VAT position without calling an accountant, and cashbook ties to daily takings records with <1% unexplained variance.

### B3. CRM & wholesale credit (Phase 4) ❌
Build: `Customer` model (retail walk-in vs wholesale account); wholesale **credit accounts** — limit, terms, balance, statements, aging; block order creation over limit (or manager override); sales history per customer; optional loyalty (points per KES) deferred to C.
Existing scaffolding: `customers.wholesale_credit` flag; order service is the natural balance holder; wholesale mode flag already boutique-scoped.
**Done when:** a wholesale customer buys on credit, statement shows it, and the point of sale blocks or flags over-limit orders.

### B4. Notifications for real 🟡→🔨
Wire providers: Africa's Talking SMS (receipts on opt-in, supplier PO alerts, low-stock alerts to owner), email (statements, POs, reports — Resend/SES/SMTP), push (staff alerts via realtime gateway or Expo push). All behind flags `notifications.sms/email/push`. Kill the "nothing calls this service" state; add delivery-status tracking (PENDING→SENT/FAILED exists in schema).

### B5. HR-lite ❌
Start: full employee lifecycle (finish A7), document expiry (contracts, IDs), simple attendance (kiosk clock-in/out **is** the natural device — PIN + branch), commission calculation for wholesale sales (needs A8 cost price for margin-based commission, or flat % on sales), basic payroll **integration** (export hours/commissions to a payroll provider) rather than in-house payroll.

### B6. Reporting upgrade 🟡
Today: client-side analytics in ReportsPanel. Build: inventory valuation & aging, margin by product/branch (needs A8), staff performance (sales per employee, discount usage, voids), scheduled email reports (Monday sales summary to owner/s), proper server-side aggregation endpoints (stop computing over full order arrays client-side).

### B7. Audit & controls 🟡
Extend the approval/audit pattern (orders, discounts, service control) to: product/price changes, threshold/flag changes, branch assignments, stock adjustments. One immutable audit table (or append-only log) with `actor, action, entity, before/after, at`. Admin audit viewer with filters + export.

---

## Phase C — All-round ERP (long horizon)

### C1. Real accounting (GL) — integrate or build
Decision point early in Phase B: **integrate** (QuickBooks Online / Xero / Zoho Books / a Kenyan SaaS) vs **build** minimal double-entry GL (chart of accounts, journals, AP/AR, bank rec, balance sheet, P&L). Recommendation: integrate if a suitable Kenyan-compliant option exists — build only if integration cost/complexity exceeds a focused GL. Either way, B2's P&L becomes the spec.

### C2. eTIMS full compliance (S12)
Enable after KRA onboarding + sandbox pass: every sale/return submits invoice to TIMS; credit/debit notes for returns (ties to A3); KRA receipt printing format; error queue + retry; monthly reconciliation report.

### C3. Public storefront shopoasis.ke (Phase 7 / storefront.enabled) ❌
Not started (`apps/web` doesn't exist). Scope: customer-facing catalog, live stock by size (boutique/Kisii/Oyugis shelf stock via public read API), cart, M-Pesa online payment (Daraja), click-and-collect + delivery (Nairobi?), order → same order-service pipeline (new channel, source=WEB), customer accounts, order tracking. Reuses: order/reservation/payment/VAT/receipt/M-Pesa modules — the POS work pays off twice here.

### C4. Advanced supply chain
Demand forecasting (velocity-based reorder points per branch), supplier scorecards (fill rate, punctuality), seasonal planning for the boutique calendar, barcode/QR at receiving + shelf (camera scanning — also back-fills the POS scanning gap on handhelds).

### C5. Loyalty & retention
Points per KES, tiering, birthday promos, SMS campaigns — on top of B3 customer records + B4 SMS.

### C6. Consolidation & multi-company
If the business adds entities: consolidated P&L, inter-branch transfer pricing, shared warehouse, group reporting. (Likely unnecessary for 3 branches — revisit only if entity structure changes.)

---

## Tracking & governance

- Each A/B/C item ships behind its existing flag in `config/features.json` (create flags where missing: `pos.returns` and `finance.cashbook` already exist as `pos.returns` / `reports.finance`; add `crm.customers` when needed). Boutique-only until proven in Kisii.
- Flag rollout order: Kisii pilot → boutique flip → other branches → retire flag to `true` default.
- Every go-live: update `CONTEXT.md` "What's Working" + this file's status column + `config/features.json` descriptions.
- Branch protection: PR + CI green (tests, admin build, typecheck) before merge to `main`; production deploy via `scripts/deploy.sh` only.
- Monthly: security review (nonce OTA once expo-updates is fixed, Metro blockList fragility, kiosk PIN rotation), dependency audit, backup restore drill (oasis-postgres external volume).

## Suggested immediate next steps
1. **A3 (returns/exchanges/refunds)** — the single biggest blocker to a customer-ready boutique.
2. **A5/A6 (M-Pesa STK)** — Kenya's default payment rail; unlocks a cashless point of sale.
3. **0.2/0.8 (Oyugis + Boutique data, commit/push/deploy sync)** — data and deploys are the quiet killers of launches.
4. **A1 (discounts pilot)** — boutique-only `reviewAfter=true`, flags on for boutique only.
5. **A2 (receipt printing)** — compliant receipts with KRA PIN + VAT before first real sale.
