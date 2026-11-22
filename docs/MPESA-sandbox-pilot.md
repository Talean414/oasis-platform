# M-Pesa (KCB Buni) — sandbox pilot runbook

Goal: one real low-value STK sale at boutique, end to end, on the **sandbox**
(`https://uat.buni.kcbgroup.com`) — before any production traffic. Everything
here happens on the box, not in dev branches. Secrets never enter this repo.

## 0. What the code already guarantees

- `payments.mpesa_stk` flag is **OFF** by default; nothing M-Pesa is reachable
  in prod until the flag resolves ON for the branch.
- STK route: JWT + `RequireFeature('payments.mpesa_stk')` + branch scope.
- IPN route: RSA-SHA256 verified when `KCB_IPN_PUBLIC_KEY` is set (else logged
  log-only, never auto-credits). STK callback route: unsigned by design, gated
  by `KCB_STK_CALLBACK_TOKEN` (`?token=`) when set, plus tolerant/strict
  recording per `KCB_CALLBACK_STRICT`.
- Migration `20261122000000_order_mpesa_stk` is picked up automatically by
  `scripts/migrate.sh` at the next deploy.

## 1. Box `.env` (untracked) — fill in the sandbox values

```
KCB_BASE_URL=https://uat.buni.kcbgroup.com
KCB_CONSUMER_KEY=<from the owner's Buni sandbox app>
KCB_CONSUMER_SECRET=<from the owner's Buni sandbox app>
KCB_SHARED_SHORTCODE=true
KCB_PAYBILL_SHORTCODE=522522
KCB_ACCOUNT_NUMBER=<Oasis KCB account number>
KCB_ROUTE_CODE=<from the Buni integration pack — REQUIRED for STK push>
KCB_OPERATION=STKPush
APP_BASE_URL=https://api.shopoasis.ke
KCB_STK_CALLBACK_TOKEN=<long random string, e.g. openssl rand -hex 32>
KCB_IPN_PUBLIC_KEY=<PEM from the Buni pack, \\n-escaped newlines>   # if provided
KCB_CALLBACK_STRICT=false     # keep tolerant for the pilot
```

Check before deploying: `bash scripts/check-env.sh` (all optional, so this is
a formality; it exists to catch typos in names).

## 2. Buni dashboard registrations (UAT app)

- STK callback URL: `https://api.shopoasis.ke/api/payments/mpesa/callback?token=<KCB_STK_CALLBACK_TOKEN>`
  (must match exactly what initiation appends — the token in `.env`)
- IPN endpoint: `https://api.shopoasis.ke/api/payments/kcb/ipn` (if the app has
  IPNs configured)

## 3. Deploy & migrate

- Merge/deploy this branch as usual (`scripts/deploy.sh`). Migrations apply on deploy.
- Verify after deploy: `docker compose logs -f oasis-order` shows order-service healthy;
  `docker compose exec postgres psql -U "$POSTGRES_USER" -d oasis_order -c "\d orders"` shows
  the six `mpesa*` columns.
- Enable the flag for boutique ONLY in `config/features.json`:
  `"payments.mpesa_stk": { "default": false, "branches": { "boutique": true } }`
  (takes effect within ~30s of the file being re-read — no rebuild).

## 4. The pilot sale

1. Employee app on a dev-client build (or device on Metro), boutique branch.
2. Build a small WHOLESALE/RETAIL cart, send order.
3. In the Payment card: "Or pay with M-Pesa" → enter the **test customer's** Safaricom
   number (sandbox STK goes to registered sandbox MSISDNs — use the number the KCB
   sandbox expects, e.g. the one from your test pack).
4. Expect: prompt on the phone → PIN entry → order flips to COMPLETED; till shows
   "✓ M-Pesa payment received". Order payments show method MPESA.
5. Watch the logs live:
   `docker compose logs -f oasis-order | grep -E 'mpesa\.(stk_initiated|payment_recorded|callback_|ipn_)'`

## 5. What to check / reconcile

- `mpesa.callback_unverified` (error level) is expected in tolerant mode — it is the
  signal to reconcile against the Buni statement, not an error per se.
- `mpesa.ipn_received` lines: direct Paybill payments arrive here (log-only, not credited).
- Duplicate callbacks must be no-ops (`reason already_recorded`).
- Over-balance callback (customer pays after cash landed first): applied capped at
  balance; excess logged in `mpesa.overpayment` — reconcile manually, never paid out.

## 6. Failure drills (pick two)

- Cancel the prompt on the phone → order shows CANCELLED, no payment row.
- Wrong PIN a few times → TIMEOUT/FAILED state, no payment row.
- Kill order-service mid-flight → restart; ask customer to retry; compare-and-set
  persist prevents double linkages.

## 7. Rollback

- Set `"boutique": false` (or `default: false`) for `payments.mpesa_stk` —
  the panel disappears within ~30s. No data cleanup needed: pending prompts
  settle on their own and are refused for recording once the sale leaves
  PENDING/ON_HOLD… (they do not rewrite history; reconcile by statement).

## 8. Go live (not now — needs owner's go)

Swap `.env` to production Buni (`KCB_BASE_URL=https://api.buni.kcbgroup.com` +
production KCB_CONSUMER_KEY/SECRET + production routeCode + the KCB IPN PEM),
keep `payments.mpesa_stk` boutique-only, repeat §4 with a real KSh 100 sale,
then widen the flag. Receipt reference question (D9) still open — decide before
printing receipts for M-Pesa sales.
