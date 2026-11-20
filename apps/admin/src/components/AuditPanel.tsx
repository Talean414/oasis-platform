'use client';

import { useCallback, useEffect, useState } from 'react';
import { AuditReport, AuditRow, describeError, fetchAudit } from '../services/api';
import { toast } from '../store/toast.store';
import { Icon } from './ui/Icon';
import styles from './AuditPanel.module.css';

// Kenya is UTC+3 with no daylight saving, so a Kenyan day is fixed offsets.
const KE_OFFSET = '+03:00';

function kenyaToday(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Nairobi' });
}

function dayBounds(day: string) {
  return {
    from: `${day}T00:00:00${KE_OFFSET}`,
    to: `${day}T23:59:59.999${KE_OFFSET}`,
  };
}

function kes(value: string | number): string {
  return `KES ${Number(value).toLocaleString('en-KE', { minimumFractionDigits: 2 })}`;
}

function time(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-KE', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function shortId(id: string): string {
  return id.slice(0, 8);
}

const KIND_LABEL: Record<string, string> = {
  VOID: 'Voided',
  MANUAL_APPROVAL: 'Manual approval',
};

// Read-only review of a day's trading. Admins look here for exceptions instead
// of approving each sale: sales complete at the point of sale, so this is the audit.
export function AuditPanel() {
  const [day, setDay] = useState<string>(kenyaToday());
  // NOTE: AuditReport.byCashier is the JSON key from the audit API — kept for compatibility.
  const [report, setReport] = useState<AuditReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (forDay: string) => {
    setLoading(true);
    setError(null);
    try {
      const { from, to } = dayBounds(forDay);
      setReport(await fetchAudit({ from, to }));
    } catch (err: any) {
      const message = describeError(err, 'Could not load the audit.');
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(day);
  }, [day, load]);

  const s = report?.summary;

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Audit</h2>
          <p className={styles.subtitle}>
            Sales complete at the point of sale. This page is for review, not for approving each sale.
          </p>
        </div>
        <div className={styles.controls}>
          <input
            type="date"
            className={styles.dateInput}
            value={day}
            max={kenyaToday()}
            onChange={(e) => e.target.value && setDay(e.target.value)}
            aria-label="Audit day"
          />
          <button className={styles.refreshBtn} onClick={() => load(day)} disabled={loading}>
            <Icon name="refresh" size={14} /> Refresh
          </button>
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {s && (
        <div className={styles.cards}>
          <Card label="Sales" value={`${s.salesCount}`} sub={kes(s.salesTotal)} />
          <Card label="Cash taken" value={kes(s.cashApplied)} sub={`Tendered ${kes(s.cashTendered)}`} />
          <Card label="Change given" value={kes(s.changeGiven)} />
          <Card label="Voids" value={`${s.voidCount}`} sub={kes(s.voidTotal)} warn={s.voidCount > 0} />
          <Card label="On hold" value={`${s.holdCount}`} />
          <Card label="Exceptions" value={`${s.exceptionCount}`} warn={s.exceptionCount > 0} />
        </div>
      )}

      {report?.truncated && (
        <div className={styles.note}>Showing the first 1,000 events for this day. Narrow the range to see the rest.</div>
      )}

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Exceptions to review</h3>
        {report && report.exceptions.length === 0 ? (
          <div className={styles.empty}>No voids or manual approvals on this day.</div>
        ) : (
          <Rows rows={report?.exceptions ?? []} loading={loading} kindColumn />
        )}
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Cash by employee</h3>
        {s && s.byCashier.length === 0 ? (
          <div className={styles.empty}>No cash taken on this day.</div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Employee</th>
                <th className={styles.right}>Payments</th>
                <th className={styles.right}>Cash applied</th>
              </tr>
            </thead>
            <tbody>
              {(s?.byCashier ?? []).map((c) => (
                <tr key={c.employeeId}>
                  <td className={styles.mono}>{shortId(c.employeeId)}</td>
                  <td className={styles.right}>{c.paymentCount}</td>
                  <td className={styles.right}>{kes(c.amountApplied)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Completed sales</h3>
        {report && report.sales.length === 0 ? (
          <div className={styles.empty}>No sales completed on this day.</div>
        ) : (
          <Rows rows={report?.sales ?? []} loading={loading} />
        )}
      </section>
    </div>
  );
}

function Card({ label, value, sub, warn }: { label: string; value: string; sub?: string; warn?: boolean }) {
  return (
    <div className={`${styles.card} ${warn ? styles.cardWarn : ''}`}>
      <div className={styles.cardLabel}>{label}</div>
      <div className={styles.cardValue}>{value}</div>
      {sub && <div className={styles.cardSub}>{sub}</div>}
    </div>
  );
}

function Rows({ rows, loading, kindColumn }: { rows: AuditRow[]; loading: boolean; kindColumn?: boolean }) {
  if (loading && rows.length === 0) return <div className={styles.empty}>Loading…</div>;
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Time</th>
          {kindColumn && <th>Type</th>}
          <th>Order</th>
          <th className={styles.right}>Total</th>
          <th>By</th>
          <th>Reason</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={`${r.orderId}-${r.at}-${i}`}>
            <td>{time(r.at)}</td>
            {kindColumn && <td>{KIND_LABEL[r.kind ?? ''] ?? r.newStatus}</td>}
            <td className={styles.mono}>{shortId(r.orderId)}</td>
            <td className={styles.right}>{kes(r.total)}</td>
            <td className={styles.mono}>{shortId(r.by)}</td>
            <td className={styles.reason}>{r.reason ?? '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
