'use client';

import { useRouter } from 'next/navigation';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  InventoryPanel,
  InventoryPanelHandle,
} from '../../components/InventoryPanel';

import { KioskPanel } from '../../components/KioskPanel';

import { OrderQueue } from '../../components/OrderQueue';

import { useAdminSocket } from '../../hooks/useAdminSocket';

import {
  adminLogout,
  fetchOrders,
  updateOrderStatus,
} from '../../services/api';

import { useAdminAuthStore } from '../../store/auth.store';

import { Order } from '../../types';

import styles from './dashboard.module.css';

type Tab =
  | 'orders'
  | 'inventory'
  | 'kiosk';

type StatusFilter =
  | 'ALL'
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'ON_HOLD';

export default function DashboardPage() {
  const router = useRouter();

  const inventoryRef =
    useRef<InventoryPanelHandle>(
      null,
    );

  const {
    hydrated,
    hydrate,
    accessToken,
    branchId,
    role,
  } = useAdminAuthStore();

  const [tab, setTab] =
    useState<Tab>('orders');

  const [orders, setOrders] =
    useState<Order[]>([]);

  const [total, setTotal] =
    useState(0);

  const [filter, setFilter] =
    useState<StatusFilter>(
      'PENDING',
    );

  const [loading, setLoading] =
    useState(true);

  const [pendingCount, setPendingCount] =
    useState(0);

  // ─────────────────────────────────────────────
  // HYDRATE STORE
  // ─────────────────────────────────────────────

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // ─────────────────────────────────────────────
  // WAIT FOR HYDRATION
  // ─────────────────────────────────────────────

  useEffect(() => {
    if (!hydrated) return;

    if (!accessToken) {
      router.push('/login');
    }
  }, [
    hydrated,
    accessToken,
    router,
  ]);

  // ─────────────────────────────────────────────
  // LOAD ORDERS
  // ─────────────────────────────────────────────

  const loadOrders =
    useCallback(async () => {
      if (!accessToken) return;

      setLoading(true);

      try {
        const result =
          await fetchOrders({
            branchId:
              branchId ??
              undefined,

            status:
              filter === 'ALL'
                ? undefined
                : filter,

            limit: 50,
          });

        setOrders(result.orders);

        setTotal(result.total);
      } catch {
      } finally {
        setLoading(false);
      }
    }, [
      accessToken,
      branchId,
      filter,
    ]);

  useEffect(() => {
    if (!hydrated) return;

    loadOrders();
  }, [
    hydrated,
    loadOrders,
  ]);

  // ─────────────────────────────────────────────
  // PENDING COUNT
  // ─────────────────────────────────────────────

  useEffect(() => {
    if (!accessToken) return;

    fetchOrders({
      branchId:
        branchId ?? undefined,

      status: 'PENDING',

      limit: 1,
    })
      .then((r) =>
        setPendingCount(r.total),
      )
      .catch(() => {});
  }, [
    accessToken,
    branchId,
    orders,
  ]);

  // ─────────────────────────────────────────────
  // ADMIN SOCKET
  // ─────────────────────────────────────────────

  const { pushKioskMode } =
    useAdminSocket({
      onOrderCreated: (order) => {
        console.group(
          '📦 SOCKET ORDER CREATED',
        );

        console.log(
          'Incoming Order:',
          order,
        );

        console.log(
          'Items:',
          order.items,
        );

        console.log(
          'Items Array:',
          Array.isArray(
            order.items,
          ),
        );

        console.groupEnd();

        const normalizedOrder = {
          ...order,

          items: Array.isArray(
            order.items,
          )
            ? order.items
            : [],
        };

        setOrders((prev) => {
          if (
            filter !== 'ALL' &&
            filter !== 'PENDING'
          ) {
            return prev;
          }

          return [
            normalizedOrder,
            ...prev,
          ];
        });

        setPendingCount(
          (n) => n + 1,
        );
      },

      onOrderUpdated: (order) => {
        console.group(
          '🔄 SOCKET ORDER UPDATED',
        );

        console.log(
          'Updated Order:',
          order,
        );

        console.log(
          'Items:',
          order.items,
        );

        console.log(
          'Items Array:',
          Array.isArray(
            order.items,
          ),
        );

        console.groupEnd();

        const normalizedOrder = {
          ...order,

          items: Array.isArray(
            order.items,
          )
            ? order.items
            : [],
        };

        setOrders((prev) =>
          prev.map((o) =>
            o.id === normalizedOrder.id
              ? normalizedOrder
              : o,
          ),
        );
      },

      onInventoryUpdated:
        () => {
          console.log(
            '📦 Triggering inventory refresh from socket event',
          );

          inventoryRef.current?.refreshGlobal();
        },
    });

  // ─────────────────────────────────────────────
  // ORDER ACTIONS
  // ─────────────────────────────────────────────

  async function handleAction(
    orderId: string,

    status:
      | 'APPROVED'
      | 'REJECTED'
      | 'ON_HOLD',

    reason?: string,
  ) {
    try {
      const updated =
        await updateOrderStatus(
          orderId,
          {
            status,
            reason,
          },
        );

      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? updated
            : o,
        ),
      );

      if (status !== 'ON_HOLD') {
        setPendingCount((n) =>
          Math.max(0, n - 1),
        );
      }
    } catch (err: any) {
      alert(
        err?.response?.data
          ?.message ??
          'Action failed.',
      );
    }
  }

  // ─────────────────────────────────────────────
  // LOGOUT
  // ─────────────────────────────────────────────

  async function handleLogout() {
    await adminLogout();

    router.push('/login');
  }

  // ─────────────────────────────────────────────
  // IMPORTANT
  // ─────────────────────────────────────────────

  if (!hydrated) {
    return null;
  }

  if (!accessToken) {
    return null;
  }

  // ─────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────

  return (
    <div className={styles.root}>
      <aside className={styles.sidebar}>
        <div
          className={
            styles.sidebarBrand
          }
        >
          Oasis Admin
        </div>

        <nav className={styles.nav}>
          <button
            className={`${styles.navItem} ${
              tab === 'orders'
                ? styles.navItemActive
                : ''
            }`}
            onClick={() =>
              setTab('orders')
            }
          >
            <span
              className={
                styles.navIcon
              }
            >
              ⬡
            </span>

            Orders

            {pendingCount > 0 && (
              <span
                className={
                  styles.navBadge
                }
              >
                {pendingCount}
              </span>
            )}
          </button>

          <button
            className={`${styles.navItem} ${
              tab === 'inventory'
                ? styles.navItemActive
                : ''
            }`}
            onClick={() =>
              setTab(
                'inventory',
              )
            }
          >
            <span
              className={
                styles.navIcon
              }
            >
              ⊞
            </span>

            Inventory
          </button>

          <button
            className={`${styles.navItem} ${
              tab === 'kiosk'
                ? styles.navItemActive
                : ''
            }`}
            onClick={() =>
              setTab('kiosk')
            }
          >
            <span
              className={
                styles.navIcon
              }
            >
              ⊟
            </span>

            Kiosk control
          </button>
        </nav>

        <div
          className={
            styles.sidebarFooter
          }
        >
          <div
            className={
              styles.sessionInfo
            }
          >
            <span
              className={
                styles.sessionRole
              }
            >
              {role}
            </span>

            <span
              className={
                styles.sessionBranch
              }
            >
              {branchId}
            </span>
          </div>

          <button
            className={
              styles.logoutBtn
            }
            onClick={
              handleLogout
            }
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        {tab === 'orders' && (
          <OrderQueue
            orders={orders}
            total={total}
            loading={loading}
            filter={filter}
            onFilterChange={(f) =>
              setFilter(
                f as StatusFilter,
              )
            }
            onAction={
              handleAction
            }
            onRefresh={
              loadOrders
            }
          />
        )}

        {tab === 'inventory' && (
          <InventoryPanel
            ref={inventoryRef}
          />
        )}

        {tab === 'kiosk' && (
          <KioskPanel
            onPushKioskMode={
              pushKioskMode
            }
          />
        )}
      </main>
    </div>
  );
}
