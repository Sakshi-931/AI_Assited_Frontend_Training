import type { Metadata } from "next";
import { AttendanceSummaryCards } from "@/components/dashboard/AttendanceSummaryCards";
import { RecentAttendanceCard } from "@/components/dashboard/RecentAttendanceCard";
import { TodayAttendanceCard } from "@/components/dashboard/TodayAttendanceCard";
import { Card } from "@/components/ui/Card/Card";
import { getCachedActiveEmployeeData } from "@/lib/supabase/employees";
import styles from "./page.module.scss";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Attendance",
};

export default async function AttendancePage() {
  const { employee } = await getCachedActiveEmployeeData();

  if (!employee) {
    return (
      <section className={styles.emptyCard}>
        <h1 className={styles.emptyTitle}>No Attendance Records Linked</h1>
        <p className={styles.emptyText}>
          No employee record is currently available in Supabase.
        </p>
      </section>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>About Attendance</h1>
        <p className={styles.subtitle}>
          Personal attendance overview for {employee.fullName} ({employee.id} ·{" "}
          {employee.department})
        </p>
      </header>

      <AttendanceSummaryCards summary={employee.attendanceSummary} />

      <div className={styles.grid}>
        <div className={styles.leftStack}>
          <TodayAttendanceCard today={employee.todayAttendance} />

          <Card
            title="Attendance Guidelines"
            subtitle="Standard shift & check-in rules"
          >
            <ul className={styles.guidelineList}>
              <li>Core shift hours run from 9:00 AM to 6:00 PM local time.</li>
              <li>A 15-minute grace window applies until 9:15 AM.</li>
              <li>
                Remote workdays should be marked as Remote during core hours.
              </li>
              <li>
                Only your personal attendance records are visible under your
                employee profile.
              </li>
            </ul>
          </Card>
        </div>

        <RecentAttendanceCard records={employee.recentAttendance} />
      </div>
    </div>
  );
}
