'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

import { AdminShell, NavItem } from '../../components/AdminShell';
import { EmployeesPanel } from '../../components/EmployeesPanel';
import { AuditPanel } from '../../components/AuditPanel';
import { InventoryPanel, InventoryPanelHandle } from '../../components/InventoryPanel';
import { KioskPanel } from '../../components/KioskPanel';
import { LowStockBanner } from '../../components/LowStockBanner';
import { OrderQueue } from '../../components/OrderQueue';
import { ReportsPanel } from '../../components/ReportsPanel';
import { SystemPanel } from '../../components/SystemPanel';
import { DeliveryPanel } from '../../components/DeliveryPanel';
import { FeatureFlagsPanel } from '../../components/FeatureFlagsPanel';
import { Icon } from '../../components/ui/Icon';
import { useAdminSocket } from '../../hooks/useAdminSocket';
import {
  adminLogout,
  fetchLowStockAlerts,
  fetchOrder,
  fetchOrders,
  updateOrderStatus,
  updateShelfThreshold,
  updateWarehouseThreshold,
  type LowStockAlert,
} from '../../services/api';
import { useAdminAuthStore } from '../../store/auth.store';
import { toast } from '../../store/toast.store';
import { Order } from '../../types';
import styles from './dashboard.module.css';
import { useFeaturesStore } from '../../store/features.store';

// Tiny 7-point revenue sparkline for the home hero metric.
function Sparkline({ data }: { data: number[] }) {
  const w = 96, h = 26;
  const max = Math.max(1, ...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 2 - (v / max) * (h - 4)}`).join(' ');
  return (
    <svg width={w} height={h} aria-hidden>
      <polyline points={pts} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Tab = 'home' | 'orders' | 'inventory' | 'kiosk' | 'employees' | 'reports' | 'audit' | 'system' | 'delivery' | 'features';
const ALL_TABS: Tab[] = ['home', 'orders', 'inventory', 'kiosk', 'employees', 'reports', 'audit', 'system', 'delivery', 'features'];
type StatusFilter = 'ALL' | 'PENDING' | 'APPROVED' | 'COMPLETED' | 'REJECTED' | 'ON_HOLD';

export default function DashboardPage() {
  const router = useRouter();
  const inventoryRef = useRef<InventoryPanelHandle>(null);
  const { hydrated, hydrate, accessToken, branchId, role } = useAdminAuthStore();

  // Initialized from the URL (?tab=orders) so a tab is bookmarkable/
  // refreshable without a real nested-route restructure — read directly
  // from window.location rather than useSearchParams() to avoid that hook's
  // Suspense-boundary requirement for an otherwise fully client-rendered page.
  const [tab, setTab] = useState<Tab>(() => {
    if (typeof window === 'undefined') return 'home';
    const fromUrl = new URLSearchParams(window.location.search).get('tab') as Tab | null;
    return fromUrl && ALL_TABS.includes(fromUrl) ? fromUrl : 'home';
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState<StatusFilter>('PENDING');
  const [loading, setLoading] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);
  const [alerts, setAlerts] = useState<LowStockAlert[]>([]);
  const [alertsLoading, setAlertsLoading] = useState(false);
  // Theme persists across sessions.
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('admin_theme') === 'light' ? 'light' : 'dark';
  });
  // Last-7-days approved sales, for the home hero metrics + sparkline.
  const [sales, setSales] = useState<{ today: number; week: number; spark: number[] } | null>(null);

  function handleTabChange(next: string) {
    setTab(next as Tab);
    router.replace(`/dashboard?tab=${next}`, { scroll: false });
  }

  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => { useFeaturesStore.getState().load(); }, []);
  useEffect(() => {
    if (!hydrated) return;
    if (!accessToken) router.push('/login');
  }, [hydrated, accessToken, router]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : '');
    localStorage.setItem('admin_theme', theme);
  }, [theme]);

  // Home hero metrics: paid revenue today + 7-day sparkline. A sale is
  // APPROVED while stock is being moved and COMPLETED once it has moved, so
  // both must be counted or today's revenue reads zero right after a sale.
  const loadSales = useCallback(async () => {
    if (!accessToken) return;
    try {
      const since = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
      const base = {
        branchId: role === 'SUPER_ADMIN' ? undefined : branchId ?? undefined,
        since,
        limit: 500,
      };
      const [approved, completed] = await Promise.all([
        fetchOrders({ ...base, status: 'APPROVED' }),
        fetchOrders({ ...base, status: 'COMPLETED' }),
      ]);
      const days: number[] = Array(7).fill(0);
      const todayKey = new Date().toISOString().slice(0, 10);
      let today = 0;
      let week = 0;
      for (const o of [...approved.orders, ...completed.orders]) {
        const total = Number(o.total ?? 0);
        week += total;
        const key = String(o.createdAt).slice(0, 10);
        if (key === todayKey) today += total;
        const dayIdx = 6 - Math.floor((Date.now() - new Date(o.createdAt).getTime()) / (24 * 3600 * 1000));
        if (dayIdx >= 0 && dayIdx < 7) days[dayIdx] += total;
      }
      setSales({ today, week, spark: days });
    } catch { /* metrics are best-effort */ }
  }, [accessToken, branchId, role]);

  useEffect(() => { if (hydrated) loadSales(); }, [hydrated, loadSales]);

  const loadOrders = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    try {
      const result = await fetchOrders({
        branchId: branchId ?? undefined,
        status: filter === 'ALL' ? undefined : filter,
        limit: 50,
      });
      setOrders(result.orders);
      setTotal(result.total);
    } catch {} finally { setLoading(false); }
  }, [accessToken, branchId, filter]);

  useEffect(() => { if (!hydrated) return; loadOrders(); }, [hydrated, loadOrders]);

  useEffect(() => {
    if (!accessToken) return;
    fetchOrders({ branchId: branchId ?? undefined, status: 'PENDING', limit: 1 })
      .then((r) => setPendingCount(r.total)).catch(() => {});
  }, [accessToken, branchId, orders]);

  const loadAlerts = useCallback(async () => {
    if (!accessToken || !branchId) return;
    setAlertsLoading(true);
    try {
      const result = await fetchLowStockAlerts(branchId);
      setAlerts([...result.branch, ...result.global]);
    } catch {} finally { setAlertsLoading(false); }
  }, [accessToken, branchId]);

  useEffect(() => {
    if (!hydrated) return;
    loadAlerts();
    const interval = setInterval(loadAlerts, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [hydrated, loadAlerts]);

  async function handleUpdateThreshold(alert: LowStockAlert, newThreshold: number) {
    if (alert.type === 'global') {
      await updateWarehouseThreshold(alert.variantId, newThreshold);
    } else {
      await updateShelfThreshold(alert.branchId, alert.variantId, newThreshold);
    }
    await loadAlerts();
  }

  const { pushKioskMode } = useAdminSocket({
    onOrderCreated: (order) => {
      const o = { ...order, items: Array.isArray(order.items) ? order.items : [] };
      setOrders((prev) => filter !== 'ALL' && filter !== 'PENDING' ? prev : [o, ...prev]);
      setPendingCount((n) => n + 1);
    },
    onOrderUpdated: async (patch) => {
      // Status events carry a partial row keyed by orderId. Fetch the real
      // order so the queue keeps its items and payment summary, and so an
      // order moving into the active filter (PENDING -> COMPLETED while
      // viewing COMPLETED) appears instead of being silently dropped.
      const id = patch.id ?? patch.orderId;
      if (!id) return;
      try {
        const fresh = await fetchOrder(id);
        setOrders((prev) => {
          if (filter !== 'ALL' && filter !== fresh.status) {
            return prev.filter((x) => x.id !== id);
          }
          const exists = prev.some((x) => x.id === id);
          return exists
            ? prev.map((x) => (x.id === id ? fresh : x))
            : [fresh, ...prev];
        });
        // The pending badge is a count, not a list; refresh it instead of
        // guessing whether this event added or removed a pending order.
        const pending = await fetchOrders({
          branchId: branchId ?? undefined,
          status: 'PENDING',
          limit: 1,
        });
        setPendingCount(pending.total);
        // A completed sale changes today's revenue; refresh the hero metric.
        loadSales();
      } catch {
        // A missed live refresh is not a money problem; the next manual
        // refresh or filter change reloads the queue.
      }
    },
    onInventoryUpdated: () => { inventoryRef.current?.refreshGlobal(); loadAlerts(); },
  });

  async function handleAction(orderId: string, status: 'APPROVED' | 'REJECTED' | 'ON_HOLD', reason?: string) {
    try {
      const updated = await updateOrderStatus(orderId, { status, reason });
      setOrders((prev) => {
        // Remove the row when the action moves it out of the active filter
        // (e.g. voiding a PENDING order while the PENDING filter is on).
        if (filter !== 'ALL' && filter !== updated.status) {
          return prev.filter((o) => o.id !== orderId);
        }
        return prev.map((o) => o.id === orderId ? updated : o);
      });
      const pending = await fetchOrders({
        branchId: branchId ?? undefined,
        status: 'PENDING',
        limit: 1,
      });
      setPendingCount(pending.total);
    } catch (err: any) { toast.error(err?.response?.data?.message ?? 'Action failed.'); }
  }

  async function handleLogout() { await adminLogout(); router.push('/login'); }

  // ── Order summary helper ────────────────────────────────────────────────
  function orderSummary(order: Order): string {
    if (!order.items?.length) return 'No items';
    const names = order.items.slice(0, 2).map((item: any) => {
      const productName = item.productName ?? item.product?.name ?? 'Product';
      const size = item.size ?? item.variant?.size ?? '';
      return size ? `${productName} sz${size}` : productName;
    });
    const extra = order.items.length > 2 ? ` +${order.items.length - 2}` : '';
    return names.join(', ') + extra;
  }

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  })();

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  if (!hydrated || !accessToken) return null;

  const isAdmin = role === 'SUPER_ADMIN' || role === 'BRANCH_ADMIN';
  const navItems: NavItem[] = [
    { key: 'home', label: 'Dashboard', icon: 'home', section: 'Overview' },
    { key: 'reports', label: 'Reports', icon: 'reports', section: 'Overview' },
    { key: 'orders', label: 'Orders', icon: 'orders', badge: pendingCount, section: 'Operations' },
    { key: 'inventory', label: 'Inventory', icon: 'inventory', badge: alerts.length, badgeWarn: true, section: 'Operations' },
    { key: 'kiosk', label: 'Kiosk', icon: 'kiosk', section: 'Operations' },
    // GET /employees and /health/services are only gateway-routed for
    // SUPER_ADMIN/BRANCH_ADMIN — hide those tabs for MANAGER so the UI
    // never shows a screen that 403s.
    ...(isAdmin && (role === 'SUPER_ADMIN' || branchId === 'boutique')
      ? [{ key: 'delivery', label: 'Delivery settings', icon: 'orders', section: 'Operations' }]
      : []),
    ...(isAdmin
      ? [
          { key: 'audit', label: 'Audit', icon: 'clock', section: 'Administration' },
          { key: 'employees', label: 'Employees', icon: 'employees', section: 'Administration' },
          { key: 'system', label: 'System', icon: 'system', section: 'Administration' },
          ...(role === 'SUPER_ADMIN'
            ? [{ key: 'features', label: 'Feature flags', icon: 'system', section: 'Administration' }]
            : []),
        ]
      : []),
  ];

  return (
    <AdminShell navItems={navItems} activeTab={tab} onTabChange={handleTabChange} role={role} branchId={branchId} theme={theme} onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} onLogout={handleLogout}>
        {/* ── DASHBOARD HOME ── */}
        {tab === 'home' && (
          <div className={styles.dashHome}>
            <div className={styles.dashGreeting}>
              <div className={styles.dashGreetingText}>
                <h2>{greeting}, {branchId}</h2>
                <p>{today} · {role?.toLowerCase().replace('_', ' ')}</p>
              </div>
            </div>

            {/* Metrics */}
            <div>
              <div className={styles.sectionTitle}>At a glance</div>
              <div className={styles.metrics}>
                <div className={`${styles.metricCard} ${styles.metricHero}`}>
                  <div className={styles.metricLabel}>Revenue today</div>
                  <div className={styles.metricValue}>
                    {sales ? `KES ${Math.round(sales.today).toLocaleString()}` : '—'}
                  </div>
                  {sales && (
                    <div className={styles.sparkRow}>
                      <Sparkline data={sales.spark} />
                      <span className={styles.sparkLabel}>KES {Math.round(sales.week).toLocaleString()} / 7d</span>
                    </div>
                  )}
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricLabel}>Pending orders</div>
                  <div className={`${styles.metricValue} ${pendingCount > 0 ? styles.red : ''}`}>{pendingCount}</div>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricLabel}>Low stock alerts</div>
                  <div className={`${styles.metricValue} ${alerts.length > 0 ? styles.amber : ''}`}>{alerts.length}</div>
                </div>
                <div className={styles.metricCard}>
                  <div className={styles.metricLabel}>Total orders</div>
                  <div className={styles.metricValue}>{total}</div>
                </div>
              </div>
            </div>

            {/* Needs attention */}
            {(pendingCount > 0 || alerts.length > 0) && (
              <div>
                <div className={styles.sectionTitle}>Needs attention</div>
                <div className={styles.alertsList}>
                  {pendingCount > 0 && (
                    <div className={styles.alertRow}>
                      <div className={styles.alertDot} />
                      <div className={styles.alertText}>{pendingCount} order{pendingCount !== 1 ? 's' : ''} waiting for approval</div>
                      <div className={styles.alertAction} onClick={() => handleTabChange('orders')}>Review →</div>
                    </div>
                  )}
                  {alerts.slice(0, 3).map((a, i) => (
                    <div key={i} className={styles.alertRow}>
                      <div className={`${styles.alertDot} ${styles.amber}`} />
                      <div className={styles.alertText}>{a.productName} sz{a.size} — {a.availablePairs} pairs free (threshold {a.threshold})</div>
                      <div className={styles.alertAction} onClick={() => handleTabChange('inventory')}>View →</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick actions */}
            <div>
              <div className={styles.sectionTitle}>Quick actions</div>
              <div className={styles.quickGrid}>
                <button className={styles.quickBtn} onClick={() => handleTabChange('inventory')}>
                  <div className={styles.quickIcon}><Icon name="unlock" size={19} /></div>
                  <div className={styles.quickLabel}>Crack open</div>
                  <div className={styles.quickSub}>Open sacks → shelf</div>
                </button>
                <button className={styles.quickBtn} onClick={() => handleTabChange('orders')}>
                  <div className={styles.quickIcon}><Icon name="orders" size={19} /></div>
                  <div className={styles.quickLabel}>Approve orders</div>
                  <div className={styles.quickSub}>{pendingCount} pending</div>
                </button>
                <button className={styles.quickBtn} onClick={() => handleTabChange('inventory')}>
                  <div className={styles.quickIcon}><Icon name="box" size={19} /></div>
                  <div className={styles.quickLabel}>Receive stock</div>
                  <div className={styles.quickSub}>Record a delivery</div>
                </button>
                <button className={styles.quickBtn} onClick={() => handleTabChange('reports')}>
                  <div className={styles.quickIcon}><Icon name="trendUp" size={19} /></div>
                  <div className={styles.quickLabel}>View reports</div>
                  <div className={styles.quickSub}>Sales & trends</div>
                </button>
              </div>
            </div>

            {/* Recent orders */}
            <div>
              <div className={styles.sectionTitle}>Recent orders</div>
              <div className={styles.recentOrders}>
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className={styles.recentOrderRow} onClick={() => handleTabChange('orders')}>
                    <span className={`${styles.orderPill} ${
                      order.status === 'PENDING' ? styles.orderPillPending :
                      order.status === 'APPROVED' ? styles.orderPillApproved :
                      order.status === 'COMPLETED' ? styles.orderPillCompleted :
                      styles.orderPillRejected
                    }`}>{order.status.toLowerCase()}</span>
                    <span className={styles.orderProduct}>{orderSummary(order)} · {order.orderType?.toLowerCase()}</span>
                    <span className={styles.orderMeta}>{order.items?.length ?? 0} items</span>
                    <span className={styles.orderAmount}>KES {Number(order.total ?? 0).toLocaleString()}</span>
                    <span className={styles.orderTime}>{formatDistanceToNow(new Date(order.createdAt), { addSuffix: false })} ago</span>
                  </div>
                ))}
                {orders.length > 5 && (
                  <div className={styles.viewAll} onClick={() => handleTabChange('orders')}>View all {total} orders →</div>
                )}
              </div>
            </div>
          </div>
        )}

        {tab !== 'home' && tab !== 'employees' && (
          <LowStockBanner alerts={alerts} loading={alertsLoading} onRefresh={loadAlerts} onUpdateThreshold={handleUpdateThreshold} />
        )}
        {tab === 'orders' && (
          <OrderQueue orders={orders} total={total} loading={loading} filter={filter} onFilterChange={(f) => setFilter(f as StatusFilter)} onAction={handleAction} onRefresh={loadOrders} />
        )}
        {tab === 'inventory' && <InventoryPanel ref={inventoryRef} />}
        {tab === 'kiosk' && <KioskPanel onPushKioskMode={pushKioskMode} />}
        {tab === 'employees' && <EmployeesPanel />}
        {tab === 'audit' && <AuditPanel />}
        {tab === 'reports' && <ReportsPanel />}
        {tab === 'system' && <SystemPanel />}
        {tab === 'features' && role === 'SUPER_ADMIN' && <FeatureFlagsPanel />}
        {tab === 'delivery' && isAdmin && (role === 'SUPER_ADMIN' || branchId === 'boutique') && <DeliveryPanel />}
    </AdminShell>
  );
}
