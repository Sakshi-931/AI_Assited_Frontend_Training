"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import {
  AttendanceIcon,
  CloseIcon,
  DashboardIcon,
  LogoutIcon,
  PoliciesIcon,
} from "@/components/ui/Icons";
import styles from "./Sidebar.module.scss";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItemConfig[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    id: "attendance",
    label: "Attendance",
    href: "/attendance",
    icon: <AttendanceIcon />,
  },
  {
    id: "policies",
    label: "Company Policies",
    href: "/policies",
    icon: <PoliciesIcon />,
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Close navigation menu"
          onClick={onClose}
        />
      )}

      <aside
        id="app-sidebar"
        className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}
        aria-label="Primary navigation"
      >
        <div className={styles.brandRow}>
          <Link
            href="/dashboard"
            className={styles.brandLink}
            onClick={onClose}
          >
            <span className={styles.logoMark} aria-hidden="true">
              NE
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>Next EMS</span>
              <span className={styles.brandSub}>Employee Portal</span>
            </span>
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            aria-label="Close navigation drawer"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className={styles.nav} aria-label="Main menu">
          <p className={styles.sectionLabel}>Workspace</p>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const isActive = pathname.startsWith(item.href);

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    className={`${styles.navItem} ${
                      isActive ? styles.active : ""
                    }`}
                  >
                    <span className={styles.navItemMain}>
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.logoutButton}
            title="Authentication will be enabled in a future phase"
          >
            <LogoutIcon />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
