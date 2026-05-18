'use client';

import {
  useEffect,
  useRef,
} from 'react';

import {
  io,
  Socket,
} from 'socket.io-client';

import { useAdminAuthStore } from '../store/auth.store';

import { useKioskStore } from '../store/kiosk.store';

import { Order } from '../types';

const REALTIME_URL =
  process.env
    .NEXT_PUBLIC_REALTIME_URL ??
  'http://localhost:3006';

let socket:
  | Socket
  | null = null;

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

  onOrderUpdated?: (
    order: Order,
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
   * Keep callback refs updated
   * without re-running socket effect.
   */
  useEffect(() => {
    cbRef.current = callbacks;
  });

  useEffect(() => {
    if (
      !accessToken ||
      !branchId
    ) {
      return;
    }

    if (socket) return;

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

        socket!.emit(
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

        /**
         * Trigger inventory refresh
         * in admin dashboard.
         */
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
    // ORDER STATUS UPDATES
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
