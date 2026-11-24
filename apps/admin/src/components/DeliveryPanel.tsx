'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, describeError } from '../services/api';
import { toast } from '../store/toast.store';
import styles from './DeliveryPanel.module.css';
import { StorefrontSettings } from './StorefrontSettings';
import { DeliveryPacking } from './DeliveryPacking';
import { CheckoutIssues } from './CheckoutIssues';
import { StorefrontDispatch } from './StorefrontDispatch';
import { DeliveryStationImport } from './DeliveryStationImport';
import { DeliveryZoneCards } from './DeliveryZoneCards';
import { DeliveryZoneImport } from './DeliveryZoneImport';
import { DeliveryRouteStatus } from './DeliveryRouteStatus';
import { DeliveryStationOptions } from './DeliveryStationOptions';

type Tier = { minWeightGrams: number; maxWeightGrams: number | null; bulky: boolean; feeCents: number };
type Branch = { id: string; name: string; town: string; enabled: boolean; tiers: Tier[] };
type Channel = { id: string; name: string; method: 'BUS' | 'COURIER' | 'RIDER' | 'PICKUP'; enabled: boolean; handlingFeeCents: number; branches: Branch[] };
type ChannelInput = Pick<Channel, 'name' | 'method' | 'enabled' | 'handlingFeeCents'>;
type BranchInput = Pick<Branch, 'name' | 'town' | 'enabled'>;
const emptyChannel: ChannelInput = { name: '', method: 'BUS', enabled: false, handlingFeeCents: 0 };
const emptyBranch: BranchInput = { name: '', town: '', enabled: false };

export function DeliveryPanel() {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [channelId, setChannelId] = useState('');
  const [branchId, setBranchId] = useState('');
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    try { const { data } = await api.get<Channel[]>('/delivery/config'); setChannels(data); setError(''); }
    catch (e) { setError(describeError(e, 'Could not load delivery settings.')); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  const channel = channels.find((x) => x.id === channelId);
  const branch = channel?.branches.find((x) => x.id === branchId);
  async function save(action: () => Promise<unknown>) {
    setBusy(true);
    try { await action(); await load(); toast.success('Delivery settings saved.'); }
    catch (e) { toast.error(describeError(e, 'Could not save delivery settings.')); }
    finally { setBusy(false); }
  }
  return <section className={styles.root}>
    <h2>Storefront & delivery settings</h2>
    <StorefrontSettings />
    <CheckoutIssues />
    <StorefrontDispatch />
    <DeliveryPacking />
    <DeliveryZoneCards />
    <DeliveryRouteStatus />
    <DeliveryStationOptions />
    <DeliveryZoneImport />
    <DeliveryStationImport />
    <p>Configure confirmed carrier routes and tariffs. These settings do not yet enable storefront checkout. Values are in grams and Kenyan cents (100 cents = KES 1).</p>
    {loading && <p>Loading…</p>}{error && <p role="alert">{error} <button onClick={load}>Retry</button></p>}
    {!loading && !error && <>
      <h3>Channels</h3>
      <label>Choose channel <select value={channelId} onChange={(e) => { setChannelId(e.target.value); setBranchId(''); }}><option value="">New channel</option>{channels.map((c) => <option key={c.id} value={c.id}>{c.name}{c.enabled ? '' : ' (disabled)'}</option>)}</select></label>
      <ChannelForm key={channel?.id ?? 'new'} initial={channel ?? emptyChannel} busy={busy} save={(v) => save(() => channel ? api.put(`/delivery/config/channels/${channel.id}`, v) : api.post('/delivery/config/channels', v))} />
      {channel && <>
        <h3>Destinations for {channel.name}</h3>
        <label>Choose destination <select value={branchId} onChange={(e) => setBranchId(e.target.value)}><option value="">New destination</option>{channel.branches.map((b) => <option key={b.id} value={b.id}>{b.town} — {b.name}{b.enabled ? '' : ' (disabled)'}</option>)}</select></label>
        <BranchForm key={branch?.id ?? `new-${channel.id}`} initial={branch ?? emptyBranch} busy={busy} save={(v) => save(() => branch ? api.put(`/delivery/config/branches/${branch.id}`, v) : api.post(`/delivery/config/channels/${channel.id}/branches`, v))} />
        {branch && <RatesForm key={branch.id} branch={branch} busy={busy} save={(v) => save(() => api.put(`/delivery/config/branches/${branch.id}/tiers`, v))} />}
      </>}
    </>}
  </section>;
}
function ChannelForm({ initial, busy, save }: { initial: ChannelInput; busy: boolean; save: (v: ChannelInput) => void }) {
  const [v, set] = useState<ChannelInput>({ name: initial.name, method: initial.method, enabled: initial.enabled, handlingFeeCents: initial.handlingFeeCents });
  return <form className={styles.form} onSubmit={(e) => { e.preventDefault(); save(v); }}>
    <label>Channel name <input required maxLength={120} value={v.name} onChange={(e) => set({ ...v, name: e.target.value })} /></label>
    <label>Method <select value={v.method} onChange={(e) => set({ ...v, method: e.target.value as ChannelInput['method'] })}><option value="BUS">Bus / shuttle</option><option value="COURIER">Courier</option><option value="RIDER">Local rider</option><option value="PICKUP">Store pickup</option></select></label>
    <label>Handling fee (cents) <input type="number" min="0" step="1" required value={v.handlingFeeCents} onChange={(e) => set({ ...v, handlingFeeCents: e.target.valueAsNumber })} /></label>
    <label><input type="checkbox" checked={v.enabled} onChange={(e) => set({ ...v, enabled: e.target.checked })} /> Channel enabled</label><button disabled={busy}>Save channel</button>
  </form>;
}
function BranchForm({ initial, busy, save }: { initial: BranchInput; busy: boolean; save: (v: BranchInput) => void }) {
  const [v, set] = useState<BranchInput>({ name: initial.name, town: initial.town, enabled: initial.enabled });
  return <form className={styles.form} onSubmit={(e) => { e.preventDefault(); save(v); }}>
    <label>Branch or service area <input required maxLength={120} value={v.name} onChange={(e) => set({ ...v, name: e.target.value })} /></label>
    <label>Town <input required maxLength={120} value={v.town} onChange={(e) => set({ ...v, town: e.target.value })} /></label>
    <label><input type="checkbox" checked={v.enabled} onChange={(e) => set({ ...v, enabled: e.target.checked })} /> Destination enabled</label><button disabled={busy}>Save destination</button>
  </form>;
}
function RatesForm({ branch, busy, save }: { branch: Branch; busy: boolean; save: (v: Tier[]) => void }) {
  const [tiers, setTiers] = useState<Tier[]>(branch.tiers.map(({ minWeightGrams, maxWeightGrams, bulky, feeCents }) => ({ minWeightGrams, maxWeightGrams, bulky, feeCents })));
  function change(index: number, patch: Partial<Tier>) { setTiers((old) => old.map((t, i) => i === index ? { ...t, ...patch } : t)); }
  return <form className={styles.form} onSubmit={(e) => { e.preventDefault(); save(tiers); }}><h3>Rate card: {branch.town} — {branch.name}</h3>
    <p>Both weight boundaries are inclusive. Leave maximum blank for no upper limit. Overlaps are rejected.</p>
    {tiers.map((t, i) => <fieldset key={i} className={styles.tier}><legend>Tier {i + 1}</legend>
      <label>Minimum grams <input type="number" min="1" step="1" required value={t.minWeightGrams} onChange={(e) => change(i, { minWeightGrams: e.target.valueAsNumber })} /></label>
      <label>Maximum grams <input type="number" min="1" step="1" value={t.maxWeightGrams ?? ''} onChange={(e) => change(i, { maxWeightGrams: e.target.value === '' ? null : e.target.valueAsNumber })} /></label>
      <label>Carrier fee (cents) <input type="number" min="0" step="1" required value={t.feeCents} onChange={(e) => change(i, { feeCents: e.target.valueAsNumber })} /></label>
      <label><input type="checkbox" checked={t.bulky} onChange={(e) => change(i, { bulky: e.target.checked })} /> Bulky items</label>
      <button type="button" onClick={() => setTiers(tiers.filter((_, n) => n !== i))}>Remove tier</button>
    </fieldset>)}
    <div><button type="button" onClick={() => setTiers([...tiers, { minWeightGrams: 1, maxWeightGrams: null, bulky: false, feeCents: 0 }])}>Add tier</button> <button disabled={busy}>Save rate card</button></div>
  </form>;
}
