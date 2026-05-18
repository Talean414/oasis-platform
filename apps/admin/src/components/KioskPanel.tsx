'use client';

import { formatDistanceToNow } from 'date-fns';
import { useAdminAuthStore } from '../store/auth.store';
import { useKioskStore } from '../store/kiosk.store';
import { KioskEmployee } from '../types';
import styles from './KioskPanel.module.css';

interface Props {
  onPushKioskMode: (employeeId: string, mode: 'NORMAL' | 'KIOSK', setBy: string) => void;
}

export function KioskPanel({ onPushKioskMode }: Props) {
  const { employees } = useKioskStore();
  const { userId } = useAdminAuthStore();
  const list = Object.values(employees);

  function handleToggle(emp: KioskEmployee) {
    const next = emp.kioskMode === 'KIOSK' ? 'NORMAL' : 'KIOSK';
    onPushKioskMode(emp.employeeId, next, userId!);
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1 className={styles.title}>Kiosk control</h1>
        <p className={styles.subtitle}>
          Remotely lock or unlock employee devices. Exit attempts are logged live.
        </p>
      </div>

      {list.length === 0 ? (
        <div className={styles.empty}>
          No employees connected yet. They appear here once they log in.
        </div>
      ) : (
        <div className={styles.list}>
          {list.map((emp) => {
            const isKiosk = emp.kioskMode === 'KIOSK';
            return (
              <div key={emp.employeeId} className={styles.card}>
                <div className={styles.cardLeft}>
                  <div className={styles.avatar}>
                    {(emp.employeeName ?? 'E')[0].toUpperCase()}
                  </div>
                  <div className={styles.info}>
                    <span className={styles.name}>{emp.employeeName}</span>
                    <span className={styles.id}>{emp.employeeId.slice(0, 12)}…</span>
                    {emp.lastSeen && (
                      <span className={styles.lastSeen}>
                        Last activity {formatDistanceToNow(new Date(emp.lastSeen), { addSuffix: true })}
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.cardRight}>
                  {/* Exit attempt counter */}
                  {emp.exitAttempts > 0 && (
                    <div className={styles.attemptsBadge}>
                      <span className={styles.attemptsIcon}>⚠</span>
                      <span className={styles.attemptsCount}>{emp.exitAttempts}</span>
                      <span className={styles.attemptsLabel}>
                        exit {emp.exitAttempts === 1 ? 'attempt' : 'attempts'}
                      </span>
                    </div>
                  )}

                  {/* Mode badge */}
                  <span className={`${styles.modeBadge} ${isKiosk ? styles.modeBadgeKiosk : styles.modeBadgeNormal}`}>
                    {isKiosk ? '🔒 Kiosk' : '✓ Normal'}
                  </span>

                  {/* Toggle button */}
                  <button
                    className={`${styles.toggleBtn} ${isKiosk ? styles.toggleBtnUnlock : styles.toggleBtnLock}`}
                    onClick={() => handleToggle(emp)}
                  >
                    {isKiosk ? 'Unlock' : 'Lock'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
