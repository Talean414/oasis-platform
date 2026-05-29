'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

import { InventoryPanel, InventoryPanelHandle } from '../../components/InventoryPanel';
import { KioskPanel } from '../../components/KioskPanel';
import { LowStockBanner } from '../../components/LowStockBanner';
import { OrderQueue } from '../../components/OrderQueue';
import { useAdminSocket } from '../../hooks/useAdminSocket';
import {
  adminLogout,
  fetchLowStockAlerts,
  fetchOrders,
  updateOrderStatus,
  updateShelfThreshold,
  updateWarehouseThreshold,
  type LowStockAlert,
} from '../../services/api';
import { useAdminAuthStore } from '../../store/auth.store';
import { Order } from '../../types';
import styles from './dashboard.module.css';

type Tab = 'home' | 'orders' | 'inventory' | 'kiosk';
type StatusFilter = 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'ON_HOLD';

export default function DashboardPage() {
  const router = useRouter();
  const inventoryRef = useRef<InventoryPanelHandle>(null);
  const { hydrated, hydrate, accessToken, branchId, role } = useAdminAuthStore();

  const [tab, setTab] = useState<Tab>('home');
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState<StatusFilter>('PENDING');
  const [loading, setLoading] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);
  const [alerts, setAlerts] = useState<LowStockAlert[]>([]);
  const [alertsLoading, setAlertsLoading] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => {
    if (!hydrated) return;
    if (!accessToken) router.push('/login');
  }, [hydrated, accessToken, router]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : '');
  }, [theme]);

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
    onOrderUpdated: (order) => {
      const o = { ...order, items: Array.isArray(order.items) ? order.items : [] };
      setOrders((prev) => prev.map((x) => x.id === o.id ? o : x));
    },
    onInventoryUpdated: () => { inventoryRef.current?.refreshGlobal(); loadAlerts(); },
  });

  async function handleAction(orderId: string, status: 'APPROVED' | 'REJECTED' | 'ON_HOLD', reason?: string) {
    try {
      const updated = await updateOrderStatus(orderId, { status, reason });
      setOrders((prev) => prev.map((o) => o.id === orderId ? updated : o));
      if (status !== 'ON_HOLD') setPendingCount((n) => Math.max(0, n - 1));
    } catch (err: any) { alert(err?.response?.data?.message ?? 'Action failed.'); }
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

  return (
    <div className={styles.root}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarBrand}>
          <div className={styles.brandDot} />
          <span className={styles.brandName}>Oasis</span>
        </div>
        <nav className={styles.nav}>
          <button className={`${styles.navItem} ${tab === 'home' ? styles.navItemActive : ''}`} onClick={() => setTab('home')}>
            <span className={styles.navIcon}>⌂</span> Dashboard
          </button>
          <button className={`${styles.navItem} ${tab === 'orders' ? styles.navItemActive : ''}`} onClick={() => setTab('orders')}>
            <span className={styles.navIcon}>◈</span> Orders
            {pendingCount > 0 && <span className={styles.navBadge}>{pendingCount}</span>}
          </button>
          <button className={`${styles.navItem} ${tab === 'inventory' ? styles.navItemActive : ''}`} onClick={() => setTab('inventory')}>
            <span className={styles.navIcon}>⊞</span> Inventory
            {alerts.length > 0 && <span className={`${styles.navBadge} ${styles.navBadgeWarn}`}>{alerts.length}</span>}
          </button>
          <button className={`${styles.navItem} ${tab === 'kiosk' ? styles.navItemActive : ''}`} onClick={() => setTab('kiosk')}>
            <span className={styles.navIcon}>⊟</span> Kiosk
          </button>
        </nav>
        <div className={styles.sidebarFooter}>
          <div className={styles.sessionInfo}>
            <span className={styles.sessionRole}>{role}</span>
            <span className={styles.sessionBranch}>{branchId}</span>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout}>Sign out</button>
        </div>
      </aside>

      <main className={styles.main}>
        {/* ── DASHBOARD HOME ── */}
        {tab === 'home' && (
          <div className={styles.dashHome}>
            <div className={styles.dashGreeting}>
              <div className={styles.dashGreetingText}>
                <h2>{greeting}, {branchId}</h2>
                <p>{today} · {role?.toLowerCase().replace('_', ' ')}</p>
              </div>
              <div className={styles.dashTopActions}>
                <button className={styles.themeBtn} onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} title="Toggle theme">
                  {theme === 'dark' ? '☀' : '◑'}
                </button>
              </div>
            </div>

            {/* Metrics */}
            <div>
              <div className={styles.sectionTitle}>At a glance</div>
              <div className={styles.metrics}>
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
                <div className={styles.metricCard}>
                  <div className={styles.metricLabel}>Branch</div>
                  <div className={styles.metricValue} style={{ fontSize: 18 }}>{branchId}</div>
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
                      <div className={styles.alertAction} onClick={() => setTab('orders')}>Review →</div>
                    </div>
                  )}
                  {alerts.slice(0, 3).map((a, i) => (
                    <div key={i} className={styles.alertRow}>
                      <div className={`${styles.alertDot} ${styles.amber}`} />
                      <div className={styles.alertText}>{a.productName} sz{a.size} — {a.availablePairs} pairs free (threshold {a.threshold})</div>
                      <div className={styles.alertAction} onClick={() => setTab('inventory')}>View →</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick actions */}
            <div>
              <div className={styles.sectionTitle}>Quick actions</div>
              <div className={styles.quickGrid}>
                <button className={styles.quickBtn} onClick={() => setTab('inventory')}>
                  <div className={styles.quickIcon}>🔓</div>
                  <div className={styles.quickLabel}>Crack open</div>
                  <div className={styles.quickSub}>Open sacks → shelf</div>
                </button>
                <button className={styles.quickBtn} onClick={() => { setTab('orders'); }}>
                  <div className={styles.quickIcon}>◈</div>
                  <div className={styles.quickLabel}>Approve orders</div>
                  <div className={styles.quickSub}>{pendingCount} pending</div>
                </button>
                <button className={styles.quickBtn} onClick={() => setTab('inventory')}>
                  <div className={styles.quickIcon}>📦</div>
                  <div className={styles.quickLabel}>Receive stock</div>
                  <div className={styles.quickSub}>Record a delivery</div>
                </button>
              </div>
            </div>

            {/* Recent orders */}
            <div>
              <div className={styles.sectionTitle}>Recent orders</div>
              <div className={styles.recentOrders}>
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className={styles.recentOrderRow} onClick={() => setTab('orders')}>
                    <span className={`${styles.orderPill} ${
                      order.status === 'PENDING' ? styles.orderPillPending :
                      order.status === 'APPROVED' ? styles.orderPillApproved :
                      styles.orderPillRejected
                    }`}>{order.status.toLowerCase()}</span>
                    <span className={styles.orderProduct}>{orderSummary(order)} · {order.type?.toLowerCase()}</span>
                    <span className={styles.orderMeta}>{order.items?.length ?? 0} items</span>
                    <span className={styles.orderAmount}>KES {Number(order.totalAmount ?? 0).toLocaleString()}</span>
                    <span className={styles.orderTime}>{formatDistanceToNow(new Date(order.createdAt), { addSuffix: false })} ago</span>
                  </div>
                ))}
                {orders.length > 5 && (
                  <div className={styles.viewAll} onClick={() => setTab('orders')}>View all {total} orders →</div>
                )}
              </div>
            </div>
          </div>
        )}

        {tab !== 'home' && (
          <LowStockBanner alerts={alerts} loading={alertsLoading} onRefresh={loadAlerts} onUpdateThreshold={handleUpdateThreshold} />
        )}
        {tab === 'orders' && (
          <OrderQueue orders={orders} total={total} loading={loading} filter={filter} onFilterChange={(f) => setFilter(f as StatusFilter)} onAction={handleAction} onRefresh={loadOrders} />
        )}
        {tab === 'inventory' && <InventoryPanel ref={inventoryRef} />}
        {tab === 'kiosk' && <KioskPanel onPushKioskMode={pushKioskMode} />}
      </main>
    </div>
  );
}
