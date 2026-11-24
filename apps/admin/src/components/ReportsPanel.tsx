'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchOrders } from '../services/api';
import { useAdminAuthStore } from '../store/auth.store';
import { Icon } from './ui/Icon';
import styles from './ReportsPanel.module.css';

type Range = 7 | 14 | 30;

interface DayBucket {
  key: string; // yyyy-mm-dd
  label: string; // "Mon 14"
  revenue: number;
  orders: number;
}

// Sales analytics computed client-side from paid sales. Order volume for one
// retail business over 30 days is small enough that fetching and reducing in
// the browser beats building a reporting service for it.
export function ReportsPanel() {
  const { branchId, role } = useAdminAuthStore();
  const [range, setRange] = useState<Range>(14);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const since = new Date(Date.now() - range * 24 * 3600 * 1000).toISOString();
      const base = {
        branchId: role === 'SUPER_ADMIN' ? undefined : branchId ?? undefined,
        since,
        limit: 500,
      };
      // A sale is APPROVED while stock moves, then COMPLETED. Both count as
      // revenue; filtering to APPROVED alone drops every completed sale.
      const [approved, completed] = await Promise.all([
        fetchOrders({ ...base, status: 'APPROVED' }),
        fetchOrders({ ...base, status: 'COMPLETED' }),
      ]);
      setOrders([...approved.orders, ...completed.orders]);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Failed to load report data');
    } finally {
      setLoading(false);
    }
  }, [range, branchId, role]);

  useEffect(() => { load(); }, [load]);

  const stats = useMemo(() => {
    const days: DayBucket[] = [];
    const byDay = new Map<string, DayBucket>();
    for (let i = range - 1; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 3600 * 1000);
      const key = d.toISOString().slice(0, 10);
      const bucket: DayBucket = {
        key,
        label: d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' }),
        revenue: 0,
        orders: 0,
      };
      days.push(bucket);
      byDay.set(key, bucket);
    }

    let revenue = 0;
    let wholesale = 0;
    let retail = 0;
    const productTotals = new Map<string, { name: string; pairs: number; revenue: number }>();
    const branchTotals = new Map<string, number>();

    for (const o of orders) {
      const total = Number(o.total ?? 0);
      revenue += total;
      if (o.orderType === 'WHOLESALE') wholesale += total;
      else retail += total;
      branchTotals.set(o.branchId, (branchTotals.get(o.branchId) ?? 0) + total);

      const bucket = byDay.get(String(o.createdAt).slice(0, 10));
      if (bucket) {
        bucket.revenue += total;
        bucket.orders += 1;
      }
      for (const item of o.items ?? []) {
        const name = item.productName ?? 'Unknown';
        const entry = productTotals.get(name) ?? { name, pairs: 0, revenue: 0 };
        entry.pairs += Number(item.quantity ?? 0);
        entry.revenue += Number(item.quantity ?? 0) * Number(item.selectedPrice ?? item.unitPrice ?? 0);
        productTotals.set(name, entry);
      }
    }

    const topProducts = [...productTotals.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 8);
    const branches = [...branchTotals.entries()].sort((a, b) => b[1] - a[1]);
    const maxDay = Math.max(1, ...days.map((d) => d.revenue));
    const pairsSold = [...productTotals.values()].reduce((s, p) => s + p.pairs, 0);

    return {
      days,
      maxDay,
      revenue,
      wholesale,
      retail,
      orderCount: orders.length,
      avgOrder: orders.length ? revenue / orders.length : 0,
      pairsSold,
      topProducts,
      branches,
    };
  }, [orders, range]);

  const fmt = (n: number) => `KES ${Math.round(n).toLocaleString()}`;

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Sales reports</h2>
          <p className={styles.subtitle}>Paid sales · {role === 'SUPER_ADMIN' ? 'all branches' : branchId}</p>
        </div>
        <div className={styles.headerActions}>
          <div className={styles.rangeTabs}>
            {([7, 14, 30] as Range[]).map((r) => (
              <button
                key={r}
                className={`${styles.rangeTab} ${range === r ? styles.rangeTabActive : ''}`}
                onClick={() => setRange(r)}
              >
                {r}d
              </button>
            ))}
          </div>
          <button className={styles.refreshBtn} onClick={load} title="Refresh">
            <Icon name="refresh" size={15} />
          </button>
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}
      {loading ? (
        <div className={styles.empty}>Loading report…</div>
      ) : (
        <>
          {/* KPI cards */}
          <div className={styles.kpis}>
            <div className={`${styles.kpi} ${styles.kpiHero}`}>
              <div className={styles.kpiLabel}>Revenue ({range} days)</div>
              <div className={styles.kpiValue}>{fmt(stats.revenue)}</div>
              <div className={styles.kpiSub}>{stats.orderCount} paid sales</div>
            </div>
            <div className={styles.kpi}>
              <div className={styles.kpiLabel}>Pairs sold</div>
              <div className={styles.kpiValue}>{stats.pairsSold.toLocaleString()}</div>
            </div>
            <div className={styles.kpi}>
              <div className={styles.kpiLabel}>Avg order value</div>
              <div className={styles.kpiValue}>{fmt(stats.avgOrder)}</div>
            </div>
            <div className={styles.kpi}>
              <div className={styles.kpiLabel}>Wholesale / Retail</div>
              <div className={styles.kpiValue}>
                {stats.revenue > 0 ? `${Math.round((stats.wholesale / stats.revenue) * 100)}%` : '—'}
                <span className={styles.kpiValueDim}> / {stats.revenue > 0 ? `${Math.round((stats.retail / stats.revenue) * 100)}%` : '—'}</span>
              </div>
              <div className={styles.splitBar}>
                <div className={styles.splitWholesale} style={{ width: `${stats.revenue > 0 ? (stats.wholesale / stats.revenue) * 100 : 50}%` }} />
              </div>
            </div>
          </div>

          {/* Revenue by day */}
          <div className={styles.card}>
            <div className={styles.cardTitle}>Revenue by day</div>
            <div className={styles.chart}>
              {stats.days.map((d) => (
                <div key={d.key} className={styles.chartCol} title={`${d.label}: ${fmt(d.revenue)} · ${d.orders} orders`}>
                  <div className={styles.chartBarWrap}>
                    <div
                      className={styles.chartBar}
                      style={{ height: `${Math.max(2, (d.revenue / stats.maxDay) * 100)}%` }}
                    />
                  </div>
                  {(range <= 14 || stats.days.indexOf(d) % 3 === 0) && (
                    <div className={styles.chartLabel}>{d.label.split(' ')[1]}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.twoCol}>
            {/* Top products */}
            <div className={styles.card}>
              <div className={styles.cardTitle}>Top products</div>
              {stats.topProducts.length === 0 ? (
                <div className={styles.empty}>No sales in this period.</div>
              ) : (
                <div className={styles.rankList}>
                  {stats.topProducts.map((p, i) => (
                    <div key={p.name} className={styles.rankRow}>
                      <span className={styles.rankNum}>{i + 1}</span>
                      <span className={styles.rankName}>{p.name}</span>
                      <span className={styles.rankPairs}>{p.pairs} pairs</span>
                      <span className={styles.rankRevenue}>{fmt(p.revenue)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Per-branch (only meaningful for SUPER_ADMIN, but harmless otherwise) */}
            <div className={styles.card}>
              <div className={styles.cardTitle}>Revenue by branch</div>
              {stats.branches.length === 0 ? (
                <div className={styles.empty}>No sales in this period.</div>
              ) : (
                <div className={styles.rankList}>
                  {stats.branches.map(([branch, total]) => (
                    <div key={branch} className={styles.rankRow}>
                      <span className={styles.rankName} style={{ textTransform: 'capitalize' }}>{branch}</span>
                      <div className={styles.branchBarWrap}>
                        <div
                          className={styles.branchBar}
                          style={{ width: `${(total / (stats.branches[0][1] || 1)) * 100}%` }}
                        />
                      </div>
                      <span className={styles.rankRevenue}>{fmt(total)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
