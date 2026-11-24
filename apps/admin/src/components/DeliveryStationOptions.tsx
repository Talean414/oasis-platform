'use client';
import { useCallback, useEffect, useState } from 'react';
import { api, describeError } from '../services/api';

type Station = { id: string; carrier: string; county: string; town: string; name: string; active: boolean; supportsPickup: boolean; supportsDoor: boolean; serviceVersion: number };
type Page = { items: Station[]; nextCursor: string | null };
export function DeliveryStationOptions() {
  const [page, setPage] = useState<Page | null>(null); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const load = useCallback(async (cursor?: string) => { setBusy(true); try { const { data } = await api.get<Page>('/delivery/station-options', { params: cursor ? { cursor } : {} }); setPage(data); setError(''); } catch (e) { setError(describeError(e, 'Could not load stations.')); } finally { setBusy(false); } }, []);
  useEffect(() => { void load(); }, [load]);
  async function save(s: Station) { setBusy(true); try { await api.put(`/delivery/station-options/${s.id}`, { active: s.active, supportsPickup: s.supportsPickup, supportsDoor: s.supportsDoor, version: s.serviceVersion }); await load(); } catch (e) { setError(describeError(e, 'Could not save station options; reload if changed elsewhere.')); setBusy(false); } }
  function patch(id: string, v: Partial<Station>) { setPage((old) => old && { ...old, items: old.items.map((s) => s.id === id ? { ...s, ...v } : s) }); }
  return <section><h3>Station service options</h3>
    <p>Door delivery is switched off for launch. Only confirmed pickup stations can be enabled.</p>
    {error && <p role="alert">{error} <button type="button" onClick={() => void load()}>Reload</button></p>}
    <button type="button" disabled={busy} onClick={() => void load()}>Refresh stations</button>
    {page && !page.items.length && <p>No stations on this page.</p>}
    {page?.items.map((s) => <fieldset key={`${s.id}-${s.serviceVersion}`}><legend>{s.carrier} · {s.county}, {s.town} · {s.name}</legend>
      <label><input type="checkbox" checked={s.active} onChange={(e) => patch(s.id, { active: e.target.checked })} /> Station active</label>{' '}
      <label><input type="checkbox" checked={s.supportsPickup} onChange={(e) => patch(s.id, { supportsPickup: e.target.checked })} /> Station pickup</label>{' '}
      <button type="button" disabled={busy || (s.active && !s.supportsPickup)} onClick={() => void save(s)}>Save</button>
    </fieldset>)}
    {page?.nextCursor && <button type="button" disabled={busy} onClick={() => void load(page.nextCursor!)}>Next page</button>}
  </section>;
}
