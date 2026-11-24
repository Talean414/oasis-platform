'use client';

import { useEffect, useState } from 'react';
import { api, describeError } from '../services/api';
import { toast } from '../store/toast.store';
import styles from './DeliveryPanel.module.css';

type Product = { id: string; name: string; status: string; variants: { id: string; size: string; sku: string }[] };
type Profile = { variantId: string; weightGrams: number | null; bulky: boolean | null; lengthCm: number | null; widthCm: number | null; heightCm: number | null };
export function DeliveryPacking() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState('');
  const [variant, setVariant] = useState('');
  const [weight, setWeight] = useState('');
  const [bulky, setBulky] = useState(false);
  const [length, setLength] = useState(''); const [width, setWidth] = useState(''); const [height, setHeight] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      const request = query.trim()
        ? api.get('/products/search', { params: { query: query.trim() } })
        : api.get('/products', { params: { status: 'ACTIVE', limit: 100, offset: 0 } });
      request.then(({ data }) => {
        const list = Array.isArray(data) ? data : Array.isArray(data?.products) ? data.products : [];
        if (active) { setProducts(list.filter((p: Product) => p.status === 'ACTIVE')); setError(''); }
      }).catch((err) => { if (active) setError(describeError(err, 'Could not load products.')); });
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [query]);
  useEffect(() => {
    if (!variant) { setWeight(''); setBulky(false); setLength(''); setWidth(''); setHeight(''); return; }
    let active = true; setLoading(true); setError(''); setWeight(''); setLength(''); setWidth(''); setHeight('');
    api.get<Profile>(`/delivery/packing/${encodeURIComponent(variant)}`).then(({ data }) => { if (active) { setWeight(data.weightGrams == null ? '' : String(data.weightGrams)); setBulky(data.bulky ?? false); setLength(data.lengthCm == null ? '' : String(data.lengthCm)); setWidth(data.widthCm == null ? '' : String(data.widthCm)); setHeight(data.heightCm == null ? '' : String(data.heightCm)); } }).catch((err) => { if (active) setError(describeError(err, 'Could not load parcel information.')); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [variant]);
  async function save() {
    const grams = Number(weight);
    if (!Number.isInteger(grams) || grams < 1 || grams > 1000000) { toast.error('Enter a weight between 1 and 1,000,000 grams.'); return; }
    const values = [length, width, height];
    if (values.some(Boolean) && values.some((v) => !v || !Number.isInteger(Number(v)) || Number(v) < 1 || Number(v) > 10000)) { toast.error('Enter all three dimensions between 1 and 10,000 cm, or leave all blank.'); return; }
    const dimensions = values.every(Boolean) ? { lengthCm: Number(length), widthCm: Number(width), heightCm: Number(height) } : null;
    setSaving(true);
    try { await api.put(`/delivery/packing/${encodeURIComponent(variant)}`, { weightGrams: grams, bulky, dimensions }); toast.success('Parcel information saved.'); }
    catch (err) { toast.error(describeError(err, 'Could not save parcel information.')); }
    finally { setSaving(false); }
  }
  const matches = products;
  return <section className={styles.form}>
    <h3>Product parcel information</h3>
    <p>Set weight and dimensions for one unit, excluding the shared outer mailer; mark bulky items per size. Zone pricing adds its own 150 g outer-packaging allowance and requires all dimensions. Verify existing weights before using zone pricing. Checkout is not yet available. Search by product or SKU to find more than the first 100 products.</p>
    {error && <p role="alert">{error}</p>}
    <label>Find a product or SKU <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" /></label>
    <label>Product size <select value={variant} onChange={(e) => setVariant(e.target.value)}><option value="">Select a variant</option>{matches.map((p) => <optgroup key={p.id} label={p.name}>{p.variants.map((v) => <option key={v.id} value={v.id}>{v.size === 'DEFAULT' ? 'One size' : v.size} — {v.sku}</option>)}</optgroup>)}</select></label>
    {variant && <><label>Weight per unit, excluding outer mailer (grams) <input type="number" min="1" max="1000000" step="1" value={weight} onChange={(e) => setWeight(e.target.value)} disabled={loading} /></label>
      <label>Length (cm) <input type="number" min="1" max="10000" step="1" value={length} onChange={(e) => setLength(e.target.value)} disabled={loading} /></label>
      <label>Width (cm) <input type="number" min="1" max="10000" step="1" value={width} onChange={(e) => setWidth(e.target.value)} disabled={loading} /></label>
      <label>Height (cm) <input type="number" min="1" max="10000" step="1" value={height} onChange={(e) => setHeight(e.target.value)} disabled={loading} /></label>
      <label><input type="checkbox" checked={bulky} onChange={(e) => setBulky(e.target.checked)} disabled={loading} /> Bulky item</label>
      <button type="button" onClick={save} disabled={loading || saving || !!error}>Save parcel information</button></>}
  </section>;
}
