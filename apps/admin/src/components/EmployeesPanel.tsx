'use client';

import { useEffect, useMemo, useState } from 'react';
import { Badge, Button, Card, Modal } from './ui';
import { toast } from '../store/toast.store';
import { useAdminAuthStore } from '../store/auth.store';
import {
  describeError,
  Employee,
  fetchEmployees,
  onboardEmployee,
  reactivateEmployee,
  resetEmployeePassword,
  suspendEmployee,
  terminateEmployee,
  transferEmployeeBranch,
  updateEmployeeRole,
} from '../services/api';
import styles from './EmployeesPanel.module.css';

type Role = 'EMPLOYEE' | 'MANAGER' | 'BRANCH_ADMIN';

const ROLE_TONE: Record<string, 'accent' | 'amber' | 'neutral'> = {
  SUPER_ADMIN: 'accent',
  BRANCH_ADMIN: 'accent',
  MANAGER: 'amber',
  EMPLOYEE: 'neutral',
};

const STATUS_TONE: Record<string, 'green' | 'amber' | 'red' | 'neutral'> = {
  ACTIVE: 'green',
  ON_LEAVE: 'amber',
  SUSPENDED: 'amber',
  TERMINATED: 'red',
};

const emptyCreateForm = {
  firstName: '', lastName: '', nationalId: '', phoneNumber: '',
  email: '', password: '', branchId: '', role: 'EMPLOYEE' as Role,
};

export function EmployeesPanel() {
  const { role, branchId: ownBranchId } = useAdminAuthStore();
  const isSuperAdmin = role === 'SUPER_ADMIN';

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [branchFilter, setBranchFilter] = useState('');
  const [search, setSearch] = useState('');

  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState(emptyCreateForm);
  const [creating, setCreating] = useState(false);

  const [busyId, setBusyId] = useState<string | null>(null);
  const [roleTarget, setRoleTarget] = useState<Employee | null>(null);
  const [roleForm, setRoleForm] = useState({ role: 'EMPLOYEE' as string, reason: '' });
  const [savingRole, setSavingRole] = useState(false);
  const [tempPassword, setTempPassword] = useState<string | null>(null);

  const [transferTarget, setTransferTarget] = useState<Employee | null>(null);
  const [transferForm, setTransferForm] = useState({ newBranchId: '', role: 'EMPLOYEE' as string, transferReason: '' });
  const [transferring, setTransferring] = useState(false);

  const knownBranches = useMemo(() => {
    const set = new Set<string>();
    employees.forEach((e) => e.assignments[0]?.branchId && set.add(e.assignments[0].branchId));
    return Array.from(set);
  }, [employees]);

  async function load() {
    setLoading(true);
    try {
      const result = await fetchEmployees(isSuperAdmin && branchFilter ? { branchId: branchFilter } : undefined);
      // Guard: an unexpected error payload here would otherwise crash the tab.
      setEmployees(Array.isArray(result) ? result : []);
    } catch (err: any) {
      toast.error(describeError(err, 'Failed to load employees'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branchFilter]);

  const filtered = search.trim()
    ? employees.filter((e) => {
        const q = search.trim().toLowerCase();
        return (
          `${e.firstName} ${e.lastName}`.toLowerCase().includes(q) ||
          (e.phoneNumber ?? '').includes(q) ||
          (e.nationalId ?? '').includes(q)
        );
      })
    : employees;

  async function handleCreate() {
    const { firstName, lastName, email, password, role: newRole } = createForm;
    if (!firstName || !lastName || !email || !password) {
      toast.error('First name, last name, email, and password are required.');
      return;
    }
    setCreating(true);
    try {
      await onboardEmployee({
        ...createForm,
        branchId: isSuperAdmin ? createForm.branchId : (ownBranchId ?? undefined),
        role: newRole,
      });
      toast.success(`${firstName} ${lastName} onboarded successfully.`);
      setShowCreate(false);
      setCreateForm(emptyCreateForm);
      load();
    } catch (err: any) {
      toast.error(describeError(err, 'Failed to onboard employee'));
    } finally {
      setCreating(false);
    }
  }

  async function handleTransfer() {
    if (!transferTarget) return;
    if (!transferForm.newBranchId) {
      toast.error('Enter a destination branch.');
      return;
    }
    setTransferring(true);
    try {
      await transferEmployeeBranch({
        employeeId: transferTarget.id,
        newBranchId: transferForm.newBranchId,
        role: transferForm.role as any,
        transferReason: transferForm.transferReason || undefined,
      });
      toast.success(`${transferTarget.firstName} transferred to ${transferForm.newBranchId}.`);
      setTransferTarget(null);
      load();
    } catch (err: any) {
      toast.error(describeError(err, 'Failed to transfer employee'));
    } finally {
      setTransferring(false);
    }
  }

  async function runLifecycle(
    emp: Employee,
    action: (id: string) => Promise<unknown>,
    successMessage: string,
  ) {
    if (busyId) return;
    setBusyId(emp.id);
    try {
      await action(emp.id);
      toast.success(successMessage);
      load();
    } catch (err: any) {
      toast.error(describeError(err, 'Action failed'));
    } finally {
      setBusyId(null);
    }
  }

  async function handleSuspend(emp: Employee) {
    if (!confirm(`Suspend ${emp.firstName} ${emp.lastName}? They will be locked out immediately.`)) return;
    await runLifecycle(emp, (id) => suspendEmployee(id), `${emp.firstName} suspended.`);
  }

  async function handleReactivate(emp: Employee) {
    await runLifecycle(emp, (id) => reactivateEmployee(id), `${emp.firstName} reactivated.`);
  }

  async function handleTerminate(emp: Employee) {
    if (
      !confirm(
        `Terminate ${emp.firstName} ${emp.lastName}? This closes their branch assignments and disables login permanently. The history stays on record.`,
      )
    ) {
      return;
    }
    await runLifecycle(emp, (id) => terminateEmployee(id), `${emp.firstName} terminated.`);
  }

  async function handleResetPassword(emp: Employee) {
    if (busyId) return;
    setBusyId(emp.id);
    try {
      const result = await resetEmployeePassword(emp.id);
      if (result.temporaryPassword) {
        setTempPassword(result.temporaryPassword);
      } else {
        toast.success('Password reset.');
      }
    } catch (err: any) {
      toast.error(describeError(err, 'Failed to reset password'));
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveRole() {
    if (!roleTarget) return;
    if (!confirm(`Change ${roleTarget.firstName}'s role to ${roleForm.role}? Their sessions will be revoked and they must log in again.`)) return;
    setSavingRole(true);
    try {
      await updateEmployeeRole(roleTarget.id, roleForm.role, roleForm.reason || undefined);
      toast.success('Role updated. Their sessions were revoked.');
      setRoleTarget(null);
      load();
    } catch (err: any) {
      toast.error(describeError(err, 'Failed to update role'));
    } finally {
      setSavingRole(false);
    }
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Employees</h1>
          <p className={styles.subtitle}>Create accounts, assign branches, and manage roles.</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>+ New employee</Button>
      </div>

      <div className={styles.filterRow}>
        <input
          className={styles.searchInput}
          placeholder="Search by name, phone, or national ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {isSuperAdmin && (
          <input
            className={styles.branchInput}
            placeholder="Filter by branch (all if empty)"
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            list="known-branches"
          />
        )}
        <datalist id="known-branches">
          {knownBranches.map((b) => <option key={b} value={b} />)}
        </datalist>
      </div>

      {loading ? (
        <div className={styles.empty}>Loading…</div>
      ) : filtered.length === 0 ? (
        <div className={styles.empty}>No employees found.</div>
      ) : (
        <div className={styles.list}>
          {filtered.map((emp) => {
            const assignment = emp.assignments[0];
            return (
              <Card key={emp.id} className={styles.card}>
                <div className={styles.cardLeft}>
                  <div className={styles.avatar}>{emp.firstName[0]?.toUpperCase() ?? '?'}</div>
                  <div className={styles.info}>
                    <span className={styles.name}>{emp.firstName} {emp.lastName}</span>
                    <span className={styles.meta}>
                      {emp.phoneNumber ?? 'No phone'} {emp.nationalId ? `· ID ${emp.nationalId}` : ''}
                    </span>
                  </div>
                </div>
                <div className={styles.cardRight}>
                  <span className={styles.branchTag}>{assignment?.branchId ?? '—'}</span>
                  <Badge tone={ROLE_TONE[assignment?.role ?? 'EMPLOYEE'] ?? 'neutral'} uppercase>
                    {assignment?.role ?? 'UNASSIGNED'}
                  </Badge>
                  {emp.status && (
                    <Badge tone={STATUS_TONE[emp.status] ?? 'neutral'} uppercase>
                      {emp.status}
                    </Badge>
                  )}
                  <div className={styles.actionRow}>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={busyId === emp.id || emp.status === 'TERMINATED'}
                      onClick={() => {
                        setRoleTarget(emp);
                        setRoleForm({ role: assignment?.role ?? 'EMPLOYEE', reason: '' });
                      }}
                    >
                      Role
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={busyId === emp.id || emp.status === 'TERMINATED'}
                      onClick={() => handleResetPassword(emp)}
                    >
                      Reset password
                    </Button>
                    {emp.status === 'SUSPENDED' || emp.status === 'TERMINATED' ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={busyId === emp.id}
                        onClick={() => handleReactivate(emp)}
                      >
                        Reactivate
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={busyId === emp.id}
                        onClick={() => handleSuspend(emp)}
                      >
                        Suspend
                      </Button>
                    )}
                    {emp.status !== 'TERMINATED' && (
                      <Button
                        variant="danger"
                        size="sm"
                        disabled={busyId === emp.id}
                        onClick={() => handleTerminate(emp)}
                      >
                        Terminate
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setTransferTarget(emp);
                        setTransferForm({ newBranchId: '', role: assignment?.role ?? 'EMPLOYEE', transferReason: '' });
                      }}
                    >
                      Transfer branch
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* ── Create employee modal ── */}
      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="New employee" width={480}>
        <div className={styles.form}>
          <div className={styles.formRow2}>
            <input className={styles.formInput} placeholder="First name" value={createForm.firstName} onChange={(e) => setCreateForm((f) => ({ ...f, firstName: e.target.value }))} />
            <input className={styles.formInput} placeholder="Last name" value={createForm.lastName} onChange={(e) => setCreateForm((f) => ({ ...f, lastName: e.target.value }))} />
          </div>
          <input className={styles.formInput} placeholder="National ID (optional)" value={createForm.nationalId} onChange={(e) => setCreateForm((f) => ({ ...f, nationalId: e.target.value }))} />
          <input className={styles.formInput} placeholder="Phone number (optional)" value={createForm.phoneNumber} onChange={(e) => setCreateForm((f) => ({ ...f, phoneNumber: e.target.value }))} />
          <input className={styles.formInput} placeholder="Email" type="email" value={createForm.email} onChange={(e) => setCreateForm((f) => ({ ...f, email: e.target.value }))} />
          <input className={styles.formInput} placeholder="Password" type="password" value={createForm.password} onChange={(e) => setCreateForm((f) => ({ ...f, password: e.target.value }))} />
          {isSuperAdmin && (
            <input className={styles.formInput} placeholder="Branch ID" value={createForm.branchId} onChange={(e) => setCreateForm((f) => ({ ...f, branchId: e.target.value }))} list="known-branches" />
          )}
          <select className={styles.formInput} value={createForm.role} onChange={(e) => setCreateForm((f) => ({ ...f, role: e.target.value as Role }))}>
            <option value="EMPLOYEE">Employee</option>
            <option value="MANAGER">Manager</option>
            <option value="BRANCH_ADMIN">Branch admin</option>
          </select>
          <div className={styles.formActions}>
            <Button variant="ghost" onClick={() => setShowCreate(false)} disabled={creating}>Cancel</Button>
            <Button onClick={handleCreate} disabled={creating}>{creating ? 'Creating…' : 'Create employee'}</Button>
          </div>
        </div>
      </Modal>

      {/* ── Change role modal ── */}
      <Modal open={!!roleTarget} onClose={() => setRoleTarget(null)} title={`Change role — ${roleTarget?.firstName ?? ''}`} width={400}>
        <div className={styles.form}>
          <select className={styles.formInput} value={roleForm.role} onChange={(e) => setRoleForm((f) => ({ ...f, role: e.target.value }))}>
            <option value="EMPLOYEE">Employee</option>
            <option value="MANAGER">Manager</option>
            <option value="BRANCH_ADMIN">Branch admin</option>
            {role === 'SUPER_ADMIN' && <option value="SUPER_ADMIN">Super admin</option>}
          </select>
          <input className={styles.formInput} placeholder="Reason (optional)" value={roleForm.reason} onChange={(e) => setRoleForm((f) => ({ ...f, reason: e.target.value }))} />
          <p className={styles.hint}>The employee&apos;s sessions will be revoked — they must log in again.</p>
          <div className={styles.formActions}>
            <Button variant="ghost" onClick={() => setRoleTarget(null)} disabled={savingRole}>Cancel</Button>
            <Button onClick={handleSaveRole} disabled={savingRole}>{savingRole ? 'Saving…' : 'Change role'}</Button>
          </div>
        </div>
      </Modal>

      {/* ── One-time temporary password ── */}
      <Modal open={!!tempPassword} onClose={() => setTempPassword(null)} title="Temporary password" width={420}>
        <div className={styles.form}>
          <p className={styles.hint}>Share this with the employee offline. It is shown once and never stored in plain text. Their old password no longer works and all sessions were revoked.</p>
          <code className={styles.tempPassword}>{tempPassword}</code>
          <div className={styles.formActions}>
            <Button
              variant="ghost"
              onClick={() => {
                if (tempPassword) navigator.clipboard?.writeText(tempPassword);
              }}
            >
              Copy
            </Button>
            <Button onClick={() => setTempPassword(null)}>Done</Button>
          </div>
        </div>
      </Modal>

      {/* ── Transfer branch modal ── */}
      <Modal open={!!transferTarget} onClose={() => setTransferTarget(null)} title={`Transfer ${transferTarget?.firstName ?? ''}`} width={420}>
        <div className={styles.form}>
          <input className={styles.formInput} placeholder="New branch ID" value={transferForm.newBranchId} onChange={(e) => setTransferForm((f) => ({ ...f, newBranchId: e.target.value }))} list="known-branches" />
          <select className={styles.formInput} value={transferForm.role} onChange={(e) => setTransferForm((f) => ({ ...f, role: e.target.value }))}>
            <option value="EMPLOYEE">Employee</option>
            <option value="MANAGER">Manager</option>
            <option value="BRANCH_ADMIN">Branch admin</option>
          </select>
          <input className={styles.formInput} placeholder="Reason (optional)" value={transferForm.transferReason} onChange={(e) => setTransferForm((f) => ({ ...f, transferReason: e.target.value }))} />
          <div className={styles.formActions}>
            <Button variant="ghost" onClick={() => setTransferTarget(null)} disabled={transferring}>Cancel</Button>
            <Button onClick={handleTransfer} disabled={transferring}>{transferring ? 'Transferring…' : 'Transfer'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
