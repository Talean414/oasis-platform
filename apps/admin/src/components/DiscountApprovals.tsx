'use client';

import { useCallback, useEffect, useState } from 'react';

import { decideDiscount, describeError, fetchPendingDiscounts, PendingDiscount } from '../services/api';
import { toast } from '../store/toast.store';
import { useFeaturesStore } from '../store/features.store';

import styles from './OrderQueue.module.css';

const POLL_MS = 5000;

function kes(value: string | number) {
  return `KES ${Number(value).toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Discounts that are waiting for a decision. The till is holding payment for
// each one, so this is shown at the top of the order queue and refreshed.
export function DiscountApprovals() {
  const enabled = useFeaturesStore((st) => st.isOn('pos.discounts'));
  const [rows, setRows] = useState<PendingDiscount[]>([]);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setRows(await fetchPendingDiscounts());
    } catch {
      // Keep the last list on screen; the next poll retries.
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    load();
    const id = setInterval(load, POLL_MS);
    return () => clearInterval(id);
  }, [enabled, load]);

  if (!enabled || rows.length === 0) return null;

  async function decide(row: PendingDiscount, decision: 'APPROVED' | 'REJECTED') {
    setBusy(row.id);
    try {
      await decideDiscount(row.id, decision);
      toast.success(decision === 'APPROVED' ? 'Discount approved. The till can take payment.' : 'Discount rejected.');
    } catch (err: any) {
      toast.error(describeError(err, 'Could not record the decision.'));
    } finally {
      setBusy(null);
      load();
    }
  }

  return (
    <section className={styles.root} aria-label="Discounts waiting for approval">
      <h2 className={styles.title}>Discounts waiting for approval</h2>
      {rows.map((row) => (
        <div key={row.id} className={styles.card}>
          <div>
            <strong>
              {row.scope === 'ORDER' ? 'Whole sale' : 'Item'} · {row.kind === 'PERCENT' ? `${row.value}%` : kes(row.value)} off
            </strong>{' '}
            = {kes(row.amount)}
            <div className={styles.subtitle}>
              Sale {kes(row.order.total)} · Reason: {row.reason}
            </div>
          </div>
          <div className={styles.actions}>
            <button
              className={styles.holdBtn}
              disabled={busy === row.id}
              onClick={() => decide(row, 'REJECTED')}
            >
              Reject
            </button>
            <button
              className={styles.holdBtn}
              disabled={busy === row.id}
              onClick={() => decide(row, 'APPROVED')}
            >
              Approve
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
