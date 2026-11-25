'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, describeError } from '../services/api';
import { toast } from '../store/toast.store';
import styles from './DeliveryPanel.module.css';

type Settings = { catalogueEnabled: boolean; pickupEnabled: boolean; deliveryEnabled: boolean; version: number; updatedBy: string | null; updatedAt: string };
export function StorefrontSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    try { const response = await api.get<Settings>('/storefront/settings'); setSettings(response.data); setError(''); }
    catch (err) { setError(describeError(err, 'Could not load storefront settings.')); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  async function save() {
    if (!settings) return;
    setBusy(true);
    try {
      const response = await api.put<Settings>('/storefront/settings', { catalogueEnabled: settings.catalogueEnabled, pickupEnabled: settings.pickupEnabled, deliveryEnabled: settings.deliveryEnabled, version: settings.version });
      setSettings(response.data); toast.success('Storefront preferences saved.');
    } catch (err: any) {
      if (err?.response?.status === 409) { await load(); toast.error('Settings changed elsewhere. Latest values loaded; review and save again.'); }
      else toast.error(describeError(err, 'Could not save storefront settings.'));
    } finally { setBusy(false); }
  }
  return <section className={styles.form} aria-label="Storefront capabilities">
    <h3>Storefront capabilities</h3>
    <p>Catalogue browsing also requires the separate storefront safety flag to be on. When delivery estimates are off, customers are asked to contact us about delivery. Turning pickup or delivery on does not enable ordering or payment yet.</p>
    {error && <p role="alert">{error} <button type="button" onClick={load}>Retry</button></p>}
    {!error && !settings && <p>Loading storefront settings…</p>}
    {settings && <>
      <label><input type="checkbox" checked={settings.catalogueEnabled} onChange={(e) => setSettings({ ...settings, catalogueEnabled: e.target.checked })} /> Allow catalogue browsing</label>
      <label><input type="checkbox" checked={settings.pickupEnabled} onChange={(e) => setSettings({ ...settings, pickupEnabled: e.target.checked })} /> Prepare boutique pickup</label>
      <label><input type="checkbox" checked={settings.deliveryEnabled} onChange={(e) => setSettings({ ...settings, deliveryEnabled: e.target.checked })} /> Enable delivery estimates</label>
      <button type="button" disabled={busy} onClick={save}>Save storefront preferences</button>
    </>}
  </section>;
}
