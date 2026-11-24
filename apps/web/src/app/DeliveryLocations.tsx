'use client';
import { useEffect, useState } from 'react';
import { whatsappLink } from '../lib/whatsapp';

type Location = { countyCode: string; county: string; locationId: string; town: string };
type Station = { routeId: string; stationId: string; carrierName: string; town: string; stationName: string; landmark: string; supportsPickup: boolean; supportsDoor: boolean; transitText: string };

/** Coverage preview only. This selection does not produce a quote or place an order. */
export function DeliveryLocations({ cartKey }: { cartKey: string }) {
  const [locations, setLocations] = useState<Location[]>([]);
  const [county, setCounty] = useState(''); const [town, setTown] = useState('');
  const [stations, setStations] = useState<Station[]>([]); const [error, setError] = useState('');
  const [estimate, setEstimate] = useState<{ key: string; subtotalCents: number; totalCents: number; delivery: { carrier: string; station: string; fulfilment: 'PICKUP'; carrierFeeCents: number; packagingFeeCents: number; billableWeightGrams: number } } | null>(null);
  const [loadingQuote, setLoadingQuote] = useState(false); const [quoteError, setQuoteError] = useState('');
  async function quote(s: Station, fulfilment: 'PICKUP') {
    const key = `${cartKey}:${town}`; setLoadingQuote(true); setQuoteError(''); setEstimate(null);
    try {
      const response = await fetch('/api/public/storefront/delivery-zone-estimate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: JSON.parse(cartKey), routeId: s.routeId, stationId: s.stationId, fulfilment }) });
      if (!response.ok) throw new Error('We cannot estimate this delivery right now. Please contact us.');
      setEstimate({ ...await response.json(), key });
    } catch (e) { setQuoteError(e instanceof Error ? e.message : 'Delivery estimate unavailable.'); }
    finally { setLoadingQuote(false); }
  }
  useEffect(() => {
    let active = true;
    fetch('/api/public/storefront/delivery-locations', { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(); return r.json(); }).then((d) => { if (!Array.isArray(d.locations)) throw new Error(); if (active) setLocations(d.locations); }).catch(() => { if (active) setError('Delivery locations are temporarily unavailable.'); });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    setStations([]); if (!town) return;
    let active = true;
    fetch(`/api/public/storefront/delivery-locations/${encodeURIComponent(town)}/stations`, { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(); return r.json(); }).then((d) => { if (!Array.isArray(d.stations)) throw new Error(); if (active) { setStations(d.stations); setError(''); } }).catch(() => { if (active) setError('Stations are temporarily unavailable.'); });
    return () => { active = false; };
  }, [town]);
  const counties = Array.from(new Map(locations.map((x) => [x.countyCode, x.county])).entries());
  return <div className="delivery-estimator"><h3>Explore delivery locations</h3>
    <p>Choose a county, town and station to estimate a delivery fee. Prices and availability may change until an order is confirmed.</p>
    {error && <p role="alert">{error}</p>}
    {counties.length > 0 && <><label>County <select value={county} onChange={(e) => { setCounty(e.target.value); setTown(''); }}><option value="">Choose a county</option>{counties.map(([code, name]) => <option key={code} value={code}>{name}</option>)}</select></label>
      {county && <label>Town or area <select value={town} onChange={(e) => setTown(e.target.value)}><option value="">Choose a town</option>{locations.filter((x) => x.countyCode === county).map((x) => <option key={x.locationId} value={x.locationId}>{x.town}</option>)}</select></label>}
      {town && stations.map((s) => <div className="delivery-station" key={`${s.routeId}-${s.stationId}`}><strong>{s.carrierName} · {s.stationName}</strong><p>{s.landmark} · {s.transitText}</p>{s.supportsPickup && <button className="check-bag" type="button" disabled={loadingQuote} onClick={() => void quote(s, 'PICKUP')}>Estimate station pickup</button>}</div>)}
      {quoteError && <p role="alert">{quoteError}</p>}
      {estimate?.key === `${cartKey}:${town}` && <div className="quote-lines"><p>{estimate.delivery.carrier} · {estimate.delivery.station} · Station pickup</p><div>Products <strong>KES {(estimate.subtotalCents / 100).toFixed(2)}</strong></div><div>Carrier fee <strong>KES {(estimate.delivery.carrierFeeCents / 100).toFixed(2)}</strong></div><div>Packaging <strong>KES {(estimate.delivery.packagingFeeCents / 100).toFixed(2)}</strong></div><div>Total estimate <strong>KES {(estimate.totalCents / 100).toFixed(2)}</strong></div><p>Billable weight: {(estimate.delivery.billableWeightGrams / 1000).toFixed(1)} kg. No order has been placed and no stock is reserved.</p></div>}
    </>}
    {!counties.length && !error && <p>No locations are listed yet.</p>}
    <p>Town or station not listed? <a className="text-link" href={whatsappLink('delivery')} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>.</p>
  </div>;
}
