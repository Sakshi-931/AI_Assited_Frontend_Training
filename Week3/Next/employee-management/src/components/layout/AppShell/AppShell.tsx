"use client";

import { useCallback, useState, type ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar/Sidebar";
import { Topbar, type TopbarUser } from "@/components/layout/Topbar/Topbar";
import styles from "./AppShell.module.scss";

interface AppShellProps {
  currentUser: TopbarUser;
  children: ReactNode;
}

export function AppShell({ currentUser, children }: AppShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleOpen = useCallback(() => setIsSidebarOpen(true), []);
  const handleClose = useCallback(() => setIsSidebarOpen(false), []);

  return (
    <div className={styles.shell}>
      <Sidebar isOpen={isSidebarOpen} onClose={handleClose} />

      <div className={styles.contentArea}>
        <Topbar
          currentUser={currentUser}
          isSidebarOpen={isSidebarOpen}
          onMenuClick={handleOpen}
        />
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
