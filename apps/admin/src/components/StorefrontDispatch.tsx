'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, describeError } from '../services/api';
import styles from './DeliveryPanel.module.css';

type Dispatch = { status: 'READY' | 'DISPATCHED' | 'DELIVERED'; waybill: string | null; actualCostCents: number | null; version: number };
type Destination = { kind?: string; trackingMode?: 'DRIVER_HANDOFF' | 'RECEIPT_PHOTO' | 'WAYBILL'; channelName: string; destinationName: string; town: string; carrierFeeCents: number; handlingFeeCents: number; totalCents: number };
type Detail = { orderId: string; orderStatus: string; deliverySnapshot: Destination; recipient: { name: string; phone: string; addressNote: string }; items: { productName: string; productSku: string; size: string | null; quantity: number }[]; dispatch: Dispatch; proof: { mode: string; details: { vehiclePlate?: string; driverPhone?: string; reference?: string; actualCostCents: number }; hasPhoto: boolean; createdBy: string; createdAt: string } | null };
type Queue = { items: { orderId: string; createdAt: string; dispatchStatus: string; deliverySnapshot: Destination }[]; nextCursor: string | null };
async function compressProof(file: File): Promise<string> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10_000_000) throw new Error('Choose a JPEG, PNG or WebP image under 10 MB.');
  const bitmap = await createImageBitmap(file);
  try {
    if (bitmap.width * bitmap.height > 16_000_000) throw new Error('Image dimensions are too large.');
    for (const size of [1200, 900, 700, 500]) {
      const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas'); canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
      const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('Unable to process image.');
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.8, 0.6, 0.4]) {
        const data = canvas.toDataURL('image/jpeg', quality).split(',')[1];
        if (data.length <= 80000) return data;
      }
    }
    throw new Error('Image cannot be compressed sufficiently.');
  } finally { bitmap.close(); }
}
const money = (cents: number) => `KES ${(cents / 100).toFixed(2)}`;
export function StorefrontDispatch() {
  const [photo, setPhoto] = useState<string | null>(null); const [viewPhoto, setViewPhoto] = useState<string | null>(null);
  const [plate, setPlate] = useState(''); const [driverPhone, setDriverPhone] = useState('');
  const [orderId, setOrderId] = useState(''); const [detail, setDetail] = useState<Detail | null>(null);
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const [queue, setQueue] = useState<Queue | null>(null); const [queueError, setQueueError] = useState(''); const [queueBusy, setQueueBusy] = useState(false);
  const loadQueue = useCallback(async (cursor?: string) => {
    setQueueBusy(true);
    try { const response = await api.get<Queue>('/storefront/dispatch', { params: cursor ? { cursor } : {} }); setQueue(response.data); setQueueError(''); }
    catch (e) { setQueue(null); setQueueError(describeError(e, 'Could not load delivery queue.')); }
    finally { setQueueBusy(false); }
  }, []);
  useEffect(() => { void loadQueue(); }, [loadQueue]);
  async function load(id: string) {
    setBusy(true); setPhoto(null); setViewPhoto(null); setPlate(''); setDriverPhone('');
    try { const { data } = await api.get<Detail>(`/storefront/dispatch/${encodeURIComponent(id.trim())}`); setDetail(data); setError(''); }
    catch (e) { setDetail(null); setError(describeError(e, 'Could not load delivery order.')); }
    finally { setBusy(false); }
  }
  async function save() {
    if (!detail) return;
    setBusy(true);
    try {
      const mode = detail.deliverySnapshot.kind === 'ZONE' ? detail.deliverySnapshot.trackingMode : undefined;
      let proof: unknown;
      if (mode && detail.dispatch.status !== 'READY' && !detail.proof) {
        const base = { mode, actualCostCents: detail.dispatch.actualCostCents };
        proof = mode === 'WAYBILL' ? { ...base, reference: detail.dispatch.waybill } : mode === 'RECEIPT_PHOTO' ? { ...base, reference: detail.dispatch.waybill, photo } : { ...base, vehiclePlate: plate, driverPhone, photo };
      }
      await api.put(`/storefront/dispatch/${encodeURIComponent(detail.orderId)}`, { ...detail.dispatch, ...(proof ? { proof } : {}) });
      await load(detail.orderId);
      await loadQueue();
    } catch (e) { setError(describeError(e, 'Could not save dispatch. Reload if another admin changed it.')); }
    finally { setBusy(false); }
  }
  return <section className={styles.form} aria-label="Delivery dispatch">
    <h3>Delivery dispatch</h3>
    <p>Queue contains completed, fully paid delivery orders; it is ordered by order ID, not date. Checkout and payment are not yet enabled.</p>
    <div><button type="button" disabled={queueBusy} onClick={() => void loadQueue()}>Refresh queue</button></div>
    {queueError && <p role="alert">{queueError}</p>}
    {queue && <>{queue.items.length === 0 ? <p>No delivery orders on this page.</p> : <ul>{queue.items.map((item) => <li key={item.orderId}><button type="button" disabled={busy} onClick={() => { setOrderId(item.orderId); void load(item.orderId); }}>{item.orderId}</button> — {item.dispatchStatus}, {item.deliverySnapshot.destinationName}, {item.deliverySnapshot.town}</li>)}</ul>}{queue.nextCursor && <button type="button" disabled={queueBusy} onClick={() => void loadQueue(queue.nextCursor!)}>Next page</button>}</>}
    <p>Or look up an order by ID. Dispatch changes require a completed, fully paid order.</p>
    <form onSubmit={(e) => { e.preventDefault(); void load(orderId); }}><label>Order ID <input required value={orderId} onChange={(e) => setOrderId(e.target.value)} /></label><button disabled={busy}>Look up</button></form>
    {error && <p role="alert">{error}</p>}
    {detail && <>
      <p>Order {detail.orderId} — {detail.orderStatus}. {detail.deliverySnapshot.channelName}, {detail.deliverySnapshot.destinationName}, {detail.deliverySnapshot.town}.</p>
      <p>Recipient: {detail.recipient.name} · {detail.recipient.phone}{detail.recipient.addressNote ? ` · ${detail.recipient.addressNote}` : ''}</p>
      <ul>{detail.items.map((item, index) => <li key={`${item.productSku}-${index}`}>{item.quantity} × {item.productName} ({item.productSku}{item.size ? `, size ${item.size}` : ''})</li>)}</ul>
      <p>Customer delivery fee: {money(detail.deliverySnapshot.totalCents)} (carrier {money(detail.deliverySnapshot.carrierFeeCents)}, handling {money(detail.deliverySnapshot.handlingFeeCents)}). Actual cost below is separate and does not change the customer total.</p>
      <label>Dispatch status <select value={detail.dispatch.status} onChange={(e) => setDetail({ ...detail, dispatch: { ...detail.dispatch, status: e.target.value as Dispatch['status'] } })}><option value="READY">Ready</option><option value="DISPATCHED">Dispatched</option><option value="DELIVERED">Delivered</option></select></label>
      {detail.deliverySnapshot.kind === 'ZONE' && <p>Required carrier proof: {detail.deliverySnapshot.trackingMode}. Proof and actual cost are permanent once dispatched; verify them before saving.</p>}
      {detail.proof && <><p>Recorded {detail.proof.mode}: {detail.proof.details.vehiclePlate} {detail.proof.details.driverPhone} {detail.proof.details.reference} · by {detail.proof.createdBy}</p>{detail.proof.hasPhoto && <button type="button" onClick={async () => { try { const result = await api.get<{ image: string }>(`/storefront/dispatch/${encodeURIComponent(detail.orderId)}/photo`); setViewPhoto(`data:image/jpeg;base64,${result.data.image}`); } catch (e) { setError(describeError(e, 'Could not load proof photo.')); } }}>View private proof photo</button>}{viewPhoto && <img src={viewPhoto} alt="Dispatch proof" style={{ maxWidth: '100%', maxHeight: 400 }} />}</>}
      {!detail.proof && detail.deliverySnapshot.kind === 'ZONE' && detail.deliverySnapshot.trackingMode !== 'WAYBILL' && <>
        {detail.deliverySnapshot.trackingMode === 'DRIVER_HANDOFF' && <><label>Vehicle plate <input value={plate} onChange={(e) => setPlate(e.target.value)} /></label><label>Driver phone <input value={driverPhone} onChange={(e) => setDriverPhone(e.target.value)} /></label></>}
        <label>Dispatch proof photo <input type="file" accept="image/jpeg,image/png,image/webp" onChange={async (e) => { setPhoto(null); const file = e.target.files?.[0]; if (file) try { setPhoto(await compressProof(file)); setError(''); } catch (err) { setError(err instanceof Error ? err.message : 'Could not process photo.'); } }} /></label>{photo && <p>Photo ready to attach at dispatch.</p>}
      </>}
      <label>Waybill / receipt reference (if applicable) <input disabled={!!detail.proof} maxLength={120} value={detail.dispatch.waybill ?? ''} onChange={(e) => setDetail({ ...detail, dispatch: { ...detail.dispatch, waybill: e.target.value || null } })} /></label>
      <label>Actual delivery cost in cents (optional) <input disabled={!!detail.proof} type="number" min="0" max="2147483647" step="1" value={detail.dispatch.actualCostCents ?? ''} onChange={(e) => setDetail({ ...detail, dispatch: { ...detail.dispatch, actualCostCents: e.target.value === '' ? null : e.target.valueAsNumber } })} /></label>
      <button type="button" disabled={busy || detail.orderStatus !== 'COMPLETED'} onClick={() => void save()}>Save dispatch</button>
    </>}
  </section>;
}
