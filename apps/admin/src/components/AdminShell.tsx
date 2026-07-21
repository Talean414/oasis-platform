'use client';

import { useState } from 'react';
import { ToastHost } from './ui';
import { Icon } from './ui/Icon';
import styles from './AdminShell.module.css';

export interface NavItem {
  key: string;
  label: string;
  icon: string; // Icon name from ui/Icon.tsx
  badge?: number;
  badgeWarn?: boolean;
  section?: string; // Optional group header rendered above this item
}

interface AdminShellProps {
  navItems: NavItem[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  role: string | null;
  branchId: string | null;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

// Owns the sidebar (desktop) / off-canvas drawer (mobile), session footer,
// theme toggle, and the app-wide toast host. Tab content itself stays owned
// by the caller (dashboard/page.tsx) — this component only renders the shell.
export function AdminShell({
  navItems,
  activeTab,
  onTabChange,
  role,
  branchId,
  theme,
  onToggleTheme,
  onLogout,
  children,
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleTabChange(next: string) {
    onTabChange(next);
    setSidebarOpen(false);
  }

  const initials = (branchId ?? 'OA').slice(0, 2).toUpperCase();

  return (
    <div className={styles.root}>
      <ToastHost />
      {sidebarOpen && <div className={styles.backdrop} onClick={() => setSidebarOpen(false)} />}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarBrand}>
          <div className={styles.brandMark}>O</div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>Oasis</span>
            <span className={styles.brandSub}>Control Panel</span>
          </div>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item, i) => (
            <div key={item.key} className={styles.navGroup}>
              {item.section && (navItems[i - 1]?.section !== item.section) && (
                <div className={styles.navSection}>{item.section}</div>
              )}
              <button
                className={`${styles.navItem} ${activeTab === item.key ? styles.navItemActive : ''}`}
                onClick={() => handleTabChange(item.key)}
              >
                <span className={styles.navIcon}><Icon name={item.icon} size={17} /></span>
                {item.label}
                {!!item.badge && (
                  <span className={`${styles.navBadge} ${item.badgeWarn ? styles.navBadgeWarn : ''}`}>{item.badge}</span>
                )}
              </button>
            </div>
          ))}
        </nav>
        <div className={styles.sidebarFooter}>
          <div className={styles.sessionRow}>
            <div className={styles.avatar}>{initials}</div>
            <div className={styles.sessionInfo}>
              <span className={styles.sessionBranch}>{branchId}</span>
              <span className={styles.sessionRole}>{role?.toLowerCase().replace('_', ' ')}</span>
            </div>
            <button className={styles.iconBtn} onClick={onToggleTheme} title="Toggle theme" aria-label="Toggle theme">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
            </button>
          </div>
          <button className={styles.logoutBtn} onClick={onLogout}>
            <Icon name="logout" size={15} /> Sign out
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <button className={styles.menuBtn} onClick={() => setSidebarOpen(true)} aria-label="Open menu">
          <Icon name="menu" size={18} />
        </button>
        {children}
      </main>
    </div>
  );
}
