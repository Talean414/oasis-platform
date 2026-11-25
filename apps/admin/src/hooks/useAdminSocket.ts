'use client';

import {
  useEffect,
  useRef,
} from 'react';

import { useAdminAuthStore } from '../store/auth.store';

import { useKioskStore } from '../store/kiosk.store';

import { Order } from '../types';

const REALTIME_URL =
  process.env
    .NEXT_PUBLIC_REALTIME_URL ||
  defaultRealtimeUrl();

/**
 * Local development talks to the local realtime container. Any deployed
 * hostname (admin.shopoasis.ke, Vercel preview, custom domain) uses the
 * public WebSocket endpoint, so a missing Vercel env var cannot silently
 * leave live updates pointing at localhost.
 */
function defaultRealtimeUrl() {
  if (typeof window === 'undefined') return 'http://localhost:3006';
  const host = window.location.hostname;
  const isLocal =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '10.111.99.125';
  return isLocal ? 'http://localhost:3006' : 'wss://ws.shopoasis.ke';
}

/**
 * Avoid importing socket.io-client
 * at module level because it can
 * break Next.js prerendering.
 */
let socket: any = null;

interface InventoryUpdatedPayload {
  type: string;

  productId: string;

  productName: string;

  quantity: number;

  totalAvailable: number;

  performedBy: string;
}

interface Callbacks {
  onOrderCreated?: (
    order: Order,
  ) => void;

  // Status events carry a partial order: orderId, status, total and maybe a
  // reason. They are patches, not full rows, so the queue merges them into
  // the existing order instead of replacing it.
  onOrderUpdated?: (
    order: Partial<Order> & { orderId?: string },
  ) => void;

  onInventoryUpdated?: (
    payload: InventoryUpdatedPayload,
  ) => void;
}

export function useAdminSocket(
  callbacks: Callbacks = {},
) {
  const {
    accessToken,
    branchId,
  } = useAdminAuthStore();

  const {
    setKioskMode,
    incrementExitAttempts,
  } = useKioskStore();

  const cbRef =
    useRef(callbacks);

  /**
   * Keep latest callbacks
   * without recreating socket.
   */
  useEffect(() => {
    cbRef.current = callbacks;
  }, [callbacks]);

  useEffect(() => {
    async function connectSocket() {
      if (
        !accessToken ||
        !branchId
      ) {
        return;
      }

      /**
       * Prevent duplicate sockets.
       */
      if (socket) {
        return;
      }

      /**
       * Dynamically import
       * socket.io-client ONLY
       * on the client.
       */
      const {
        io,
      } = await import(
        'socket.io-client'
      );

      socket = io(
        REALTIME_URL,
        {
          auth: {
            token:
              accessToken,
          },

          transports: [
            'websocket',
          ],

          reconnection: true,
        },
      );

      // ─────────────────────────────────────────────
      // CONNECT
      // ─────────────────────────────────────────────

      socket.on(
        'connect',
        () => {
          console.log(
            '✅ Admin socket connected',
          );

          socket.emit(
            'join_branch',
            branchId,
          );

          console.log(
            '📤 Admin joined branch:',
            branchId,
          );
        },
      );

      // ─────────────────────────────────────────────
      // EMPLOYEES SNAPSHOT
      // ─────────────────────────────────────────────

      socket.on(
        'employees.snapshot',
        (
          employees: Array<{
            employeeId: string;

            employeeName:
              | string
              | null;

            branchId: string;

            kioskMode:
              | 'NORMAL'
              | 'KIOSK';

            lastSeen: string;
          }>,
        ) => {
          console.log(
            '📦 employees.snapshot received:',
            employees,
          );

          employees.forEach(
            (emp) => {
              useKioskStore
                .getState()
                .upsertEmployee({
                  employeeId:
                    emp.employeeId,

                  employeeName:
                    emp.employeeName ??
                    'Unknown Employee',

                  branchId:
                    emp.branchId,

                  kioskMode:
                    emp.kioskMode,

                  lastSeen:
                    emp.lastSeen,

                  exitAttempts: 0,
                });
            },
          );
        },
      );

      // ─────────────────────────────────────────────
      // INVENTORY UPDATED
      // ─────────────────────────────────────────────

      socket.on(
        'inventory.updated',
        (
          payload: InventoryUpdatedPayload,
        ) => {
          console.log(
            '📦 inventory.updated received:',
            payload,
          );

          cbRef.current.onInventoryUpdated?.(
            payload,
          );
        },
      );

      // ─────────────────────────────────────────────
      // ORDER CREATED
      // ─────────────────────────────────────────────

      socket.on(
        'order.created',
        (order: Order) => {
          console.log(
            '📦 order.created received:',
            order,
          );

          cbRef.current.onOrderCreated?.(
            order,
          );
        },
      );

      // ─────────────────────────────────────────────
      // ORDER APPROVED
      // ─────────────────────────────────────────────

      socket.on(
        'order.approved',
        (order: Order) => {
          console.log(
            '✅ order.approved:',
            order,
          );

          cbRef.current.onOrderUpdated?.(
            order,
          );
        },
      );

      // ─────────────────────────────────────────────
      // ORDER COMPLETED
      // The till completes a sale once stock has moved. This is the normal
      // end state for a paid sale, so the queue must refresh on it too.
      // ─────────────────────────────────────────────

      socket.on(
        'order.completed',
        (order: Order) => {
          console.log(
            '✅ order.completed:',
            order,
          );

          cbRef.current.onOrderUpdated?.(
            order,
          );
        },
      );

      // ─────────────────────────────────────────────
      // ORDER REJECTED
      // ─────────────────────────────────────────────

      socket.on(
        'order.rejected',
        (order: Order) => {
          console.log(
            '❌ order.rejected:',
            order,
          );

          cbRef.current.onOrderUpdated?.(
            order,
          );
        },
      );

      // ─────────────────────────────────────────────
      // ORDER CANCELLED
      // ─────────────────────────────────────────────

      socket.on(
        'order.cancelled',
        (order: Order) => {
          console.log(
            '🚫 order.cancelled:',
            order,
          );

          cbRef.current.onOrderUpdated?.(
            order,
          );
        },
      );

      // ─────────────────────────────────────────────
      // ORDER ON HOLD
      // ─────────────────────────────────────────────

      socket.on(
        'order.on_hold',
        (order: Order) => {
          console.log(
            '⏸️ order.on_hold:',
            order,
          );

          cbRef.current.onOrderUpdated?.(
            order,
          );
        },
      );

      // ─────────────────────────────────────────────
      // EMPLOYEE CONNECTED
      // ─────────────────────────────────────────────

      socket.on(
        'employee.connected',
        (payload: {
          employeeId: string;

          employeeName:
            | string
            | null;

          branchId: string;

          kioskMode:
            | 'NORMAL'
            | 'KIOSK';

          lastSeen: string;
        }) => {
          console.log(
            '👤 employee.connected:',
            payload,
          );

          useKioskStore
            .getState()
            .upsertEmployee({
              employeeId:
                payload.employeeId,

              employeeName:
                payload.employeeName ??
                'Unknown Employee',

              branchId:
                payload.branchId,

              kioskMode:
                payload.kioskMode,

              lastSeen:
                payload.lastSeen,

              exitAttempts: 0,
            });
        },
      );

      // ─────────────────────────────────────────────
      // EMPLOYEE DISCONNECTED
      // ─────────────────────────────────────────────

      socket.on(
        'employee.disconnected',
        (payload: {
          employeeId: string;
        }) => {
          console.log(
            '👋 employee.disconnected:',
            payload,
          );

          useKioskStore
            .getState()
            .removeEmployee(
              payload.employeeId,
            );
        },
      );

      // ─────────────────────────────────────────────
      // KIOSK EXIT ATTEMPTS
      // ─────────────────────────────────────────────

      socket.on(
        'kiosk.exit_attempt',
        (payload: {
          employeeId: string;

          branchId: string;

          attemptCount: number;

          timestamp: string;
        }) => {
          console.log(
            '🚨 kiosk.exit_attempt:',
            payload,
          );

          incrementExitAttempts(
            payload.employeeId,
            payload.attemptCount,
          );
        },
      );
    }

    connectSocket();

    // ─────────────────────────────────────────────
    // CLEANUP
    // ─────────────────────────────────────────────

    return () => {
      console.log(
        '🧹 Cleaning admin socket',
      );

      socket?.disconnect();

      socket = null;
    };
  }, [
    accessToken,
    branchId,
    incrementExitAttempts,
  ]);

  // ─────────────────────────────────────────────
  // ADMIN PUSHES KIOSK MODE
  // ─────────────────────────────────────────────

  function pushKioskMode(
    employeeId: string,

    mode:
      | 'NORMAL'
      | 'KIOSK',

    setBy: string,
  ) {
    console.log(
      '📤 pushKioskMode:',
      {
        employeeId,
        branchId,
        mode,
      },
    );

    console.log(
      '🔌 Socket state:',
      socket?.connected,
    );

    socket?.emit(
      'kiosk.set',
      {
        employeeId,

        branchId,

        mode,

        setBy,

        timestamp:
          new Date().toISOString(),
      },
    );

    setKioskMode(
      employeeId,
      mode,
    );
  }

  return {
    pushKioskMode,
  };
}
