import { create } from 'zustand';

import { KioskEmployee } from '../types';

interface KioskStore {
  /**
   * Employees keyed by employeeId
   */
  employees: Record<
    string,
    KioskEmployee
  >;

  /**
   * Create or update employee presence
   */
  upsertEmployee: (
    employee: KioskEmployee,
  ) => void;

  /**
   * Update kiosk mode
   */
  setKioskMode: (
    employeeId: string,
    mode:
      | 'NORMAL'
      | 'KIOSK',
  ) => void;

  /**
   * Track kiosk exit attempts
   */
  incrementExitAttempts: (
    employeeId: string,
    count: number,
  ) => void;

  /**
   * Remove disconnected employee
   */
  removeEmployee: (
    employeeId: string,
  ) => void;

  /**
   * Clear store
   */
  clear: () => void;
}

export const useKioskStore =
  create<KioskStore>(
    (set) => ({
      employees: {},

      // ─────────────────────────────────────────────
      // UPSERT EMPLOYEE
      // ─────────────────────────────────────────────

      upsertEmployee:
        (employee) =>
          set((s) => ({
            employees: {
              ...s.employees,

              [employee.employeeId]:
                employee,
            },
          })),

      // ─────────────────────────────────────────────
      // SET KIOSK MODE
      // ─────────────────────────────────────────────

      setKioskMode:
        (
          employeeId,
          mode,
        ) =>
          set((s) => ({
            employees: {
              ...s.employees,

              [employeeId]:
                {
                  ...s.employees[
                    employeeId
                  ],

                  kioskMode:
                    mode,

                  /**
                   * Reset exit attempts
                   * when returning
                   * to NORMAL mode.
                   */
                  exitAttempts:
                    mode ===
                    'NORMAL'
                      ? 0
                      : s
                          .employees[
                          employeeId
                        ]
                          ?.exitAttempts ??
                        0,
                },
            },
          })),

      // ─────────────────────────────────────────────
      // EXIT ATTEMPTS
      // ─────────────────────────────────────────────

      incrementExitAttempts:
        (
          employeeId,
          count,
        ) =>
          set((s) => ({
            employees: {
              ...s.employees,

              [employeeId]:
                {
                  ...s.employees[
                    employeeId
                  ],

                  exitAttempts:
                    count,

                  lastSeen:
                    new Date().toISOString(),
                },
            },
          })),

      // ─────────────────────────────────────────────
      // REMOVE EMPLOYEE
      // ─────────────────────────────────────────────

      removeEmployee:
        (employeeId) =>
          set((s) => {
            const updated = {
              ...s.employees,
            };

            delete updated[
              employeeId
            ];

            return {
              employees:
                updated,
            };
          }),

      // ─────────────────────────────────────────────
      // CLEAR STORE
      // ─────────────────────────────────────────────

      clear: () =>
        set({
          employees: {},
        }),
    }),
  );
