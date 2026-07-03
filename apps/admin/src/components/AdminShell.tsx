'use client';

import { useState } from 'react';
import { ToastHost } from './ui';
import styles from './AdminShell.module.css';

export interface NavItem {
  key: string;
  label: string;
  icon: string;
  badge?: number;
  badgeWarn?: boolean;
}

interface AdminShellProps {
  navItems: NavItem[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  role: string | null;
  branchId: string | null;
  onLogout: () => void;
  children: React.ReactNode;
}

// Owns the sidebar (desktop) / off-canvas drawer (mobile), session footer,
// and the app-wide toast host. Tab content itself stays owned by the caller
// (dashboard/page.tsx) — this component only renders the shell around it.
export function AdminShell({ navItems, activeTab, onTabChange, role, branchId, onLogout, children }: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleTabChange(next: string) {
    onTabChange(next);
    setSidebarOpen(false);
  }

  return (
    <div className={styles.root}>
      <ToastHost />
      {sidebarOpen && <div className={styles.backdrop} onClick={() => setSidebarOpen(false)} />}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarBrand}>
          <div className={styles.brandDot} />
          <span className={styles.brandName}>Oasis</span>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`${styles.navItem} ${activeTab === item.key ? styles.navItemActive : ''}`}
              onClick={() => handleTabChange(item.key)}
            >
              <span className={styles.navIcon}>{item.icon}</span> {item.label}
              {!!item.badge && (
                <span className={`${styles.navBadge} ${item.badgeWarn ? styles.navBadgeWarn : ''}`}>{item.badge}</span>
              )}
            </button>
          ))}
        </nav>
        <div className={styles.sidebarFooter}>
          <div className={styles.sessionInfo}>
            <span className={styles.sessionRole}>{role}</span>
            <span className={styles.sessionBranch}>{branchId}</span>
          </div>
          <button className={styles.logoutBtn} onClick={onLogout}>Sign out</button>
        </div>
      </aside>

      <main className={styles.main}>
        <button className={styles.menuBtn} onClick={() => setSidebarOpen(true)} aria-label="Open menu">☰</button>
        {children}
      </main>
    </div>
  );
}
