'use client';
import { useState } from 'react';
import { api, describeError } from '../services/api';
import styles from './DeliveryPanel.module.css';

type Result = { previewHash: string; created: number; updated: number; changes: { line: number; action: 'CREATE' | 'UPDATE'; previous: { landmark: string; phone: string | null; active: boolean } | null; current: { carrierCode: string; county: string; town: string; name: string; landmark: string; phone: string | null } }[] };
export function DeliveryStationImport() {
  const [csv, setCsv] = useState(''); const [name, setName] = useState(''); const [preview, setPreview] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [notice, setNotice] = useState('');
  async function select(file?: File) {
    setPreview(null); setError(''); setNotice(''); setCsv(''); setName('');
    if (!file) return;
    if (file.size > 256000) { setError('Choose a CSV file smaller than 256 KB.'); return; }
    try { setCsv(await file.text()); setName(file.name); } catch { setError('Could not read this file.'); }
  }
  async function run(dryRun: boolean) {
    setBusy(true); setError(''); setNotice('');
    try {
      const { data } = await api.post<Result>('/delivery/stations/import', { csv, dryRun, ...(dryRun ? {} : { previewHash: preview?.previewHash }) });
      if (dryRun) setPreview(data);
      else { setPreview(null); setCsv(''); setName(''); setNotice(`Imported ${data.created} new and ${data.updated} updated stations.`); }
    } catch (e) { setPreview(null); setError(describeError(e, 'Import failed; no stations were changed.')); }
    finally { setBusy(false); }
  }
  return <section className={styles.form}><h3>Import carrier stations</h3>
    <p>CSV columns in order: carrier_code, county, town, branch_name, landmark, phone. Use an existing carrier code and an existing town and county code or exact name. Phone is optional; quote fields containing commas. Maximum 500 rows.</p>
    <p>New stations remain inactive and are not connected to any route. Import updates only the landmark and phone of a matching station, not rates or coverage. Review verified data before applying.</p>
    <label>Station CSV <input type="file" accept=".csv,text/csv" disabled={busy} onChange={(e) => void select(e.target.files?.[0])} /></label>
    {name && <p>Selected: {name}</p>}{error && <p role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    <button type="button" disabled={!csv || busy} onClick={() => void run(true)}>Preview import</button>
    {preview && <><p>Preview: {preview.created} new, {preview.updated} updates. Nothing has been saved yet.</p>
      <ul>{preview.changes.map((c) => <li key={c.line}>Line {c.line}: {c.action === 'CREATE' ? 'New' : 'Update'} — {c.current.carrierCode} · {c.current.county}, {c.current.town} · {c.current.name}, {c.current.landmark}{c.current.phone ? ` · ${c.current.phone}` : ''}{c.previous && <span> (previous: {c.previous.landmark}, {c.previous.phone ?? 'no phone'}; {c.previous.active ? 'active' : 'inactive'})</span>}</li>)}</ul>
      <button type="button" disabled={busy} onClick={() => void run(false)}>Apply import</button></>}
  </section>;
}
