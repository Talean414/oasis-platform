# Deploying Oasis — backend to frontend, by hand

A runbook for one person at a laptop. Everything below is run from your
machine; nothing here needs this repo to be deployed by anyone else.

**Read this first.** The deploy has three moving parts that fail
independently, so do them in order and verify each before moving on:

| Part | What it is | Where it runs | How it ships |
|---|---|---|---|
| Backend | 7 NestJS services + Postgres + Redis | VPS `oasis-prod-1` (`65.108.48.234`), `/home/ubuntu/oasis-platform` | `scripts/deploy.sh` over SSH |
| Admin website | `apps/admin` (Next.js) | Vercel → `admin.shopoasis.ke` | Vercel build from `main` |
| Staff app | `apps/employee` (Expo) | Cashiers' Android devices | APK built with EAS |

---

## 0. What you need before you start

- [ ] SSH access to the VPS (`ssh <user>@65.108.48.234`) and permission to run
      `docker` there.
- [ ] A GitHub account that can push to `Talean414/oasis-platform`.
- [ ] Vercel access to the project behind `admin.shopoasis.ke`.
- [ ] An Expo account in the org that owns EAS project
      `11d8b481-6c0c-4882-904d-af9372b0bd25` (for the APK).
- [ ] **The business details for receipts:** KRA PIN, VAT number, shop name,
      address, phone. Receipts are not valid tax receipts until these are set.
- [ ] *Only if you want M-Pesa at launch:* KCB Buni consumer key/secret,
      account number, route code, and the IPN public key. M-Pesa is OFF by
      default and can be added later without redeploying.

> **M-Pesa is not part of this launch.** The plumbing is built and tested
> against a mock, but it has never been run against real Buni. Leave
> `payments.mpesa_stk` off, launch on cash, and pilot it separately using
> `docs/MPESA-sandbox-pilot.md`.

---

## 1. Get the code onto your machine

```bash
git clone https://github.com/Talean414/oasis-platform.git
cd oasis-platform
git checkout main
```

Then bring in the work. There are two branches:

- `arena/7f795471-oasis-platform` — Phase 0 + Steps 1–9 (the feature trunk)
- `arena/a88ecb4f-oasis-platform` — that trunk **plus** the COMPLETED-status
  fixes and the deploy fixes, already merged

So: **use `arena/a88ecb4f-oasis-platform`.** It contains everything.

```bash
git checkout arena/a88ecb4f-oasis-platform
corepack enable && corepack prepare pnpm@10.18.3 --activate
pnpm install --frozen-lockfile
```

Sanity check before touching production — all four should pass:

```bash
for s in services/*/; do (cd "$s" && pnpm exec tsc --noEmit) && echo "OK $s"; done
pnpm --filter @oasis/admin build
cd services/order-service && pnpm exec jest && cd ../..
```

---

## 2. Backend on the VPS

### 2.1 Merge to `main` (this is the trigger)

Pushing to `main` runs `.github/workflows/deploy.yml`, which SSHes into the
VPS and runs `scripts/deploy.sh`. That script, in order:

1. `git pull origin main`
2. `bash scripts/check-env.sh` — refuses to continue if a required env var is missing
3. `bash scripts/migrate.sh` — applies the database migrations
4. `docker compose build` then `up -d --remove-orphans`
5. waits for **every** container's own healthcheck, prints the last 30 log
   lines of any service that never came up, and fails the run

Steps 1–3 all happen **before** any container is touched. If migrations fail,
production keeps running the old version and nothing is half-applied.

```bash
# from your machine, on the branch
git push origin arena/a88ecb4f-oasis-platform

# then open the PR and merge it (or merge locally and push main)
gh pr create --base main --head arena/a88ecb4f-oasis-platform \
  --title "Boutique launch: Phase 0 + Steps 1-9 + M-Pesa plumbing"
gh pr merge 1 --merge
```

**If you would rather not have GitHub deploy for you**, skip the workflow and
do it by hand — same script, same result:

```bash
ssh <user>@65.108.48.234
cd /home/ubuntu/oasis-platform
git fetch origin && git checkout main && git pull origin main
bash scripts/deploy.sh
```

> **The workflow needs three repository secrets**, or it fails before it
> connects: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`
> (Settings → Secrets and variables → Actions). If you are not sure they are
> there, do the manual SSH route above — it needs nothing but your key.

### 2.2 First deploy only: the env file

Skip this if `/home/ubuntu/oasis-platform/infrastructure/docker/.env` already exists —
**do not regenerate it**, that rotates every secret and invalidates the
Postgres password against the existing volume.

If it genuinely does not exist yet:

```bash
bash scripts/generate-env.sh          # writes .env with fresh random secrets
chmod 600 infrastructure/docker/.env
```

### 2.3 The values only you have

Open `infrastructure/docker/.env` on the VPS and set these. `check-env.sh`
will name anything still empty.

```bash
RECEIPT_BUSINESS_NAME=Oasis Boutique
RECEIPT_KRA_PIN=P123456789A
RECEIPT_VAT_NUMBER=400123456
RECEIPT_ADDRESS=<shop address>
RECEIPT_PHONE=<shop phone>
CORS_ORIGIN=http://localhost:3010,https://admin.shopoasis.ke
```

`CORS_ORIGIN` is a comma-separated list of the browser origins allowed to
call the API. It must contain `https://admin.shopoasis.ke` or the admin panel
will get CORS errors while the API looks perfectly healthy.

### 2.4 Migrations — read this once, it is the sharp edge

`scripts/migrate.sh` applies each service's Prisma migrations. The inventory
chain is special: it was squashed from 14 migrations into one baseline, and
**production's `_prisma_migrations` table still lists the 14 old names**.
Prisma refuses to deploy in that state ("applied to the database but missing
from the local migrations directory").

The script handles it automatically, and in this order:

1. Diff the live `oasis_inventory` schema against `schema.prisma`.
2. If there are differences, apply them — **but only if nothing is dropped**.
   Any `DROP` in the generated SQL aborts the deploy and prints the SQL for
   you to read. Nothing is destroyed unattended.
3. Delete the 14 stale bookkeeping rows.
4. `prisma migrate resolve --applied 20261118000000_inventory_baseline`.

Then the normal `migrate deploy` runs and applies everything that came after
the baseline (the shelf-stock backfill, product art number/design/colours,
and the order-side payments / VAT / discounts / exchange / M-Pesa columns).

**Before the first deploy, take a backup.** It costs one command and turns a
bad afternoon into a non-event:

```bash
ssh <user>@65.108.48.234
docker exec oasis-postgres pg_dump -U oasis_admin -d oasis_inventory \
  > ~/oasis_inventory_before_deploy.sql
```

### 2.5 Verify

```bash
ssh <user>@65.108.48.234
cd /home/ubuntu/oasis-platform

docker compose -f infrastructure/docker/docker-compose.yml \
  -f infrastructure/docker/docker-compose.observability.yml \
  --env-file infrastructure/docker/.env ps
```

Every service must say `healthy`. Then, from **your** machine:

```bash
curl -s https://api.shopoasis.ke/api/health
```

You want a 200 with a JSON body. If it hangs, the reverse proxy or the
firewall is the problem, not the app.

### 2.6 If it goes wrong

- **Deploy failed before "Building"** — env or migrations. Production is
  untouched; fix the message and re-run. Do not "fix" a migration error by
  resetting the database.
- **A service is `unhealthy`** — `docker logs --tail 100 <container>`. The
  deploy script already prints this for you and fails the run.
- **Need the old version back** — the images are still on the box:

  ```bash
  git checkout <previous-commit>
  bash scripts/deploy.sh
  ```

  Migrations are additive, so an older build runs against the newer schema.
  Do not run a downgrade migration by hand.

---

## 3. Admin website on Vercel

`vercel.json` currently contains `"deploymentEnabled": false`, so merging to
`main` will **not** publish the admin panel. Pick one:

**Option A — re-enable auto-deploy (recommended).** One-line change, then
every merge publishes itself:

```json
  "git": { "deploymentEnabled": true }
```

Commit that on the branch *before* you merge, and the same merge that deploys
the backend also deploys the admin.

**Option B — manual.** Vercel dashboard → the project → Deployments →
**Redeploy** on the latest deployment. Takes about a minute.

Either way, confirm these two environment variables are set on the Vercel
project (Settings → Environment Variables, Production):

```
NEXT_PUBLIC_GATEWAY_URL=https://api.shopoasis.ke/api
NEXT_PUBLIC_REALTIME_URL=wss://ws.shopoasis.ke
```

They are baked in at build time, so changing them requires a redeploy. If they
are missing the app still works — it falls back to the production endpoints
on any deployed hostname — but set them anyway so the fallback is not doing
the work.

Then check it: open `https://admin.shopoasis.ke`, log in, and confirm the
Orders tab loads and the status pills include `completed`.

---

## 4. Staff app (APK)

**The nine `apps/employee/build-*.apk` files are stale.** They predate the
kiosk-PIN fix, the COMPLETED status, exchanges and the negotiable-price work.
Do not hand them to staff. Build fresh.

### 4.1 What must be set before the build

`apps/employee/.env.production` (git-ignored — create it):

```
EXPO_PUBLIC_KIOSK_PIN=<a fresh pin, not 1234>
EXPO_PUBLIC_GATEWAY_URL=https://api.shopoasis.ke/api
EXPO_PUBLIC_REALTIME_URL=wss://ws.shopoasis.ke
```

The kiosk PIN is inlined into the bundle, so it is a deterrent, not a secret.
If it is unset, a release build ships with kiosk unlock **disabled entirely**
— which is the safe failure, but it will look like a bug on the shop floor.

### 4.2 Build

```bash
cd apps/employee
npx eas-cli@latest build --platform android --profile production --non-interactive
```

`eas.json`'s production profile already sets the gateway and realtime URLs
and builds an `apk`. It will print a download URL when it finishes.

> Building locally instead of in the cloud needs JDK 17 + the Android SDK on
> your machine. `eas build --local` uses them; the cloud build does not.

### 4.3 Install and verify on a real device

Do a **clean uninstall first** — Android keeps the old JS bundle otherwise.

- [ ] Fresh install opens to the login screen in under ~10s
- [ ] Login as a boutique employee
- [ ] Search a size-grouped product, add quantities across two groups, send the order
- [ ] Admin approves → device buzzes once and shows **Sale complete**
- [ ] Cash tender → change correct → receipt offered
- [ ] Airplane mode → queue two orders → restore network → they flush
- [ ] Kiosk mode: unlock with the new PIN, and confirm the old `1234` is rejected

Full checklist: `docs/PHASE0-human-runbook.md` §0.1.

### 4.4 Pointing the app at a local backend instead

For testing on your own machine, run the stack locally and use the dev client:

```bash
# terminal 1 — backend on your LAN address
pnpm --filter @oasis/api-gateway dev

# terminal 2
cd apps/employee && pnpm start --dev-client
```

`apps/employee/src/services/api.ts` already falls back to
`http://10.111.99.125:3000/api` when no `EXPO_PUBLIC_*` override is set, so a
dev build finds the local gateway without configuration.

---

## 5. Flags

Already set for a boutique launch in `config/features.json`. Defaults are
OFF, with a per-branch override for `boutique`:

| Flag | Boutique | Why |
|---|---|---|
| `pos.discounts` | ON | discounts with manager review (A1) |
| `pos.receipts` | ON | compliant receipts (A2) |
| `pos.returns` | ON | exchange-only returns, D11 |
| `employees.lifecycle` | ON | suspend / terminate / reset password |
| `sales.wholesale_mode` | ON | the Wholesale toggle in the staff app |
| `sales.boutique_wholesale_free_pairing` | ON | any size combination at boutique, D2 |
| `payments.mpesa_stk` | **OFF** | not sandbox-tested against real Buni |
| `pos.multi_tender` | **OFF** | card + split tender not built |
| `etax.etims` | **OFF** | deferred by owner |
| `pos.z_report` | **OFF** | not applicable — there is no till |

The gateway re-reads this file every 30 seconds, so flipping a flag is a
config edit on the VPS — no rebuild, no restart:

```bash
ssh <user>@65.108.48.234
cd /home/ubuntu/oasis-platform
$EDITOR config/features.json      # mounted read-only into the containers
```

Kisii and Oyugis stay off until you choose to pilot them.

---

## 6. First-day smoke test

Run this the morning you open, before the first customer:

- [ ] `docker compose ps` — every service `healthy`
- [ ] `curl https://api.shopoasis.ke/api/health` returns 200
- [ ] Admin: log in, Orders tab loads, `completed` pill exists
- [ ] Admin: Inventory shows boutique stock; a size group can be edited
- [ ] Staff app: log in, one real product sale end to end, cash tender, receipt
- [ ] Receipt shows the KRA PIN and a VAT line
- [ ] Admin: the sale appears in Audit with the right employee and amount
- [ ] Staff app: the sale appears in Order history as **Complete**
- [ ] Force-close and reopen the app — session resumes
- [ ] Check `docker logs --tail 50` on order-service and api-gateway for errors

---

## 7. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Admin loads but every request fails | API not up, or DNS/proxy | `curl` the health URL directly |
| Admin loads, requests blocked, CORS errors in console | `CORS_ORIGIN` missing the admin origin | add `https://admin.shopoasis.ke`, restart gateway |
| Deploy fails at "missing required variables" | a new env var | `bash scripts/check-env.sh` names them |
| Deploy fails with "applied but missing from local migrations" | inventory baseline not reconciled | should not happen — `migrate.sh` handles it; read its output |
| Deploy fails with "would drop existing objects" | schema drift vs `schema.prisma` | read the printed SQL, reconcile by hand |
| Staff app shows an old UI | stale bundle | uninstall, install the new APK |
| Kiosk unlock does nothing | `EXPO_PUBLIC_KIOSK_PIN` unset at build | rebuild with it set |
| Orders stuck pending | payment not recorded | check the order's payments in admin |
| Flags seem ignored | 30s cache, or file not re-read | wait 30s; check `GET /api/features` |

---

## 8. What is still not built

So "launched" does not get mistaken for "finished":

- **M-Pesa** — built, never run against real Buni. Sandbox pilot first.
- **Card and split tender** — not built.
- **COGS / margin, stock adjustments, colour variants** — not built (A8).
- **eTIMS** — deferred by owner decision.
- **SMS / email / push** — the notification service is still inert.
- **Procurement, stocktake, wholesale credit, finance reports, storefront** —
  Phase B/C, deliberately post-launch.

The authoritative list, with done-when criteria, is
`docs/ROADMAP-boutique-launch-and-erp.md`.
