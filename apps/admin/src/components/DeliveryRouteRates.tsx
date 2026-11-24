'use client';
import { useCallback, useEffect, useState } from 'react';
import { api, describeError } from '../services/api';
import styles from './DeliveryPanel.module.css';

type Rate = { minWeightGrams: number; maxWeightGrams: number | null; baseFeeCents: number; extraKgFeeCents: number; packagingFeeCents: number };
type Route = { id: string; carrier: string; origin: string; destination: string; active: boolean; rateVersion: number; rates: Rate[] };

export function DeliveryRouteRates() {
  const [routes, setRoutes] = useState<Route[]>([]); const [selected, setSelected] = useState('');
  const [error, setError] = useState(''); const [hasMore, setHasMore] = useState(false); const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    try { const { data } = await api.get<{ items: Route[]; hasMore: boolean }>('/delivery/route-rate-cards'); setRoutes(data.items); setHasMore(data.hasMore); setError(''); }
    catch (e) { setError(describeError(e, 'Could not load route rate cards.')); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  const route = routes.find((r) => r.id === selected);
  return <section><h3>New delivery route rate cards</h3>
    <p>Preview engine only: these rates do not yet affect the current storefront estimator or checkout. Routes and stations must first be configured and verified.</p>
    {loading && <p>Loading…</p>}{error && <p role="alert">{error} <button onClick={() => void load()}>Retry</button></p>}
    {hasMore && <p>Only the first 100 routes are shown; additional routes need operational tooling.</p>}
    {!loading && !error && routes.length === 0 && <p>No routes are configured yet.</p>}
    {routes.length > 0 && <label>Route <select value={selected} onChange={(e) => setSelected(e.target.value)}><option value="">Choose route</option>{routes.map((r) => <option value={r.id} key={r.id}>{r.carrier}: {r.origin} → {r.destination}{r.active ? '' : ' (inactive)'}</option>)}</select></label>}
    {route && <RouteForm key={`${route.id}-${route.rateVersion}`} route={route} reload={load} />}
  </section>;
}
function RouteForm({ route, reload }: { route: Route; reload: () => Promise<void> }) {
  const [rates, setRates] = useState<Rate[]>(route.rates); const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [saved, setSaved] = useState(false);
  const change = (i: number, patch: Partial<Rate>) => setRates((old) => old.map((r, n) => n === i ? { ...r, ...patch } : r));
  async function save() {
    setBusy(true); setError(''); setSaved(false);
    try { await api.put(`/delivery/route-rate-cards/${route.id}`, { version: route.rateVersion, rates }); setSaved(true); await reload(); }
    catch (e) { setError(describeError(e, 'Could not save rates; reload if changed elsewhere.')); }
    finally { setBusy(false); }
  }
  return <form className={styles.form} onSubmit={(e) => { e.preventDefault(); void save(); }}>
    <p>Amounts in Kenyan cents. The base covers the minimum weight; each started extra kg adds the extra-kg fee. Ranges are inclusive and may not overlap.</p>
    {rates.map((r, i) => <fieldset className={styles.tier} key={i}><legend>Tier {i + 1}</legend>
      <label>Minimum grams <input type="number" min="1" step="1" required value={r.minWeightGrams} onChange={(e) => change(i, { minWeightGrams: e.target.valueAsNumber })} /></label>
      <label>Maximum grams (blank = no limit) <input type="number" min="1" step="1" value={r.maxWeightGrams ?? ''} onChange={(e) => change(i, { maxWeightGrams: e.target.value === '' ? null : e.target.valueAsNumber })} /></label>
      <label>Base fee (cents) <input type="number" min="0" step="1" required value={r.baseFeeCents} onChange={(e) => change(i, { baseFeeCents: e.target.valueAsNumber })} /></label>
      <label>Per extra kg (cents) <input type="number" min="0" step="1" required value={r.extraKgFeeCents} onChange={(e) => change(i, { extraKgFeeCents: e.target.valueAsNumber })} /></label>
      <label>Packaging fee (cents) <input type="number" min="0" step="1" required value={r.packagingFeeCents} onChange={(e) => change(i, { packagingFeeCents: e.target.valueAsNumber })} /></label>
      <button type="button" onClick={() => setRates((old) => old.filter((_, n) => n !== i))}>Remove tier</button>
    </fieldset>)}
    {error && <p role="alert">{error}</p>}{saved && <p role="status">Rates saved.</p>}
    <div><button type="button" onClick={() => setRates([...rates, { minWeightGrams: 1, maxWeightGrams: null, baseFeeCents: 0, extraKgFeeCents: 0, packagingFeeCents: 0 }])}>Add tier</button> <button disabled={busy}>Save rates</button></div>
  </form>;
}
