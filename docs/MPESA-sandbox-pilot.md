# M-Pesa (KCB Buni) — sandbox pilot runbook

Goal: one real low-value STK sale at boutique, end to end, on the **sandbox**
(`https://uat.buni.kcbgroup.com`) — before any production traffic. Everything
here happens on the box, not in dev branches. Secrets never enter this repo.

> **Do not launch or run a real payment yet.** The till sender now claims an attempt before sending and blocks further action on uncertain outcomes, but early token-gated callbacks are retained for later review but are not verified, there is no admin resolution workflow, and cross-channel attribution is not wired. Unsigned STK callbacks are not proof of payment. The checked-in boutique flag is OFF, and the gateway/inventory resolvers hard-lock payment enablement; this runbook does not authorize removing those locks or enabling payments. An STK timeout or restart is an unknown outcome, never permission to retry automatically.

## 0. What the code already guarantees

- `payments.mpesa_stk` is OFF in the checked-in config and hard-locked OFF at runtime. The public callback and IPN endpoints are separate from the flag-protected STK initiation route.
- STK route: JWT + `RequireFeature('payments.mpesa_stk')` + branch scope.
- IPN route: RSA-SHA256 verified when `KCB_IPN_PUBLIC_KEY` is set. Verified account IPNs enter the intake ledger; other IPNs remain log-only. Nothing is auto-credited or claimable yet. STK callback route: unsigned by design, gated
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
KCB_ACCOUNT_NUMBER=<KCB-provided sandbox account; do not assume production routing>
KCB_ROUTE_CODE=<from the Buni integration pack — REQUIRED for STK push>
KCB_OPERATION=STKPush
APP_BASE_URL=https://api.shopoasis.ke
KCB_STK_CALLBACK_TOKEN=<long random string, e.g. openssl rand -hex 32>
KCB_IPN_PUBLIC_KEY=<PEM from the Buni pack, \\n-escaped newlines>   # if provided
KCB_CALLBACK_STRICT=true      # do not credit unsigned callbacks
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
- The payment flag cannot be enabled through the manager UI or a runtime override. Production payment enablement is out of scope until the production provider approval, verified callback handling, and reconciliation safeguards are complete; do not remove the server-side lock as part of a catalogue launch.

## 4. The pilot sale

1. Employee app on a dev-client build (or device on Metro), boutique branch.
2. Build a small WHOLESALE/RETAIL cart, send order.
3. In the Payment card: "Or pay with M-Pesa" → enter the **test customer's** Safaricom
   number (sandbox STK goes to registered sandbox MSISDNs — use the number the KCB
   sandbox expects, e.g. the one from your test pack).
4. In strict mode an unsigned callback does not create a payment or complete the sale. Reconcile against the provider statement; the safe automated claim path is not yet enabled.
5. Watch the logs live:
   `docker compose logs -f oasis-order | grep -E 'mpesa\.(stk_initiated|payment_recorded|callback_|ipn_)'`

## 5. What to check / reconcile

- `mpesa.callback_unverified` indicates an unsigned callback. Tolerant mode can record it without independent verification and has not been approved for launch; keep strict mode for the safe path.
- `mpesa.ipn_received` lines: IPNs are never automatically credited. Verified account IPNs are stored for later reconciliation; unverified or other kinds are only logged. No admin claim screen exists yet.
- Duplicate callbacks must be no-ops (`reason already_recorded`).
- Over-balance callback (customer pays after cash landed first): applied capped at
  balance; excess logged in `mpesa.overpayment` — reconcile manually, never paid out.

## 6. Failure drills (pick two)

- Cancel the prompt on the phone → order shows CANCELLED, no payment row.
- Wrong PIN a few times → TIMEOUT/FAILED state, no payment row.
- Kill order-service mid-flight → restart; **do not retry or take another payment** until the outcome has been reconciled with KCB. The till flow claims the attempt before sending, but a lost response may leave the provider identifier unavailable and there is no automated resolution.

## 7. Rollback

- Payment enablement is hard-locked OFF in code and the checked-in Boutique override is false. Do not rely on a UI toggle, file edit, or stale runtime override to control payment activation. No data cleanup needed for the flag itself; pending prompts still require reconciliation against KCB statements.

## 8. Go live (not now — needs owner's go)

Do not enable production payments until the provider confirms the production Buni URL, credentials, routeCode, IPN PEM, payment reference semantics and the shared-Paybill routing format; complete the reconciliation and lost-response safeguards first. The owner supplied Paybill **522522** and account **8089796** for the new routing, but these have not been verified with KCB or configured on the VPS. Set `KCB_PAYBILL_SHORTCODE=522522` and `KCB_ACCOUNT_NUMBER=8089796` in the production environment only after confirmation. Never substitute production account details for the sandbox test pack. Receipt reference question (D9) still open — decide before
printing receipts for M-Pesa sales.

### Unlinked payment report prototype

`ProviderReconciliationReportService` is a read-only boutique-scoped report exposed to authorized admins through the gateway. It lists M-Pesa tenders lacking a provider allocation for
one explicitly supplied branch, with bounded UUID cursor pages; it neither
matches nor changes payments. The order service itself must remain private behind the gateway. It excludes provider references and phone numbers
and cannot by itself prove or disprove duplicate credits. It does not report
unpaid/in-flight prompts or unclaimed IPNs, and a concurrent live scan is not
a consistent snapshot: repeat from the beginning after writes stop before
using it as a completeness check. Existing data, provider statements and KCB
reference mapping still need independent review before enabling claims.

### Internal checkout sandbox sender (not public)

`CheckoutSandboxPaymentService` can send a single prompt after a guest-authorized, stock-checked durable claim, but is not exposed through a controller or customer checkout. It requires the exact UAT base URL, strict callback policy, a callback token of at least 32 characters, route code and other KCB configuration. It stores an order reference and phone before the provider call, and records response identifiers when available. A response or error leaves the attempt UNKNOWN for reconciliation: it never creates a payment, completes the order, releases stock or automatically retries. The admin issues view displays the known provider identifiers. A token-gated callback can arrive before the response is linked; an unverified observation is retained and becomes visible against the order once the matching checkout ID is stored. If the response is lost and no ID is stored, the observation remains unmatched. No callback proves settlement. The reference mapping, a verified attribution workflow, operator resolution of uncertain till prompts, callback linkage, and stock recovery must be resolved before enabling end-to-end or production checkout. Tests mock KCB; no real UAT call has been made.

### Till prompt safety

The till now records SENDING before the provider call and never automatically retries an existing prompt. A failed transport or failed response persistence leaves SENDING or UNKNOWN. Pending, failed, cancelled and unknown attempts block new tender, discount and approval/cancellation changes; even a failure callback is unsigned and does not unlock the sale. The employee UI instructs the cashier to seek reconciliation. The boutique admin view lists unresolved till orders; this is a live, read-only scan, not an automated resolution or proof of payment. Existing historical prompts and tender records still need manual review. Tolerant callback mode is still implemented and can record unsigned success, but has not been approved; strict mode is the safe configuration.

### Unsigned STK observations

When a configured callback token matches, bounded callback details are persisted before looking up the order. Duplicate observations are deduplicated, and a boutique admin can view linked observations by order in the read-only recovery screen. Association is based on a checkout ID, not payment verification: neither the token nor a matching claimed receipt proves payment or proves identity across STK and IPN channels. No callback automatically settles a storefront order. The report omits unmatched observations and shows at most 50 per order; missing or ambiguous identifiers require manual investigation. No retention process is implemented. Protect database access/backups and set a retention policy before deployment. With no configured token, observations are not stored.
