'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

import { InventoryPanel, InventoryPanelHandle } from '../../components/InventoryPanel';
import { KioskPanel } from '../../components/KioskPanel';
import { LowStockBanner } from '../../components/LowStockBanner';
import { OrderQueue } from '../../components/OrderQueue';
import { useAdminSocket } from '../../hooks/useAdminSocket';
import {
  adminLogout,
  fetchLowStockAlerts,
  fetchOrders,
  LowStockAlert,
  updateBranchThreshold,
  updateGlobalThreshold,
  updateOrderStatus,
} from '../../services/api';
import { useAdminAuthStore } from '../../store/auth.store';
import { Order } from '../../types';
import styles from './dashboard.module.css';

type Tab = 'orders' | 'inventory' | 'kiosk';
type StatusFilter = 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'ON_HOLD';

export default function DashboardPage() {
  const router = useRouter();
  const inventoryRef = useRef<InventoryPanelHandle>(null);

  const { hydrated, hydrate, accessToken, branchId, role } = useAdminAuthStore();

  const [tab, setTab] = useState<Tab>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState<StatusFilter>('PENDING');
  const [loading, setLoading] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);

  // ── Low stock alerts ─────────────────────────────────────────────────────
  const [alerts, setAlerts] = useState<LowStockAlert[]>([]);
  const [alertsLoading, setAlertsLoading] = useState(false);

  // ─────────────────────────────────────────────
  // HYDRATE STORE
  // ─────────────────────────────────────────────

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    if (!accessToken) router.push('/login');
  }, [hydrated, accessToken, router]);

  // ─────────────────────────────────────────────
  // LOAD ORDERS
  // ─────────────────────────────────────────────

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
    } catch {
    } finally {
      setLoading(false);
    }
  }, [accessToken, branchId, filter]);

  useEffect(() => {
    if (!hydrated) return;
    loadOrders();
  }, [hydrated, loadOrders]);

  // ─────────────────────────────────────────────
  // PENDING COUNT
  // ─────────────────────────────────────────────

  useEffect(() => {
    if (!accessToken) return;
    fetchOrders({ branchId: branchId ?? undefined, status: 'PENDING', limit: 1 })
      .then((r) => setPendingCount(r.total))
      .catch(() => {});
  }, [accessToken, branchId, orders]);

  // ─────────────────────────────────────────────
  // LOW STOCK ALERTS
  // ─────────────────────────────────────────────

  const loadAlerts = useCallback(async () => {
    if (!accessToken || !branchId) return;
    setAlertsLoading(true);
    try {
      const result = await fetchLowStockAlerts(branchId);
      setAlerts([...result.branch, ...result.global]);
    } catch {
      // Non-critical — don't surface error, just show no alerts
    } finally {
      setAlertsLoading(false);
    }
  }, [accessToken, branchId]);

  // Load alerts on mount and refresh every 5 minutes
  useEffect(() => {
    if (!hydrated) return;
    loadAlerts();
    const interval = setInterval(loadAlerts, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [hydrated, loadAlerts]);

  async function handleUpdateThreshold(alert: LowStockAlert, newThreshold: number) {
    if (alert.type === 'global') {
      await updateGlobalThreshold(alert.productId, newThreshold);
    } else {
      await updateBranchThreshold(alert.branchId!, alert.productId, newThreshold);
    }
    // Refresh alerts after threshold change
    await loadAlerts();
  }

  // ─────────────────────────────────────────────
  // ADMIN SOCKET
  // ─────────────────────────────────────────────

  const { pushKioskMode } = useAdminSocket({
    onOrderCreated: (order) => {
      const normalizedOrder = {
        ...order,
        items: Array.isArray(order.items) ? order.items : [],
      };
      setOrders((prev) => {
        if (filter !== 'ALL' && filter !== 'PENDING') return prev;
        return [normalizedOrder, ...prev];
      });
      setPendingCount((n) => n + 1);
    },

    onOrderUpdated: (order) => {
      const normalizedOrder = {
        ...order,
        items: Array.isArray(order.items) ? order.items : [],
      };
      setOrders((prev) =>
        prev.map((o) => (o.id === normalizedOrder.id ? normalizedOrder : o)),
      );
    },

    onInventoryUpdated: () => {
      inventoryRef.current?.refreshGlobal();
      // Also refresh alerts when inventory changes
      loadAlerts();
    },
  });

  // ─────────────────────────────────────────────
  // ORDER ACTIONS
  // ─────────────────────────────────────────────

  async function handleAction(
    orderId: string,
    status: 'APPROVED' | 'REJECTED' | 'ON_HOLD',
    reason?: string,
  ) {
    try {
      const updated = await updateOrderStatus(orderId, { status, reason });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
      if (status !== 'ON_HOLD') {
        setPendingCount((n) => Math.max(0, n - 1));
      }
    } catch (err: any) {
      alert(err?.response?.data?.message ?? 'Action failed.');
    }
  }

  // ─────────────────────────────────────────────
  // LOGOUT
  // ─────────────────────────────────────────────

  async function handleLogout() {
    await adminLogout();
    router.push('/login');
  }

  if (!hydrated || !accessToken) return null;

  // ─────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────

  return (
    <div className={styles.root}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarBrand}>Oasis Admin</div>

        <nav className={styles.nav}>
          <button
            className={`${styles.navItem} ${tab === 'orders' ? styles.navItemActive : ''}`}
            onClick={() => setTab('orders')}
          >
            <span className={styles.navIcon}>⬡</span>
            Orders
            {pendingCount > 0 && (
              <span className={styles.navBadge}>{pendingCount}</span>
            )}
          </button>

          <button
            className={`${styles.navItem} ${tab === 'inventory' ? styles.navItemActive : ''}`}
            onClick={() => setTab('inventory')}
          >
            <span className={styles.navIcon}>⊞</span>
            Inventory
            {/* Show alert count badge on inventory nav item */}
            {alerts.length > 0 && (
              <span className={`${styles.navBadge} ${styles.navBadgeWarn}`}>
                {alerts.length}
              </span>
            )}
          </button>

          <button
            className={`${styles.navItem} ${tab === 'kiosk' ? styles.navItemActive : ''}`}
            onClick={() => setTab('kiosk')}
          >
            <span className={styles.navIcon}>⊟</span>
            Kiosk control
          </button>
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.sessionInfo}>
            <span className={styles.sessionRole}>{role}</span>
            <span className={styles.sessionBranch}>{branchId}</span>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        {/* ── Low stock banner — visible on ALL tabs ── */}
        <LowStockBanner
          alerts={alerts}
          loading={alertsLoading}
          onRefresh={loadAlerts}
          onUpdateThreshold={handleUpdateThreshold}
        />

        {tab === 'orders' && (
          <OrderQueue
            orders={orders}
            total={total}
            loading={loading}
            filter={filter}
            onFilterChange={(f) => setFilter(f as StatusFilter)}
            onAction={handleAction}
            onRefresh={loadOrders}
          />
        )}

        {tab === 'inventory' && <InventoryPanel ref={inventoryRef} />}

        {tab === 'kiosk' && <KioskPanel onPushKioskMode={pushKioskMode} />}
      </main>
    </div>
  );
}
