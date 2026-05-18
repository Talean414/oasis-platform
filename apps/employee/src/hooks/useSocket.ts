import {
  useEffect,
  useRef,
} from 'react';

import {
  io,
  Socket,
} from 'socket.io-client';

import { OrderStatusPayload } from '../services/order-status.types';

import { useAuthStore } from '../store/auth.store';

const REALTIME_URL =
  process.env
    .EXPO_PUBLIC_REALTIME_URL ??
  'http://10.111.99.125:3006';

let socketInstance:
  | Socket
  | null = null;

/**
 * Prevent duplicate connection attempts.
 */
let isConnecting = false;

export function useSocket(
  onOrderStatus?: (
    payload: OrderStatusPayload,
  ) => void,
) {
  const {
    accessToken,
    branchId,
    employeeId,
    incrementExitAttempts,
    setKioskMode,
  } = useAuthStore();

  const initialized =
    useRef(false);

  const onOrderStatusRef =
    useRef(onOrderStatus);

  /**
   * Keep callback ref current
   * without re-running socket effect.
   */
  useEffect(() => {
    onOrderStatusRef.current =
      onOrderStatus;
  });

  useEffect(() => {
    console.log(
      '🔌 useSocket effect fired',
    );

    console.log(
      '  accessToken:',
      !!accessToken,
    );

    console.log(
      '  branchId:',
      branchId,
    );

    console.log(
      '  employeeId:',
      employeeId,
    );

    if (
      !accessToken ||
      !branchId ||
      !employeeId
    ) {
      console.log(
        '⛔ useSocket blocked — missing value above',
      );

      return;
    }

    if (initialized.current) {
      console.log(
        '⚠️ Socket already initialized',
      );

      return;
    }

    initialized.current = true;
    isConnecting = true;

    socketInstance = io(
      REALTIME_URL,
      {
        auth: {
          token: accessToken,
        },

        transports: [
          'websocket',
        ],

        reconnection: true,

        reconnectionAttempts:
          Infinity,

        reconnectionDelay: 2000,
      },
    );

    // ─────────────────────────────────────────────
    // SOCKET CONNECTED
    // ─────────────────────────────────────────────

    socketInstance.on(
      'connect',
      () => {
        console.log(
          '✅ Socket connected to realtime',
        );

        isConnecting = false;

        socketInstance!.emit(
          'join_branch',
          branchId,
        );

        console.log(
          '📤 Emitted join_branch:',
          branchId,
        );

        const state =
          useAuthStore.getState();

        console.log(
          '📤 Emitting join_employee with:',
          {
            employeeId,

            branchId,

            employeeName:
              state.employeeName,

            kioskMode:
              state.kioskMode,
          },
        );

        socketInstance!.emit(
          'join_employee',
          {
            employeeId,

            branchId,

            employeeName:
              state.employeeName ??
              undefined,

            kioskMode:
              state.kioskMode ??
              'NORMAL',
          },
        );
      },
    );

    // ─────────────────────────────────────────────
    // SOCKET DISCONNECTED
    // ─────────────────────────────────────────────

    socketInstance.on(
      'disconnect',
      (reason) => {
        console.log(
          '🔌 Socket disconnected:',
          reason,
        );

        isConnecting = false;

        /**
         * Server-side disconnect
         * usually means auth/token issue.
         */
        if (
          reason ===
          'io server disconnect'
        ) {
          console.log(
            '⚠️ Server forced disconnect — likely expired token',
          );
        }
      },
    );

    // ─────────────────────────────────────────────
    // SOCKET ERRORS
    // ─────────────────────────────────────────────

    socketInstance.on(
      'connect_error',
      (error) => {
        console.error(
          '❌ Socket connection error:',
          error.message,
        );

        isConnecting = false;
      },
    );

    // ─────────────────────────────────────────────
    // KIOSK MODE CHANGES
    // ─────────────────────────────────────────────

    socketInstance.on(
      'kiosk.set',
      (payload: any) => {
        console.log(
          '🔒 kiosk.set received:',
          payload,
        );

        setKioskMode(
          payload.mode,
        );

        /**
         * Re-announce employee presence
         * with updated kiosk mode
         * so admin dashboard updates live.
         */
        socketInstance?.emit(
          'join_employee',
          {
            employeeId,

            branchId,

            employeeName:
              useAuthStore.getState()
                .employeeName ??
              undefined,

            kioskMode:
              payload.mode,
          },
        );
      },
    );

    // ─────────────────────────────────────────────
    // ORDER STATUS EVENTS
    // ─────────────────────────────────────────────

    socketInstance.on(
      'order.status',
      (
        payload: OrderStatusPayload,
      ) => {
        console.log(
          '📦 order.status received:',
          payload,
        );

        onOrderStatusRef.current?.(
          payload,
        );
      },
    );

    // ─────────────────────────────────────────────
    // CLEANUP
    // ─────────────────────────────────────────────

    return () => {
      console.log(
        '🧹 Cleaning employee socket',
      );

      socketInstance?.disconnect();

      socketInstance = null;

      initialized.current = false;

      isConnecting = false;
    };
  }, [
    accessToken,
    branchId,
    employeeId,
  ]);

  // ─────────────────────────────────────────────
  // KIOSK EXIT ATTEMPTS
  // ─────────────────────────────────────────────

  function reportExitAttempt() {
    const state =
      useAuthStore.getState();

    const nextCount =
      state.kioskExitAttempts +
      1;

    console.log(
      '🚨 Reporting kiosk exit attempt:',
      {
        employeeId:
          state.employeeId,

        branchId:
          state.branchId,

        attemptCount:
          nextCount,
      },
    );

    incrementExitAttempts();

    socketInstance?.emit(
      'kiosk.exit_attempt',
      {
        employeeId:
          state.employeeId,

        branchId:
          state.branchId,

        attemptCount:
          nextCount,

        timestamp:
          new Date().toISOString(),
      },
    );
  }

  return {
    reportExitAttempt,
  };
}
