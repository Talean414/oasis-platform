'use client';

import { useState } from 'react';
import { validateRecipient } from '../lib/recipient';

/** Local-only UI preview: no order is submitted and no data is persisted. */
export function RecipientPreview({ destination }: { destination: string }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [addressNote, setAddressNote] = useState('');
  const [error, setError] = useState('');
  const [checked, setChecked] = useState(false);
  return <details className="recipient-preview">
    <summary>Preview recipient details</summary>
    <p>This is a preview only. Details stay on this page and are not sent or saved. Online ordering is not open yet.</p>
    <form onSubmit={(event) => {
      event.preventDefault();
      try { validateRecipient({ fullName, phone, addressNote }); setError(''); setChecked(true); }
      catch (err) { setChecked(false); setError(err instanceof Error ? err.message : 'Please check your details.'); }
    }}>
      <label>Recipient full name <input autoComplete="name" required maxLength={120} value={fullName} onChange={(e) => { setFullName(e.target.value); setChecked(false); }} /></label>
      <label>Kenyan mobile number <input type="tel" inputMode="tel" autoComplete="tel" required maxLength={25} placeholder="0712 345 678" value={phone} onChange={(e) => { setPhone(e.target.value); setChecked(false); }} /></label>
      <label>Address or landmark (optional) <textarea maxLength={300} rows={2} value={addressNote} onChange={(e) => { setAddressNote(e.target.value); setChecked(false); }} /></label>
      <p>Selected destination: <strong>{destination}</strong></p>
      {error && <p role="alert">{error}</p>}
      {checked && <p role="status">Details look complete. No order has been placed.</p>}
      <button type="submit" className="check-bag">Check details</button>
    </form>
  </details>;
}
