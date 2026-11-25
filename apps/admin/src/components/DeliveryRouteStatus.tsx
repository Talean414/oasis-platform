'use client';
import { useCallback, useEffect, useState } from 'react';
import { api, describeError } from '../services/api';
type Route = { id: string; carrier: string; origin: string; destination: string; active: boolean; statusVersion: number };
export function DeliveryRouteStatus() {
  const [routes, setRoutes] = useState<Route[]>([]); const [error, setError] = useState(''); const [more, setMore] = useState(false);
  const load = useCallback(async () => { try { const { data } = await api.get<{ items: Route[]; hasMore: boolean }>('/delivery/route-rate-cards'); setRoutes(data.items); setMore(data.hasMore); setError(''); } catch (e) { setError(describeError(e, 'Unable to load routes.')); } }, []);
  useEffect(() => { void load(); }, [load]);
  async function toggle(r: Route) {
    if (!window.confirm(`${r.active ? 'Disable' : 'Enable'} ${r.carrier}: ${r.origin} to ${r.destination}?`)) return;
    try { await api.put(`/delivery/routes/${r.id}/active`, { active: !r.active, version: r.statusVersion }); await load(); } catch (e) { setError(describeError(e, 'Could not change route; reload if changed elsewhere.')); }
  }
  return <section><h3>Route availability</h3><p>A route is visible only when its carrier, origin, destination, station and zone card are also active/configured. Route changes are audited.</p>
    {error && <p role="alert">{error} <button onClick={() => void load()}>Retry</button></p>}{more && <p>Only the first 100 routes are shown.</p>}
    {!routes.length && !error && <p>No routes configured.</p>}
    {routes.map((r) => <p key={r.id}>{r.carrier}: {r.origin} → {r.destination} — {r.active ? 'enabled' : 'disabled'} <button type="button" onClick={() => void toggle(r)}>{r.active ? 'Disable' : 'Enable'}</button></p>)}
  </section>;
}
