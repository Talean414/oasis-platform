'use client';
import { useCallback, useEffect, useState } from 'react';
import { api, describeError } from '../services/api';
import styles from './DeliveryPanel.module.css';

type Rate = { minWeightGrams: number; maxWeightGrams: number | null; includedWeightGrams: number; baseFeeCents: number; extraKgFeeCents: number; packagingFeeCents: number };
type Carrier = { id: string; name: string; code: string; active: boolean; version: number };
type Card = { carrierId: string; rateZone: string; version: number; rates: Rate[] };
const zones = ['LOCAL_OYUGIS', 'HIGHWAY_NEAR', 'CORRIDOR_MAJOR', 'COAST_LONG', 'REMOTE_UPCOUNTRY'];
export function DeliveryZoneCards() {
  const [carriers, setCarriers] = useState<Carrier[]>([]); const [cards, setCards] = useState<Card[]>([]);
  const [carrier, setCarrier] = useState(''); const [zone, setZone] = useState(''); const [error, setError] = useState(''); const [hasMore, setHasMore] = useState(false);
  const load = useCallback(async () => {
    try { const { data } = await api.get<{ carriers: Carrier[]; cards: Card[]; hasMore: boolean }>('/delivery/zone-cards'); setCarriers(data.carriers); setCards(data.cards); setHasMore(data.hasMore); setError(''); }
    catch (e) { setError(describeError(e, 'Could not load zone rate cards.')); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  const card = cards.find((x) => x.carrierId === carrier && x.rateZone === zone);
  const selectedCarrier = carriers.find((c) => c.id === carrier);
  async function toggleCarrier() {
    if (!selectedCarrier || !window.confirm(`${selectedCarrier.active ? 'Disable' : 'Enable'} ${selectedCarrier.name}? This affects all its configured routes.`)) return;
    try { await api.put(`/delivery/carriers/${selectedCarrier.id}/active`, { active: !selectedCarrier.active, version: selectedCarrier.version }); await load(); }
    catch (e) { setError(describeError(e, 'Could not update carrier; reload if it changed.')); }
  }
  return <section><h3>Carrier zone rate cards</h3>
    <p>Draft configuration only: these rates do not yet power customer quotes or checkout. Confirm rates and coverage before use.</p>
    {error && <p role="alert">{error} <button onClick={() => void load()}>Retry</button></p>}{hasMore && <p>Only the first 100 carriers and 500 cards are shown.</p>}
    {!error && carriers.length === 0 && <p>No carriers configured yet.</p>}
    <label>Carrier <select value={carrier} onChange={(e) => setCarrier(e.target.value)}><option value="">Choose carrier</option>{carriers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.code}){c.active ? '' : ' — inactive'}</option>)}</select></label>
    {selectedCarrier && <p><button type="button" onClick={() => void toggleCarrier()}>{selectedCarrier.active ? 'Disable carrier' : 'Enable carrier'}</button> This affects all its configured routes.</p>}
    {carrier && <label>Zone <select value={zone} onChange={(e) => setZone(e.target.value)}><option value="">Choose zone</option>{zones.map((z) => <option key={z} value={z}>{z}</option>)}</select></label>}
    {carrier && zone && <ZoneForm key={`${carrier}-${zone}-${card?.version ?? 0}`} carrier={carrier} zone={zone} card={card} reload={load} />}
  </section>;
}
function ZoneForm({ carrier, zone, card, reload }: { carrier: string; zone: string; card?: Card; reload: () => Promise<void> }) {
  const [rates, setRates] = useState<Rate[]>(card?.rates ?? []); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  function change(i: number, patch: Partial<Rate>) { setRates((old) => old.map((r, n) => n === i ? { ...r, ...patch } : r)); }
  async function save() {
    setBusy(true); setError('');
    try { await api.put(`/delivery/zone-cards/${carrier}/${zone}`, { version: card?.version ?? 0, rates }); await reload(); }
    catch (e) { setError(describeError(e, 'Could not save zone rates; reload if another admin changed them.')); }
    finally { setBusy(false); }
  }
  return <form className={styles.form} onSubmit={(e) => { e.preventDefault(); void save(); }}>
    <p>Values are in grams and Kenyan cents. Base covers the included allowance. Extra fee applies per started kg only above the included allowance, within a configured bracket. Ranges are inclusive and must not overlap.</p>
    {rates.map((r, i) => <fieldset className={styles.tier} key={i}><legend>Band {i + 1}</legend>
      <label>Minimum grams <input required type="number" min="1" step="1" value={r.minWeightGrams} onChange={(e) => change(i, { minWeightGrams: e.target.valueAsNumber })} /></label>
      <label>Maximum grams (blank = no limit) <input type="number" min="1" step="1" value={r.maxWeightGrams ?? ''} onChange={(e) => change(i, { maxWeightGrams: e.target.value === '' ? null : e.target.valueAsNumber })} /></label>
      <label>Included grams <input required type="number" min="0" step="1" value={r.includedWeightGrams} onChange={(e) => change(i, { includedWeightGrams: e.target.valueAsNumber })} /></label>
      <label>Base fee (cents) <input required type="number" min="0" step="1" value={r.baseFeeCents} onChange={(e) => change(i, { baseFeeCents: e.target.valueAsNumber })} /></label>
      <label>Extra per kg (cents) <input required type="number" min="0" step="1" value={r.extraKgFeeCents} onChange={(e) => change(i, { extraKgFeeCents: e.target.valueAsNumber })} /></label>
      <label>Packaging (cents) <input required type="number" min="0" step="1" value={r.packagingFeeCents} onChange={(e) => change(i, { packagingFeeCents: e.target.valueAsNumber })} /></label>
      <button type="button" onClick={() => setRates(rates.filter((_, n) => n !== i))}>Remove band</button>
    </fieldset>)}
    {error && <p role="alert">{error}</p>}
    <div><button type="button" onClick={() => setRates([...rates, { minWeightGrams: 1, maxWeightGrams: 5000, includedWeightGrams: 5000, baseFeeCents: 0, extraKgFeeCents: 0, packagingFeeCents: 0 }])}>Add band</button> <button disabled={busy}>Save zone card</button></div>
  </form>;
}
