# Phase 0 — human runbook

Steps that need a human on-site / with prod access / with credentials. Written
2026-11-19 after landing the in-repo parts of step 0.7. Work top to bottom;
0.8 is last because it ships everything.

---

## 0.1 — On-device verification of the employee app overhaul (the big one)

The overhaul code is in `apps/employee/src/` and the fixes are only as good as
this pass. Use a **clean uninstall + fresh install** of a current APK — tablets
keep stale JS otherwise.

Candidate APKs are `apps/employee/build-*.apk` (the newest is
`build-1783070735711.apk`, built 2026-07; all predate the 2026-11-19
fail-closed kiosk-PIN change, so expect to build a fresh one as part of 0.7).
You need: one Android phone/tablet staff carry to serve customers (this device *is* the point of sale — there is no till hardware), a shop-floor employee account (and one admin account to approve orders), and network access to `api.shopoasis.ke`.

Checklist — every box is a real sale-making capability, do not skim:

**Boot & login**
- [ ] Fresh install opens without hanging on the splash/spinner frame; app becomes usable < 10s on 3G-ish Wi-Fi.
- [ ] Login as a branch employee; wrong password fails gracefully; correct password lands on the ordering screen.
- [ ] Force-close the app, reopen (airplane mode ON): cached session resumes; orders can be queued offline.
- [ ] Kill the network, enqueue 2–3 orders, restore network: queued orders flush and reach "approved" (or a server rejection message — NOT a spinner forever).

**Batch / multi-size ordering (the headline fix)**
- [ ] Search a size-grouped product (e.g. TN 190): the size grid renders **collapsed size groups** (first group expanded), not one giant wall of inputs.
- [ ] Enter quantities across **two different groups** (e.g. 36-41 and 40-45) and add both in one pass — one order, all sizes, correct totals.
- [ ] Quantities map to the right variants (size 36 qty 2 lands on 36, not 41) — cross-check the order on the admin panel / order history.
- [ ] Stock dots on grid cells reflect shelf levels (green/amber/red); a zero-stock size cannot be ordinals-added past availability (advisory check; server enforces too).
- [ ] A product with **no size groups configured** shows "No sizes configured — contact admin" instead of a broken grid.

**Theme & density settings**
- [ ] Settings → change Accent theme (indigo → …), Font scale (small/medium/large), Grid density (comfortable/compact): applies immediately and survives an app restart.
- [ ] No layout clipping at largest font scale on the smallest screen you support.

**Stuck-UI regressions (the reason for the overhaul)**
- [ ] Slow network: search, add-to-cart, submit order — spinners always terminate into success or a message; nothing parks permanently.
- [ ] Server returns 4xx (validation) vs 5xx (gateway down): distinct messages; the app never requires killing it.
- [ ] Background → foreground mid-order: cart/draft survives.

Report pass/fail per box; if anything fails, capture a screen recording + the branch + rough time, and raise it before enabling any `pos.*` flags.

---

## 0.2 — Oyugis and Boutique branch setup

Goal: both branches trade end-to-end (search → order → approve → shelf stock decrements). Today only Kisii is fully operational; `stock_locations` rows (SHELF/BACK_STORE) exist for oyugis and boutique per earlier notes, and shelf locations exist — but **products/pricing/stock do not**.

Do this AFTER `./scripts/migrate.sh` has applied
`20261119000000_backfill_shelf_stock_rows` on the inventory DB (otherwise
zero-stock rows for existing products are still missing at those branches —
the backfill provisions exactly those; verified locally 2026-11-19).

Per branch, in the admin panel (login as SUPER_ADMIN or that branch's admin):

**Products & pricing** (Admin → Products & prices)
- [ ] Create/verify each product intended for the branch (name, category SHOES/ACCESSORIES/CLOTHING, status ACTIVE).
- [ ] For each product, create size group(s) — name e.g. "36-41", run min/max, pairing rule flags (wholesale pairing rule applies? default false).
- [ ] Set **wholesale AND retail** price per size group (they are separate; retail is what the app charges in RETAIL mode).
- [ ] Packaging units per group (sack/dozen/box → child units, e.g. sack = 5 dozens, dozen = 12 pairs) needed for receiving.
- [ ] Verify variants were generated (one SKU per size, e.g. TN-190-36-41-36 … ).

**Opening stock** (Admin → Inventory)
- [ ] Receive opening stock: either via warehouse receive + TRANSFER to branch, **or** — new as of 2026-11-19 — use the "Deliver to" select on the receive form to land stock straight in the branch back store (skips the warehouse), then **Crack open** to shelf.
- [ ] For lopsided supplier sacks, use the new **"Custom size split"** toggle in the crack-open panel (exact per-size pairs; must total qty × pairs-per-unit).
- [ ] Spot-check shelf counts on the branch inventory list (and that sizes show zero rows even before stock arrives).

**Branch access**
- [ ] Confirm branch staff accounts exist for oyugis/boutique employees (Admin → Employees), with correct role and branch binding.
- [ ] Confirm `branches.boutique` wholesale flag stays as-is (boutique: wholesale toggle ON); every other `pos.*` / `inventory.*` / `customers.*` / `reports.*` flag stays **OFF** until its boutique step is done and tested.

**End-to-end acceptance test (per branch)**
- [ ] Employee app: search product → batch two sizes → submit order.
- [ ] Manager device/admin: order appears, approve it.
- [ ] Admin inventory for that branch: shelf counts for those sizes decremented; a sale movement is recorded with `performedBy` = the employee.
- [ ] Reject path: submit another order, reject it — stock unchanged, order marked REJECTED.
- [ ] Repeat for a WHOLESALE order on boutique (wholesale pairing rule applies/enforced).

If any step fails, it is almost always data (missing size group / missing retail price / no shelf stock row), not code — capture the exact error and branch.

---

## 0.7 — Rotate the kiosk override PIN (in-repo work DONE; you do this part)

What changed in the repo (2026-11-19):

- `apps/employee/src/screens/CalculatorScreen.tsx` — a release build without
  `EXPO_PUBLIC_KIOSK_PIN` now ships with the kiosk unlock **disabled** (the
  modal says it's not configured and offers no PIN field). The `1234` fallback
  exists only in dev (`__DEV__`). Previously every APK silently shipped 1234.
- `apps/employee/.env.example` — template with the variable documented;
  `.env.production` is gitignored so the real PIN stays out of GitHub.
- No PIN value was chosen by anyone in this session — that stays with you.

To rotate:

1. Pick a fresh PIN (6–8 digits, not 1234/0000/1122).
2. Make it available to the production build **without committing it**. Either:
   - EAS (recommended for `pnpm --filter @oasis/employee build`):
     `eas env:create --environment production --name EXPO_PUBLIC_KIOSK_PIN --value <PIN>`
     (or Expo dashboard → project `oasis-staff` → Environment variables → production).
     Confirm it with `eas env:list --environment production`.
     (Exact flag names per your installed eas-cli — run `eas env:create --help`;
     they cannot be verified from this machine.)
   - Or a local build with `EXPO_PUBLIC_KIOSK_PIN=<PIN> expo run:android --variant release`
     (Expo CLI loads the untracked `.env.production`; needs local Android SDK).
3. Rebuild the production APK: `pnpm --filter @oasis/employee build`.
4. Install on every staff device; confirm:
   - [ ] "Kiosk mode active · tap to unlock" opens the modal; **1234 no longer works**; the new PIN unlocks.
   - [ ] If you ever build WITHOUT the variable, the modal shows "Kiosk override is not configured in this build" and offers no PIN field.
5. Delete any local `.env.production` copies when done; never paste the PIN into chat/git.

NOTE: all `build-*.apk` on disk were built with the old fallback (`1234`) — after rotation, treat them as compromised for override purposes and replace them.

---

## 0.8 — Commit, push, deploy (needs your explicit go-ahead)

Actual state today (checked 2026-11-19):

- `origin/main` == local `main` == `b050556` ("disable vercel autocommit").
  The old CONTEXT.md claim that "origin is behind local+VPS main" is stale.
- The working branch `arena/7f795471-oasis-platform` is 1 commit ahead of
  origin/main (`e0f8b91`, the pre-existing base of this branch) **plus all of
  this session's uncommitted Phase 0 changes** (pricing-service decommission,
  CI tests, direct-to-branch receiving, backfill migration, kiosk fail-close).
- The VPS is thought to be at `1a9a69e`+`docker-group fix` (2026-07-21 deploy);
  it does not contain `e0f8b91` or anything from this session.

What "sync" can mean, cheap to expensive:

1. **Push the branch** (small, reversible): `git push origin arena/7f795471-oasis-platform`
   after committing the session's work on the branch. This mirrors the work to
   GitHub but does NOT touch `main`, Vercel prod, or the VPS.
2. **Merge to main** → triggers nothing automatically by default (CONTEXT.md notes
   Vercel autodeploy was disabled at some point — "disable vercel autocommit"
   commit). Admin deploy to Vercel then requires either manual deploy or
   re-enabling autodeploy.
3. **VPS backend deploy** — per the 2026-07-21 playbook: git-bundle + `deploy.sh`
   on the VPS (or `git pull` there), then `./scripts/migrate.sh` (applies the new
   backfill migration to `oasis_inventory`), then restart services. Verify
   `https://api.shopoasis.ke/api/system/health` (or the equivalent health route)
   before opening the branch to staff. The pricing-service removal also means the
   VPS must `docker rm -f` the old pricing container and drop its env/compose
   entries (done in compose already — a `docker compose up -d` on the VPS handles it).

Decisions only you can make: commit message/grouping; whether to merge to `main`;
exactly when to touch the production VPS; whether to re-enable Vercel autodeploy.
Say the word and I'll commit + push the branch (and only the branch).
