# Deploying Oasis — first deploy on a fresh VPS

Written for **a brand new server with nothing on it**. If you are instead
upgrading an existing production box, §6 is the only step that differs.

Three parts ship independently and fail independently. Do them in order and
verify each before moving on.

| Part | What | Where | How |
|---|---|---|---|
| Backend | 7 NestJS services + Postgres + Redis + Caddy | VPS `79.72.91.120` | `scripts/deploy.sh` |
| Admin site | `apps/admin` (Next.js) | Vercel → `admin.shopoasis.ke` | Vercel build |
| Staff app | `apps/employee` (Expo) | Staff Android devices | APK via EAS |

---

## 0. Before you touch the server

- [ ] **DNS.** Two A records must point at `79.72.91.120`:
      `api.shopoasis.ke` and `ws.shopoasis.ke`. Without these Caddy cannot
      get a TLS certificate and nothing can reach the backend.
- [ ] **Firewall.** Ports `80` and `443` open to the internet (`80` is needed
      for the ACME challenge). `22` open to you.
- [ ] **Vercel access** to the project behind `admin.shopoasis.ke`.
- [ ] **Expo/EAS access** for project `11d8b481-6c0c-4882-904d-af9372b0bd25`.
- [ ] **Business details for receipts:** KRA PIN, VAT number, shop name,
      address, phone.
- [ ] GitHub secrets `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_DEPLOY_PATH`
      (all four already set).

> M-Pesa is **not** part of this launch. The plumbing is built but has never
> run against real KCB Buni. Launch on cash; pilot it later with
> `docs/MPESA-sandbox-pilot.md`.

---

## 1. Open the ports (Oracle Cloud and similar)

A fresh cloud box usually allows SSH and nothing else. On **Oracle Cloud** the
block is in two places, and both must be opened — fixing only one still times
out on 80/443.

**Layer 1 — the VCN Security List** (console):
Networking → Virtual Cloud Networks → your VCN → Security Lists →
*Default Security List* → **Add Ingress Rules**, twice:

| Source CIDR | IP Protocol | Destination Port |
|---|---|---|
| `0.0.0.0/0` | TCP | `80` |
| `0.0.0.0/0` | TCP | `443` |

**Layer 2 — the OS firewall.** Oracle's Ubuntu image ships iptables rules that
`REJECT` everything except SSH, and they survive reboots through
`netfilter-persistent`:

```bash
sudo iptables -I INPUT -p tcp --dport 80 -j ACCEPT
sudo iptables -I INPUT -p tcp --dport 443 -j ACCEPT
sudo netfilter-persistent save      # survives reboot
sudo iptables -L INPUT -n --line-numbers | head
```

Verify from **outside** the network:

```bash
nc -zv 79.72.91.120 22 80 443
```

All three must say `succeeded`. A **timeout** means a firewall is still
dropping; **refused** means the port is open but nothing is listening yet,
which is fine at this stage.

> If the ports genuinely cannot be opened, the alternative is a Cloudflare
> Tunnel — no inbound ports needed. That is a different setup; see §13.

---

## 1b. Choose your TLS mode (Cloudflare proxy or not)

Two supported setups. Pick one **before** deploying — both work, but the
Caddyfile differs.

### A — direct (records set to DNS only / grey cloud)

Nothing to configure. Caddy gets a free Let's Encrypt certificate for both
hostnames and renews it automatically.

```
CADDYFILE=./Caddyfile
```

### B — proxied through Cloudflare (orange cloud)

More protection: Cloudflare absorbs attacks and hides the origin IP. But
Cloudflare answers port 80 before your server does, so **Let's Encrypt cannot
issue** — Caddy would retry forever. Use a Cloudflare Origin Certificate
instead.

1. Cloudflare dashboard → **SSL/TLS → Origin Server → Create Certificate**
   - Hostnames: `*.shopoasis.ke`, `shopoasis.ke`
   - Validity: 15 years, RSA
2. Save both blobs to the box (the directory is git-ignored):

   ```bash
   sudo mkdir -p infrastructure/docker/certs
   sudo nano infrastructure/docker/certs/origin.pem    # paste Certificate
   sudo nano infrastructure/docker/certs/origin.key    # paste Private Key
   sudo chmod 600 infrastructure/docker/certs/origin.key
   ```

3. Cloudflare → **SSL/TLS → Overview → Full (strict)**. "Flexible" causes a
   redirect loop; "Full" (not strict) will not accept an Origin CA cert.
4. Set in `.env`:

   ```
   CADDYFILE=./Caddyfile.cloudflare
   ```

Both hostnames must be proxied for this variant — an Origin CA certificate is
only trusted by Cloudflare, so a DNS-only record would present a certificate
no browser accepts.

**Trade-off worth knowing:** proxied means the tills depend on Cloudflare as
well as your own box. If Cloudflare has an incident, sales stop. Direct means
one fewer dependency but exposes the origin IP. Either is defensible.

---

## 2. Server prerequisites

SSH in:

```bash
ssh ubuntu@79.72.91.120
```

**Docker** (skip if `docker --version` already answers):

```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker ubuntu
newgrp docker          # or log out and back in
docker --version && docker compose version
```

**Node 22 + pnpm** — needed on the host because `scripts/migrate.sh` runs
Prisma against `localhost:5433`:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git
sudo corepack enable
sudo corepack prepare pnpm@10.18.3 --activate
node -v && pnpm -v
```

---

## 3. Get the code

```bash
cd /home/ubuntu
git clone https://github.com/Talean414/oasis-platform.git
cd oasis-platform
git checkout main
pnpm install --frozen-lockfile
```

`pnpm install` takes a few minutes — it is the same dependency tree the
containers build from. `migrate.sh` will fail with "prisma: not found" if you
skip it.

---

## 4. Create the environment file

First deploy only. **Never** re-run this on a box that already has a `.env` —
it rotates every secret.

```bash
bash scripts/generate-env.sh
chmod 600 infrastructure/docker/.env
```

Then edit `infrastructure/docker/.env` and set the values only you have:

```bash
RECEIPT_BUSINESS_NAME=Oasis Boutique
RECEIPT_ADDRESS=<shop address>
RECEIPT_PHONE=<shop phone>
```

**Now the tax question — and it is a real one, not a placeholder.** The system
computes VAT at 16% inside every price, so it assumes a VAT-registered
business. Whether that is true for you decides what goes in the file:

| | Set | Receipt prints |
|---|---|---|
| **VAT-registered** | `RECEIPT_VAT_REGISTERED=true` (default) + the real `RECEIPT_KRA_PIN` and `RECEIPT_VAT_NUMBER` | KRA PIN, VAT number, and the VAT breakdown. Without them every receipt says *"Not a valid tax receipt yet"* — accurate, but not something to hand a customer. |
| **Not VAT-registered** | `RECEIPT_VAT_REGISTERED=false` | Shop name, address and phone only — no PIN, no VAT number, no VAT line, no warning. |

Do **not** invent a PIN or VAT number to fill the gap. A fabricated tax
number on a receipt is a much worse problem than a missing one.

If you are not sure which applies, ask your accountant before launch — it is
a one-line change either way (`config`-only, no rebuild needed for the flag;
the PIN itself needs the container restarted).

`CORS_ORIGIN` is a comma-separated list of browser origins allowed to call
the API. It **must** contain `https://admin.shopoasis.ke` or the admin panel
gets CORS errors while the API looks perfectly healthy.

**One value that is specific to this machine** — the gateway joins the host's
docker group so it can read `/var/run/docker.sock` (that is what powers the
admin System tab's restart controls). The group id differs per install:

```bash
getent group docker | cut -d: -f3
```

Put that number in `.env` as `DOCKER_GID=<number>`. Leaving it at the default
`983` is harmless — the socket mount just fails and those buttons return 503
— but setting it makes them work.

Check it:

```bash
bash scripts/check-env.sh
```

---

## 5. Deploy

```bash
bash scripts/deploy.sh
```

In order, this:

1. pulls `main`
2. `check-env.sh` — aborts if a required var is missing
3. **starts Postgres first** and waits for it (a fresh box has nothing running)
4. `migrate.sh` — creates every database and applies all migrations
5. builds all images, `up -d --remove-orphans`
6. waits for **every** container's own healthcheck, printing the last 30 log
   lines of anything that never came up

Steps 1–4 run before any application container is touched, so a migration
failure leaves the box in a clean state.

The first build takes **10–20 minutes**. Go and make tea.

Then:

```bash
docker compose -f infrastructure/docker/docker-compose.yml \
  -f infrastructure/docker/docker-compose.observability.yml \
  --env-file infrastructure/docker/.env ps
```

Every service should read `healthy`.

---

## 6. (Upgrades only) Migrations and the inventory baseline

Skip this on a first deploy — there is no old schema to reconcile.

On the **second and later** deploys, `migrate.sh` handles one special case
automatically: the inventory migration chain was squashed from 14 migrations
into one baseline, so an older database's `_prisma_migrations` table still
names migrations that no longer exist. Prisma refuses to deploy in that
state. The script diffs the live schema against `schema.prisma`, applies only
additive changes, **refuses anything containing a `DROP`** and prints the SQL
for you, then marks the baseline applied.

Take a backup before any upgrade:

```bash
set -a; source infrastructure/docker/.env; set +a
docker exec oasis-postgres pg_dump -U "$POSTGRES_USER" oasis_inventory \
  | gzip > ~/oasis_inventory_$(date +%F_%H%M).sql.gz
```

---

## 7. Create the first admin

**Nothing works until this is done.** Registration is admin-only, and a fresh
database has no users, so there is no way to create the first account through
the API.

```bash
BOOTSTRAP_EMAIL=you@example.com \
BOOTSTRAP_PASSWORD='pick-a-real-password' \
BOOTSTRAP_FIRST_NAME='Your' \
BOOTSTRAP_LAST_NAME='Name' \
bash scripts/bootstrap-admin.sh
```

This creates the auth user, an employee row, an active `SUPER_ADMIN`
assignment, and the `boutique` branch's `SHELF` + `BACK_STORE` stock
locations. It refuses to run if a super admin already exists, so it cannot
accidentally add one to a live system.

It needs no local `node_modules` — the password hash is produced inside the
running `oasis-auth` container, which already has argon2 built for this
architecture. `psql` is not needed on the host either; the script execs into
`oasis-postgres`.

---

## 8. Verify the public entry point

Caddy fronts `api.shopoasis.ke` (→ gateway) and `ws.shopoasis.ke` (→ realtime)
with automatic HTTPS. The gateway and realtime ports are bound to `127.0.0.1`
on the host, so this is the only way in from outside.

```bash
# from your own machine
curl -s https://api.shopoasis.ke/api/health
curl -s -o /dev/null -w "%{http_code}\n" https://api.shopoasis.ke/api/health
```

You want a 200 and a JSON body. Then log in:

```
https://admin.shopoasis.ke
```

If the certificate fails, DNS is not pointing here yet — check
`dig +short api.shopoasis.ke`.

---

## 9. Admin website on Vercel

The project already exists: **`oasis-admin`**, linked to this GitHub repo,
production branch `main`, with `admin.shopoasis.ke` CNAME'd to Vercel.

`vercel.json` has `"deploymentEnabled": true`, so **pushing to `main`
publishes the admin automatically** — no manual step after a merge.

To publish from a branch that is not `main` (before merging, or to test),
create a production deployment for that ref: Vercel dashboard → Deployments
→ ⋯ → **Create Deployment**, or `vercel --prod` with the CLI.

Environment variables (Settings → Environment Variables, Production):

```
NEXT_PUBLIC_GATEWAY_URL=https://api.shopoasis.ke/api
NEXT_PUBLIC_REALTIME_URL=wss://ws.shopoasis.ke
```

They are baked in at build time, so changing them needs a redeploy.

**Set them to "Plain", not "Sensitive."** Vercel withholds Sensitive
variables from the build step, so a `NEXT_PUBLIC_*` var marked Sensitive is
`undefined` when Next.js inlines it — the app then silently falls back to
its built-in defaults and the setting does nothing. `NEXT_PUBLIC_*` values
are public by definition; marking them Sensitive buys nothing.

The app also has hostname-based runtime fallbacks: a localhost build uses the
local gateway, any deployed hostname uses `api.shopoasis.ke`. That is why a
missing env var does not break production — but do not rely on it; set the
vars so the intent is explicit in the dashboard.

---

## 10. Staff app (APK)

The nine committed `apps/employee/build-*.apk` files are **stale** — they
predate the kiosk-PIN fix, the COMPLETED status and exchanges. Build fresh.

`apps/employee/.env.production` (git-ignored, create it):

```
EXPO_PUBLIC_KIOSK_PIN=<fresh pin, not 1234>
EXPO_PUBLIC_GATEWAY_URL=https://api.shopoasis.ke/api
EXPO_PUBLIC_REALTIME_URL=wss://ws.shopoasis.ke
```

```bash
cd apps/employee
npx eas-cli@latest build --platform android --profile production --non-interactive
```

The PIN is inlined into the bundle — a deterrent, not a secret. If it is
unset, a release build ships with kiosk unlock **disabled**, which looks like
a bug on the shop floor.

Install with a **clean uninstall first**; Android keeps the old JS bundle
otherwise.

---

## 11. Load your data

A fresh install has an empty catalogue. Nothing in the repo can create your
products — this is a human task, in the admin panel:

- [ ] **Inventory → Products**: create each product with its art number,
      design, colours, and a size group per size range
- [ ] **Prices**: wholesale *and* retail per variant (retail is negotiable
      down to 50% at the till)
- [ ] **Receive stock**: warehouse receive, or deliver direct to branch
      (BACK_STORE), then crack-open onto the SHELF
- [ ] **Employees**: onboard staff and assign them to the boutique
      (Employees tab)
- [ ] **Discount thresholds**: set a sensible percentage so every discount
      doesn't need manual approval

Until stock is on the SHELF, the staff app cannot sell anything.

---

## 12. First-day smoke test

- [ ] `docker compose ps` — every service `healthy`
- [ ] `curl https://api.shopoasis.ke/api/health` → 200
- [ ] Admin: log in, Orders tab loads, `completed` pill exists
- [ ] Admin: Inventory shows boutique stock, a size group can be edited
- [ ] Staff app: log in, one real sale end to end, cash tender, receipt
- [ ] Receipt shows the KRA PIN and a VAT line
- [ ] Admin: the sale appears in Audit with the right employee and amount
- [ ] Staff app: the sale appears in Order history as **Complete**
- [ ] Force-close and reopen the app — session resumes
- [ ] `docker logs --tail 50` on order-service and api-gateway — no errors

---

## 13. If something breaks

| Symptom | Cause | Fix |
|---|---|---|
| `deploy.sh` dies at "postgres never became healthy" | init script or volume | `docker logs oasis-postgres` |
| Migrations fail "database does not exist" | `init-databases.sql` didn't run | it's mounted from `infrastructure/docker/`; check the path, then `docker compose down -v` **only on a fresh box** and retry |
| Migrations fail "connection refused" | Postgres not up | it should be started by `deploy.sh` §5 |
| `prisma: not found` | `pnpm install` not run on the host | §3 |
| Admin loads but requests fail | API down or DNS | `curl` the health URL directly |
| Admin loads, CORS errors in console | `CORS_ORIGIN` missing the admin origin | add it, restart gateway |
| Certificate errors | DNS not pointing here | `dig +short api.shopoasis.ke` |
| Can't log in, no users | bootstrap not run | §7 |
| Staff app shows an old UI | stale bundle | uninstall, install the new APK |
| Kiosk unlock does nothing | `EXPO_PUBLIC_KIOSK_PIN` unset at build | rebuild with it set |

**Rolling back** — the previous images stay on the box:

```bash
git checkout <previous-commit>
bash scripts/deploy.sh
```

Migrations are additive, so an older build runs against the newer schema.

---

## 14. Flags

Set for a boutique launch in `config/features.json`. Defaults are OFF, with a
per-branch override for `boutique`:

| Flag | Boutique | Why |
|---|---|---|
| `pos.discounts` | ON | discounts with manager review |
| `pos.receipts` | ON | compliant receipts |
| `pos.returns` | ON | exchange-only returns |
| `employees.lifecycle` | ON | suspend / terminate / reset password |
| `sales.wholesale_mode` | ON | the Wholesale toggle in the staff app |
| `sales.boutique_wholesale_free_pairing` | ON | any size combination at boutique |
| `payments.mpesa_stk` | **OFF** | not tested against real Buni |
| `pos.multi_tender` | **OFF** | card + split tender not built |
| `etax.etims` | **OFF** | deferred by owner |
| `pos.z_report` | **OFF** | not applicable — no till |

The gateway re-reads this file every 30 seconds, so flipping a flag is a
config edit on the box — no rebuild, no restart.

---

## 15. What is still not built

- **M-Pesa** — built, never run against real Buni
- **Card and split tender** — not built
- **COGS / margin, stock adjustments, colour variants** — not built
- **eTIMS** — deferred
- **SMS / email / push** — notification service still inert
- **Procurement, stocktake, wholesale credit, finance reports, storefront** —
  Phase B/C

The authoritative list is `docs/ROADMAP-boutique-launch-and-erp.md`.
