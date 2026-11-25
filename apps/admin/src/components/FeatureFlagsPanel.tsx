"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api";
import { useAdminAuthStore } from "../store/auth.store";
import { toast } from "../store/toast.store";
import styles from "./FeatureFlagsPanel.module.css";

type BranchState = {
  branchId: string;
  enabled: boolean;
  override: boolean | null;
  baseEnabled: boolean;
};
type FeatureRow = {
  key: string;
  description: string;
  defaultEnabled: boolean;
  lockedReason: string | null;
  branches: BranchState[];
};
type AuditEvent = {
  id: string;
  changedAt: string;
  actorUserId: string;
  actorEmail?: string | null;
  actorBranchId: string | null;
  flagKey: string;
  branchId: string;
  previousEnabled: boolean;
  nextEnabled: boolean;
  previousOverride: boolean | null;
  nextOverride: boolean | null;
};
type Snapshot = {
  branches: string[];
  flags: FeatureRow[];
  audit: AuditEvent[];
};

const branchLabel: Record<string, string> = {
  boutique: "Boutique",
  kisii: "Kisii",
  oyugis: "Oyugis",
};
const overrideLabel = (value: boolean | null) =>
  value === null ? "Inherit" : value ? "On" : "Off";

export function FeatureFlagsPanel() {
  const { role } = useAdminAuthStore();
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<Snapshot>("/features/manage");
      setSnapshot(data);
      setError("");
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Could not load feature flags.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (role === "SUPER_ADMIN") void load();
  }, [load, role]);

  async function update(flag: FeatureRow, branchId: string, value: string) {
    const enabled = value === "inherit" ? null : value === "on";
    const current = flag.branches.find((b) => b.branchId === branchId);
    if (!current || current.override === enabled) return;
    if (enabled === true) {
      const branch = branchLabel[branchId] ?? branchId;
      if (
        !window.confirm(
          `Enable ${flag.key} for ${branch}? This change takes effect within about 30 seconds.`,
        )
      )
        return;
    }
    setBusyKey(`${flag.key}:${branchId}`);
    try {
      const { data } = await api.patch<Snapshot>(
        `/features/manage/${encodeURIComponent(flag.key)}/${encodeURIComponent(branchId)}`,
        { enabled },
      );
      setSnapshot(data);
      toast.success(
        `${flag.key} · ${branchLabel[branchId] ?? branchId}: ${overrideLabel(enabled)}`,
      );
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message ?? "Feature flag update failed.",
      );
    } finally {
      setBusyKey(null);
    }
  }

  if (role !== "SUPER_ADMIN") return null;

  return (
    <section className={styles.root}>
      <header className={styles.header}>
        <div>
          <h2 className={styles.title}>Feature flags</h2>
          <p className={styles.subtitle}>
            Branch overrides are persistent, audited, and usually take effect
            within 30 seconds.
          </p>
        </div>
        <button
          className={styles.refresh}
          onClick={() => void load()}
          disabled={loading}
        >
          Refresh
        </button>
      </header>

      <div className={styles.guardrail}>
        <strong>Launch safety</strong>
        <span>
          Boutique catalogue visibility can be enabled here; it only exposes
          product browsing and estimates. Online checkout/order submission is
          not available, and online payment flags are locked off. Other
          branches cannot be newly enabled here.
        </span>
      </div>

      {error && <div className={styles.error}>{error}</div>}
      {loading && !snapshot && (
        <p className={styles.muted}>Loading feature flags…</p>
      )}
      {snapshot && (
        <>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Flag</th>
                  {snapshot.branches.map((branch) => (
                    <th key={branch}>{branchLabel[branch] ?? branch}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {snapshot.flags.map((flag) => (
                  <tr key={flag.key}>
                    <td className={styles.flagCell}>
                      <code>{flag.key}</code>
                      <span>
                        {flag.description || "No description provided."}
                      </span>
                      {flag.lockedReason && <em>{flag.lockedReason}</em>}
                    </td>
                    {flag.branches.map((branch) => {
                      const locked = Boolean(flag.lockedReason);
                      const restrictedBranch = branch.branchId !== "boutique";
                      return (
                        <td key={branch.branchId}>
                          <select
                            aria-label={`${flag.key} for ${branchLabel[branch.branchId] ?? branch.branchId}`}
                            value={
                              branch.override === null
                                ? "inherit"
                                : branch.override
                                  ? "on"
                                  : "off"
                            }
                            disabled={
                              locked ||
                              busyKey === `${flag.key}:${branch.branchId}`
                            }
                            onChange={(event) =>
                              void update(
                                flag,
                                branch.branchId,
                                event.target.value,
                              )
                            }
                          >
                            <option value="inherit">
                              Inherit ({branch.baseEnabled ? "on" : "off"})
                            </option>
                            {!restrictedBranch && (
                              <option value="on">Force on</option>
                            )}
                            <option value="off">Force off</option>
                          </select>
                          <small
                            className={branch.enabled ? styles.on : styles.off}
                          >
                            {branch.enabled
                              ? "Effective: on"
                              : "Effective: off"}
                          </small>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section className={styles.audit}>
            <div className={styles.auditHeader}>
              <div>
                <h3>Recent changes</h3>
                <p>
                  Latest 100 events · actor identity and effective changes are
                  recorded server-side.
                </p>
              </div>
            </div>
            {snapshot.audit.length === 0 ? (
              <p className={styles.muted}>No changes recorded yet.</p>
            ) : (
              <ol>
                {snapshot.audit.map((event) => (
                  <li key={event.id}>
                    <span className={styles.auditChange}>
                      {event.flagKey} ·{" "}
                      {branchLabel[event.branchId] ?? event.branchId}
                    </span>
                    <span>
                      {event.previousEnabled ? "On" : "Off"} →{" "}
                      {event.nextEnabled ? "On" : "Off"}
                    </span>
                    <span className={styles.auditMeta}>
                      {new Date(event.changedAt).toLocaleString()} ·{" "}
                      {event.actorEmail ?? event.actorUserId}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </>
      )}
    </section>
  );
}
