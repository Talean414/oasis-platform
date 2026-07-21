'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  controlService,
  fetchContainerStates,
  fetchSystemHealth,
  type ContainerState,
  type ServiceHealth,
} from '../services/api';
import { useAdminAuthStore } from '../store/auth.store';
import { toast } from '../store/toast.store';
import { Icon } from './ui/Icon';
import styles from './SystemPanel.module.css';

const SERVICE_LABELS: Record<string, string> = {
  auth: 'Authentication',
  employees: 'Employees',
  inventory: 'Inventory',
  orders: 'Orders',
  pricing: 'Pricing (legacy)',
  realtime: 'Realtime',
  notifications: 'Notifications',
};

function formatUptime(seconds: number | null): string {
  if (seconds == null) return '—';
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

// Live infrastructure monitoring + control. Health polls every 30s while the
// tab is open; SUPER_ADMIN additionally sees container state and can
// restart / stop / start any backend service (not the gateway — restarting
// the gateway from a panel served through it would lock you out).
export function SystemPanel() {
  const { role } = useAdminAuthStore();
  const isSuper = role === 'SUPER_ADMIN';

  const [services, setServices] = useState<ServiceHealth[]>([]);
  const [containers, setContainers] = useState<Map<string, ContainerState>>(new Map());
  const [dockerAvailable, setDockerAvailable] = useState(false);
  const [checkedAt, setCheckedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null); // service currently being acted on
  const [confirm, setConfirm] = useState<{ name: string; action: 'restart' | 'stop' | 'start' } | null>(null);

  const load = useCallback(async () => {
    try {
      const [health, states] = await Promise.all([
        fetchSystemHealth(),
        isSuper ? fetchContainerStates().catch(() => null) : Promise.resolve(null),
      ]);
      setServices(health.services);
      setCheckedAt(health.checkedAt);
      if (states) {
        setDockerAvailable(states.dockerAvailable);
        setContainers(new Map(states.containers.map((c) => [c.name, c])));
      }
      setError(null);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Could not reach the gateway health endpoint');
    } finally {
      setLoading(false);
    }
  }, [isSuper]);

  useEffect(() => {
    load();
    const interval = setInterval(load, 30_000);
    return () => clearInterval(interval);
  }, [load]);

  async function runAction(name: string, action: 'restart' | 'stop' | 'start') {
    setConfirm(null);
    setBusy(name);
    try {
      await controlService(name, action);
      toast.success(`${SERVICE_LABELS[name] ?? name}: ${action} issued`);
      // Give the container a moment before re-checking.
      setTimeout(load, action === 'start' ? 4000 : 2500);
    } catch (err: any) {
      toast.error(err?.response?.data?.message ?? `${action} failed`);
    } finally {
      setBusy(null);
    }
  }

  const downCount = services.filter((s) => s.status === 'down').length;

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>System health</h2>
          <p className={styles.subtitle}>
            {checkedAt
              ? `Last checked ${new Date(checkedAt).toLocaleTimeString()} · auto-refreshes every 30s`
              : 'Checking backend services…'}
          </p>
        </div>
        <button className={styles.refreshBtn} onClick={load} title="Refresh now">
          <Icon name="refresh" size={15} />
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {!loading && !error && (
        <div className={`${styles.statusBanner} ${downCount === 0 ? styles.statusOk : styles.statusBad}`}>
          <Icon name={downCount === 0 ? 'check' : 'alert'} size={16} />
          {downCount === 0
            ? `All ${services.length} services operational`
            : `${downCount} service${downCount > 1 ? 's' : ''} unreachable`}
        </div>
      )}

      <div className={styles.grid}>
        {services.map((s) => {
          const container = containers.get(s.name);
          const stopped = container?.state === 'exited';
          const canControl = isSuper && dockerAvailable;
          return (
            <div key={s.name} className={`${styles.card} ${s.status === 'down' ? styles.cardDown : ''}`}>
              <div className={styles.cardHead}>
                <span
                  className={`${styles.dot} ${
                    s.status === 'up' ? styles.dotUp : stopped ? styles.dotStopped : styles.dotDown
                  }`}
                />
                <span className={styles.cardName}>{SERVICE_LABELS[s.name] ?? s.name}</span>
                {container && <span className={styles.containerState}>{container.state}</span>}
              </div>

              {s.status === 'up' ? (
                <div className={styles.cardStats}>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Latency</span>
                    <span className={styles.statValue}>{s.latencyMs} ms</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Uptime</span>
                    <span className={styles.statValue}>{formatUptime(s.uptime)}</span>
                  </div>
                </div>
              ) : (
                <div className={styles.cardError}>
                  {stopped ? container?.status ?? 'stopped' : s.error ?? 'unreachable'}
                </div>
              )}

              {canControl && (
                <div className={styles.cardActions}>
                  {stopped ? (
                    <button
                      className={`${styles.actionBtn} ${styles.actionStart}`}
                      disabled={busy === s.name}
                      onClick={() => runAction(s.name, 'start')}
                    >
                      {busy === s.name ? '…' : 'Start'}
                    </button>
                  ) : (
                    <>
                      <button
                        className={styles.actionBtn}
                        disabled={busy === s.name}
                        onClick={() => setConfirm({ name: s.name, action: 'restart' })}
                      >
                        {busy === s.name ? '…' : 'Restart'}
                      </button>
                      <button
                        className={`${styles.actionBtn} ${styles.actionStop}`}
                        disabled={busy === s.name}
                        onClick={() => setConfirm({ name: s.name, action: 'stop' })}
                      >
                        Stop
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {loading && services.length === 0 && <div className={styles.empty}>Checking services…</div>}
      </div>

      {isSuper && !dockerAvailable && !loading && !error && (
        <div className={styles.note}>
          Service control is disabled on this deployment (Docker socket not mounted into the gateway).
        </div>
      )}
      <div className={styles.note}>
        Deeper metrics (CPU, memory, request rates, logs) live in Grafana on the
        observability stack — this view answers &ldquo;is everything up right now?&rdquo;
      </div>

      {/* Confirm dialog for disruptive actions */}
      {confirm && (
        <div className={styles.confirmOverlay} onClick={() => setConfirm(null)}>
          <div className={styles.confirmBox} onClick={(e) => e.stopPropagation()}>
            <div className={styles.confirmTitle}>
              {confirm.action === 'stop' ? 'Stop' : 'Restart'} {SERVICE_LABELS[confirm.name] ?? confirm.name}?
            </div>
            <div className={styles.confirmBody}>
              {confirm.action === 'stop'
                ? 'The service stays down until you start it again. Anything depending on it will fail while it is stopped.'
                : 'In-flight requests to this service will fail for a few seconds while it comes back up.'}
            </div>
            <div className={styles.confirmActions}>
              <button className={styles.actionBtn} onClick={() => setConfirm(null)}>Cancel</button>
              <button
                className={`${styles.actionBtn} ${confirm.action === 'stop' ? styles.actionStop : styles.actionConfirm}`}
                onClick={() => runAction(confirm.name, confirm.action)}
              >
                {confirm.action === 'stop' ? 'Stop service' : 'Restart service'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
