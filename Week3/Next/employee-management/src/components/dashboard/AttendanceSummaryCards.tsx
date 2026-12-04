import type { AttendanceSummary } from "@/types/employee";
import styles from "./AttendanceSummaryCards.module.scss";

interface AttendanceSummaryCardsProps {
  summary: AttendanceSummary;
}

export function AttendanceSummaryCards({ summary }: AttendanceSummaryCardsProps) {
  const metrics = [
    {
      label: "Total Working Days",
      value: String(summary.totalWorkingDays),
      hint: "Current cycle",
      accentClass: styles.accentNeutral,
    },
    {
      label: "Present Days",
      value: String(summary.presentDays),
      hint: "Checked in on time",
      accentClass: styles.accentSuccess,
    },
    {
      label: "Absent Days",
      value: String(summary.absentDays),
      hint: "Unscheduled absences",
      accentClass: styles.accentDanger,
    },
    {
      label: "Leave Days",
      value: String(summary.leaveDays),
      hint: "Approved time off",
      accentClass: styles.accentWarning,
    },
    {
      label: "Attendance Rate",
      value: `${summary.attendancePercentage.toFixed(1)}%`,
      hint: "Monthly average",
      accentClass: styles.accentPrimary,
    },
  ];

  return (
    <section
      className={styles.section}
      aria-labelledby="attendance-summary-heading"
    >
      <h2 id="attendance-summary-heading" className={styles.sectionTitle}>
        Attendance Summary
      </h2>
      <div className={styles.grid}>
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className={`${styles.statCard} ${metric.accentClass}`}
          >
            <span className={styles.statLabel}>{metric.label}</span>
            <span className={styles.statValue}>{metric.value}</span>
            <span className={styles.statHint}>{metric.hint}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
