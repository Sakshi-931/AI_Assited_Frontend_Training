"use client";

import { Avatar } from "@/components/ui/Avatar/Avatar";
import { BellIcon, MenuIcon } from "@/components/ui/Icons";
import styles from "./Topbar.module.scss";

export interface TopbarUser {
  fullName: string;
  designation: string;
  avatarUrl: string;
}

interface TopbarProps {
  currentUser: TopbarUser;
  isSidebarOpen: boolean;
  onMenuClick: () => void;
}

export function Topbar({
  currentUser,
  isSidebarOpen,
  onMenuClick,
}: TopbarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <button
          type="button"
          className={styles.menuButton}
          aria-label="Open navigation menu"
          aria-controls="app-sidebar"
          aria-expanded={isSidebarOpen}
          onClick={onMenuClick}
        >
          <MenuIcon />
        </button>

        <span className={styles.companyTitle}>Next Employee Management</span>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.iconButton}
          aria-label="Notifications"
          title="Notifications"
        >
          <BellIcon />
          <span className={styles.unreadDot} aria-hidden="true" />
        </button>

        <div className={styles.profile}>
          <Avatar
            src={currentUser.avatarUrl}
            alt={currentUser.fullName}
            size="sm"
          />
          <div className={styles.profileText}>
            <span className={styles.profileName}>{currentUser.fullName}</span>
            <span className={styles.profileRole}>
              {currentUser.designation}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
