'use client';

import { useEffect, useState } from 'react';
import { LowStockAlert } from '../services/api';
import styles from './LowStockBanner.module.css';

interface Props {
  alerts: LowStockAlert[];
  loading: boolean;
  onRefresh: () => void;
  onUpdateThreshold: (
    alert: LowStockAlert,
    newThreshold: number,
  ) => Promise<void>;
}

export function LowStockBanner({
  alerts,
  loading,
  onRefresh,
  onUpdateThreshold,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingVal, setEditingVal] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);

  // Re-show banner when new alerts come in after dismissal
  useEffect(() => {
    if (alerts.length > 0) setDismissed(false);
  }, [alerts.length]);

  if (loading || alerts.length === 0 || dismissed) return null;

  const branchAlerts = alerts.filter((a) => a.type === 'branch');
  const globalAlerts = alerts.filter((a) => a.type === 'global');

  function alertKey(alert: LowStockAlert) {
    return `${alert.type}-${alert.productId}-${alert.branchId ?? 'global'}`;
  }

  async function handleSaveThreshold(alert: LowStockAlert) {
    const val = parseInt(editingVal, 10);
    if (!val || val < 0) return;
    const key = alertKey(alert);
    setSavingId(key);
    try {
      await onUpdateThreshold(alert, val);
      setEditingId(null);
      setEditingVal('');
      onRefresh();
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className={styles.banner}>
      {/* ── Summary row ── */}
      <div className={styles.summary}>
        <div className={styles.summaryLeft}>
          <span className={styles.icon}>⚠</span>
          <span className={styles.summaryText}>
            <strong>{alerts.length}</strong> low stock alert{alerts.length !== 1 ? 's' : ''}
            {branchAlerts.length > 0 && globalAlerts.length > 0 && (
              <span className={styles.breakdown}>
                {' '}·{' '}
                {branchAlerts.length} branch, {globalAlerts.length} global
              </span>
            )}
          </span>
        </div>

        <div className={styles.summaryRight}>
          <button className={styles.toggleBtn} onClick={() => setExpanded((v) => !v)}>
            {expanded ? 'Hide details ▲' : 'Show details ▼'}
          </button>
          <button className={styles.refreshBtn} onClick={onRefresh} title="Refresh alerts">
            ↻
          </button>
          <button
            className={styles.dismissBtn}
            onClick={() => setDismissed(true)}
            title="Dismiss"
          >
            ✕
          </button>
        </div>
      </div>

      {/* ── Expanded alert list ── */}
      {expanded && (
        <div className={styles.alertList}>
          {/* Branch alerts */}
          {branchAlerts.length > 0 && (
            <div className={styles.alertGroup}>
              <div className={styles.groupLabel}>Branch stock</div>
              {branchAlerts.map((alert) => {
                const key = alertKey(alert);
                const isEditing = editingId === key;
                const isSaving = savingId === key;

                return (
                  <div key={key} className={styles.alertRow}>
                    <div className={styles.alertInfo}>
                      <span className={styles.alertSku}>{alert.productSku}</span>
                      <span className={styles.alertName}>{alert.productName}</span>
                      <span className={styles.alertBranch}>{alert.branchId}</span>
                    </div>

                    <div className={styles.alertStats}>
                      <span className={styles.alertFree}>
                        {alert.freeQuantity} free
                      </span>
                      <span className={styles.alertSep}>·</span>
                      <span className={styles.alertThreshold}>
                        threshold: {alert.threshold}
                      </span>
                      <span className={styles.alertDeficit}>
                        −{alert.deficit} below
                      </span>
                    </div>

                    <div className={styles.alertActions}>
                      {isEditing ? (
                        <>
                          <input
                            className={styles.thresholdInput}
                            type="number"
                            min={1}
                            value={editingVal}
                            onChange={(e) => setEditingVal(e.target.value)}
                            autoFocus
                            placeholder="New threshold"
                          />
                          <button
                            className={styles.saveThresholdBtn}
                            onClick={() => handleSaveThreshold(alert)}
                            disabled={isSaving || !editingVal}
                          >
                            {isSaving ? '…' : 'Save'}
                          </button>
                          <button
                            className={styles.cancelThresholdBtn}
                            onClick={() => { setEditingId(null); setEditingVal(''); }}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          className={styles.editThresholdBtn}
                          onClick={() => {
                            setEditingId(key);
                            setEditingVal(String(alert.threshold));
                          }}
                        >
                          ✎ Threshold
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Global alerts */}
          {globalAlerts.length > 0 && (
            <div className={styles.alertGroup}>
              <div className={styles.groupLabel}>Global warehouse</div>
              {globalAlerts.map((alert) => {
                const key = alertKey(alert);
                const isEditing = editingId === key;
                const isSaving = savingId === key;

                return (
                  <div key={key} className={styles.alertRow}>
                    <div className={styles.alertInfo}>
                      <span className={styles.alertSku}>{alert.productSku}</span>
                      <span className={styles.alertName}>{alert.productName}</span>
                      <span className={styles.alertGlobalBadge}>global</span>
                    </div>

                    <div className={styles.alertStats}>
                      <span className={styles.alertFree}>
                        {alert.availableQuantity} total
                      </span>
                      <span className={styles.alertSep}>·</span>
                      <span className={styles.alertThreshold}>
                        threshold: {alert.threshold}
                      </span>
                      <span className={styles.alertDeficit}>
                        −{alert.deficit} below
                      </span>
                    </div>

                    <div className={styles.alertActions}>
                      {isEditing ? (
                        <>
                          <input
                            className={styles.thresholdInput}
                            type="number"
                            min={1}
                            value={editingVal}
                            onChange={(e) => setEditingVal(e.target.value)}
                            autoFocus
                            placeholder="New threshold"
                          />
                          <button
                            className={styles.saveThresholdBtn}
                            onClick={() => handleSaveThreshold(alert)}
                            disabled={isSaving || !editingVal}
                          >
                            {isSaving ? '…' : 'Save'}
                          </button>
                          <button
                            className={styles.cancelThresholdBtn}
                            onClick={() => { setEditingId(null); setEditingVal(''); }}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          className={styles.editThresholdBtn}
                          onClick={() => {
                            setEditingId(key);
                            setEditingVal(String(alert.threshold));
                          }}
                        >
                          ✎ Threshold
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
