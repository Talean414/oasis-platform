'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, describeError } from '../services/api';
import styles from './DeliveryPanel.module.css';

type Issue = { orderId: string; status: string; since: string; paymentActivity?: boolean };
type PaymentPreparation = { orderId: string; preparationId: string; state: 'PREPARED' | 'SENDING' | 'UNKNOWN'; since: string; promptKes: string; providerOrderReference: string | null; providerCheckoutRequestId: string | null; providerMerchantRequestId: string | null };
type Issues = { pendingReleases: { items: Issue[]; hasMore: boolean }; expiredOrders: { items: Issue[]; hasMore: boolean }; paymentPreparations: { items: PaymentPreparation[]; hasMore: boolean } };

type Unresolved = { items: { orderId: string; status: string; mpesaStkStatus: string; mpesaCheckoutRequestId: string | null; updatedAt: string; total: string }[]; nextOrderId: string | null };
type Observation = { checkoutRequestId: string; merchantRequestId: string | null; resultCode: number; amountCents: string | null; receiptNumber: string | null; receivedAt: string };
type Unlinked = { items: { paymentId: string; orderId: string; amountTendered: string; amountApplied: string; createdAt: string; stkStatus: string | null }[]; nextPaymentId: string | null };

export function CheckoutIssues() {
  const [observations, setObservations] = useState<{ orderId: string; items: Observation[]; hasMore: boolean } | null>(null);
  const [observationError, setObservationError] = useState('');
  async function loadObservations(id: string) {
    setObservations(null); setObservationError('');
    try { const result = await api.get<{ verified: false; items: Observation[]; hasMore: boolean }>(`/storefront/reconciliation/orders/${encodeURIComponent(id)}/stk-observations`); setObservations({ orderId: id, ...result.data }); }
    catch (e) { setObservationError(describeError(e, 'Could not load callback observations.')); }
  }
  const [prompts, setPrompts] = useState<Unresolved | null>(null); const [promptsError, setPromptsError] = useState(''); const [promptsLoading, setPromptsLoading] = useState(false);
  const loadPrompts = useCallback(async (cursor?: string) => {
    setPromptsLoading(true);
    try { const result = await api.get<Unresolved>('/storefront/reconciliation/unresolved-prompts', { params: cursor ? { afterOrderId: cursor } : {} }); setPrompts(result.data); setPromptsError(''); }
    catch (e) { setPrompts(null); setPromptsError(describeError(e, 'Could not load unresolved prompts.')); }
    finally { setPromptsLoading(false); }
  }, []);
  const [unlinked, setUnlinked] = useState<Unlinked | null>(null);
  const [unlinkedError, setUnlinkedError] = useState('');
  const [unlinkedLoading, setUnlinkedLoading] = useState(false);
  const loadUnlinked = useCallback(async (cursor?: string) => {
    setUnlinkedLoading(true);
    try { const result = await api.get<Unlinked>('/storefront/reconciliation/unlinked-payments', { params: cursor ? { afterPaymentId: cursor } : {} }); setUnlinked(result.data); setUnlinkedError(''); }
    catch (e) { setUnlinked(null); setUnlinkedError(describeError(e, 'Could not load reconciliation report.')); }
    finally { setUnlinkedLoading(false); }
  }, []);
  const [data, setData] = useState<Issues | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    try { const response = await api.get<Issues>('/storefront/checkout/issues'); setData(response.data); setError(''); }
    catch (e) { setData(null); setError(describeError(e, 'Could not load checkout recovery issues.')); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); void loadUnlinked(); void loadPrompts(); }, [load, loadUnlinked, loadPrompts]);
  return <section className={styles.form} aria-label="Checkout recovery">
    <h3>Checkout recovery</h3>
    <p>Read-only. The recovery worker retries unpaid cancellations and stock releases. Investigate payment activity against the payment provider and check stock before taking action. This view does not verify payments or change orders.</p>
    <button type="button" disabled={loading} onClick={() => void load()}>{loading ? 'Loading…' : 'Refresh'}</button>
    {error && <p role="alert">{error}</p>}
    <h4>Unresolved boutique till prompts</h4>
    <p>These attempts may have reached KCB. Do not resend, cancel or take another payment without independent reconciliation. This view cannot resolve an attempt.</p>
    <button type="button" disabled={promptsLoading} onClick={() => void loadPrompts()}>Refresh prompts</button>
    {promptsError && <p role="alert">{promptsError}</p>}
    {prompts && <>{prompts.items.length ? <ul>{prompts.items.map((item) => <li key={item.orderId}><button type="button" onClick={() => void loadObservations(item.orderId)}>View callbacks</button> Order {item.orderId} · {item.mpesaStkStatus} · KES {item.total} · updated {new Date(item.updatedAt).toLocaleString()}{item.mpesaCheckoutRequestId ? ` · checkout ${item.mpesaCheckoutRequestId}` : ' · no checkout identifier recorded'}</li>)}</ul> : <p>No unresolved prompts on this page.</p>}{prompts.nextOrderId && <button type="button" disabled={promptsLoading} onClick={() => void loadPrompts(prompts.nextOrderId!)}>Next prompts</button>}</>}
    {observationError && <p role="alert">{observationError}</p>}
    {observations && <><h4>Callback observations for {observations.orderId}</h4><p>Unsigned and unverified—even a success or matching receipt is not proof of payment. Compare independently with KCB; checkout IDs may be missing after a lost response.</p>{observations.items.length ? <ul>{observations.items.map((o, i) => <li key={`${o.checkoutRequestId}-${i}`}>{new Date(o.receivedAt).toLocaleString()} · result {o.resultCode} · checkout {o.checkoutRequestId}{o.merchantRequestId ? ` · merchant ${o.merchantRequestId}` : ''}{o.amountCents ? ` · ${o.amountCents} cents` : ''}{o.receiptNumber ? ` · claimed receipt ${o.receiptNumber}` : ''}</li>)}</ul> : <p>No linked observations found.</p>}{observations.hasMore && <p>Only the latest 50 observations are shown.</p>}</>}
    <h4>Unlinked boutique M-Pesa payments</h4>
    <p>Read-only live scan of boutique till and storefront M-Pesa payments without a provider ledger allocation. These are not necessarily errors or duplicates. Check provider statements independently; repeat from the first page after activity stops. This does not cover unclaimed IPNs or pending prompts.</p>
    <button type="button" disabled={unlinkedLoading} onClick={() => void loadUnlinked()}>Refresh from first page</button>
    {unlinkedError && <p role="alert">{unlinkedError}</p>}
    {unlinked && <>{unlinked.items.length ? <ul>{unlinked.items.map((item) => <li key={item.paymentId}>Order {item.orderId} · payment {item.paymentId} · tendered KES {item.amountTendered}, applied KES {item.amountApplied} · {new Date(item.createdAt).toLocaleString()} · STK {item.stkStatus ?? 'none'}</li>)}</ul> : <p>No unlinked payments on this page.</p>}{unlinked.nextPaymentId && <button type="button" disabled={unlinkedLoading} onClick={() => void loadUnlinked(unlinked.nextPaymentId!)}>Next page</button>}</>}
    {data && <>
      <h4>Payment preparations and uncertain claims</h4>
      <p>A preparation has not sent a prompt. A sending or unknown claim may have sent one; do not resend or assume payment without provider reconciliation. Checkout payment is not enabled.</p>
      {data.paymentPreparations.items.length === 0 ? <p>No active preparations or claims found.</p> : <ul>{data.paymentPreparations.items.map((item) => <li key={item.preparationId}><button type="button" onClick={() => void loadObservations(item.orderId)}>View callbacks</button> Order {item.orderId} · {item.state} since {new Date(item.since).toLocaleString()} · planned prompt KES {item.promptKes}. {item.state === 'PREPARED' ? 'No prompt sent by this preparation.' : 'Outcome uncertain; investigate before any payment or cancellation.'} {item.providerOrderReference && `Order reference: ${item.providerOrderReference}.`} {item.providerCheckoutRequestId && `Checkout ID: ${item.providerCheckoutRequestId}.`} {item.providerMerchantRequestId && `Merchant ID: ${item.providerMerchantRequestId}.`}</li>)}</ul>}
      {data.paymentPreparations.hasMore && <p role="alert">Showing at most 100 claims and preparations; additional records need investigation.</p>}
      <h4>Stock release pending</h4>
      {data.pendingReleases.items.length === 0 ? <p>No pending releases found.</p> : <ul>{data.pendingReleases.items.map((issue) => <li key={issue.orderId}>Order {issue.orderId} — {issue.status}; cancellation requested {new Date(issue.since).toLocaleString()}</li>)}</ul>}
      {data.pendingReleases.hasMore && <p role="alert">Showing the oldest 100 only; additional releases need investigation.</p>}
      <h4>Orders with expired holds</h4>
      {data.expiredOrders.items.length === 0 ? <p>No pending orders with expired holds found.</p> : <ul>{data.expiredOrders.items.map((issue) => <li key={issue.orderId}>Order {issue.orderId} — expired {new Date(issue.since).toLocaleString()}; {issue.paymentActivity ? 'payment activity or preparation recorded: investigation required' : 'no payment activity recorded: worker will retry'}</li>)}</ul>}
      {data.expiredOrders.hasMore && <p role="alert">Showing the oldest 100 only; additional expired orders need investigation.</p>}
    </>}
  </section>;
}
