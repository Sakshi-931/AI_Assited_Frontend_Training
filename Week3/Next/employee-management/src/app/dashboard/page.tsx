import type { Metadata } from "next";
import Link from "next/link";
import { AttendanceSummaryCards } from "@/components/dashboard/AttendanceSummaryCards";
import { MyEmployeeDetailsCard } from "@/components/dashboard/MyEmployeeDetailsCard";
import { RecentAttendanceCard } from "@/components/dashboard/RecentAttendanceCard";
import { TodayAttendanceCard } from "@/components/dashboard/TodayAttendanceCard";
import { UpcomingHolidaysCard } from "@/components/dashboard/UpcomingHolidaysCard";
import { WelcomeSection } from "@/components/dashboard/WelcomeSection";
import { Card } from "@/components/ui/Card/Card";
import {
  ArrowRightIcon,
  AttendanceIcon,
  PoliciesIcon,
} from "@/components/ui/Icons";
import { formatDisplayDate, getWeekdayName } from "@/lib/format";
import { getCachedActiveEmployeeData } from "@/lib/supabase/employees";
import styles from "./page.module.scss";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const { employee, holidays } = await getCachedActiveEmployeeData();

  if (!employee) {
    return (
      <section className={styles.emptyCard}>
        <h1 className={styles.emptyTitle}>No Employee Record Found</h1>
        <p className={styles.emptyText}>
          No employee record is currently available in Supabase for this
          dashboard.
        </p>
      </section>
    );
  }

  const weekday = getWeekdayName(employee.todayAttendance.date);
  const currentDateLabel = `${weekday ? `${weekday}, ` : ""}${formatDisplayDate(
    employee.todayAttendance.date
  )}`;

  return (
    <div className={styles.page}>
      <WelcomeSection
        employeeName={employee.firstName}
        currentDateLabel={currentDateLabel}
      />

      <AttendanceSummaryCards summary={employee.attendanceSummary} />

      <MyEmployeeDetailsCard employee={employee} />

      <div className={styles.bottomGrid}>
        <RecentAttendanceCard records={employee.recentAttendance.slice(0, 5)} />

        <div className={styles.sideStack}>
          <TodayAttendanceCard today={employee.todayAttendance} />

          <UpcomingHolidaysCard holidays={holidays} />

          <Card title="Quick Navigation" subtitle="Jump to your workspace pages">
            <div className={styles.quickLinks}>
              <Link href="/attendance" className={styles.quickLink}>
                <span className={styles.quickLinkMain}>
                  <span className={styles.quickLinkIcon}>
                    <AttendanceIcon />
                  </span>
                  <span>
                    <span className={styles.quickLinkTitle}>
                      About Attendance
                    </span>
                    <span className={styles.quickLinkDesc}>
                      View your shift summary and attendance logs
                    </span>
                  </span>
                </span>
                <ArrowRightIcon width={16} height={16} />
              </Link>

              <Link href="/policies" className={styles.quickLink}>
                <span className={styles.quickLinkMain}>
                  <span className={styles.quickLinkIcon}>
                    <PoliciesIcon />
                  </span>
                  <span>
                    <span className={styles.quickLinkTitle}>
                      Company Policies
                    </span>
                    <span className={styles.quickLinkDesc}>
                      Read official HR, leave, and security policies
                    </span>
                  </span>
                </span>
                <ArrowRightIcon width={16} height={16} />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
