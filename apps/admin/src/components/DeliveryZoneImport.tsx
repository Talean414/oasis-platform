'use client';
import { useState } from 'react';
import { api, describeError } from '../services/api';
import styles from './DeliveryPanel.module.css';

type PreviewRow = { row: { line: number; carrierCode: string; countyCode: string; town: string; rateZone: string; name: string; landmark: string; phone: string | null; transitText: string }; carrier: { active: boolean }; location: { active: boolean; rateZone: string | null } | null; route: { active: boolean; transitText: string } | null; station: { active: boolean; landmark: string; phone: string | null } | null; linked: boolean; hasRates: boolean };
type Preview = { previewHash: string; originWasActive: boolean; rows: PreviewRow[] };
export function DeliveryZoneImport() {
  const [csv, setCsv] = useState(''); const [filename, setFilename] = useState(''); const [preview, setPreview] = useState<Preview | null>(null); const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [notice, setNotice] = useState('');
  async function select(file?: File) {
    setCsv(''); setFilename(''); setPreview(null); setError(''); setNotice('');
    if (!file) return; if (file.size > 256000) { setError('CSV is too large (maximum 256 KB).'); return; }
    try { setCsv(await file.text()); setFilename(file.name); } catch { setError('Could not read file.'); }
  }
  async function run(dryRun: boolean) {
    setBusy(true); setError(''); setNotice('');
    try {
      const { data } = await api.post<Preview>('/delivery/zones/import', { csv, dryRun, ...(dryRun ? {} : { previewHash: preview?.previewHash }) });
      if (dryRun) setPreview(data); else { setCsv(''); setFilename(''); setPreview(null); setNotice(`Applied ${data.rows.length} route and station rows.`); }
    } catch (e) { setPreview(null); setError(describeError(e, 'Import failed; no changes were applied.')); }
    finally { setBusy(false); }
  }
  return <section className={styles.form}><h3>Import zones, routes and stations</h3>
    <p>CSV columns: carrier_code, county_code, town_name, rate_zone, branch_name, landmark_address, phone_number, transit_text. Maximum 500 rows. Use an existing carrier code and three-digit county code.</p>
    <p>Applying activates the Oyugis origin and the listed towns, stations and routes; it can make existing routes visible. It does not activate carriers, add rates or enable door delivery. Review coverage, transit times and station details before applying.</p>
    <label>Zone route CSV <input type="file" accept=".csv,text/csv" disabled={busy} onChange={(e) => void select(e.target.files?.[0])} /></label>
    {filename && <p>Selected: {filename}</p>}{error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    <button type="button" disabled={!csv || busy} onClick={() => void run(true)}>Preview routes</button>
    {preview && <><p>Nothing saved yet. Oyugis origin is currently {preview.originWasActive ? 'active' : 'inactive and will be activated'}.</p>
      <ul>{preview.rows.map(({ row, carrier, location, route, station, hasRates }) => <li key={row.line}>
        Line {row.line}: {row.carrierCode} · {row.countyCode} {row.town} · {row.rateZone} · {row.name}, {row.landmark}{row.phone ? ` · ${row.phone}` : ''} · {row.transitText}.
        {' '}{location ? 'Existing town' : 'New town'}; {route ? `existing route, previously ${route.transitText}` : 'new route'}; {station ? `existing station, previously ${station.landmark}, ${station.phone ?? 'no phone'}` : 'new station'}.
        {!carrier.active && ' Carrier inactive: customers cannot see this route until an admin enables it.'}{!hasRates && ' No zone rates configured: customer estimates unavailable.'}
      </li>)}</ul>
      <button type="button" disabled={busy} onClick={() => void run(false)}>Apply and activate reviewed routes</button></>}
  </section>;
}
