import { Card } from "@/components/ui/Card/Card";
import { ClockIcon } from "@/components/ui/Icons";
import { StatusBadge } from "@/components/ui/StatusBadge/StatusBadge";
import { formatDisplayDate } from "@/lib/format";
import type { TodayAttendance } from "@/types/employee";
import styles from "./TodayAttendanceCard.module.scss";

interface TodayAttendanceCardProps {
  today: TodayAttendance;
}

export function TodayAttendanceCard({ today }: TodayAttendanceCardProps) {
  return (
    <Card
      title="Today's Attendance"
      subtitle={`Shift log for ${formatDisplayDate(today.date)}`}
      action={<StatusBadge status={today.status} />}
    >
      <div className={styles.grid}>
        <div className={styles.metricBox}>
          <span className={styles.label}>Punch-In Time</span>
          <span className={styles.value}>
            <ClockIcon width={16} height={16} />
            <span>{today.punchIn}</span>
          </span>
        </div>

        <div className={styles.metricBox}>
          <span className={styles.label}>Punch-Out Time</span>
          <span className={styles.value}>
            <ClockIcon width={16} height={16} />
            <span>{today.punchOut}</span>
          </span>
        </div>

        <div className={styles.metricBox}>
          <span className={styles.label}>Attendance Status</span>
          <span className={styles.value}>{today.status}</span>
        </div>

        <div className={styles.metricBox}>
          <span className={styles.label}>Total Working Hours</span>
          <span className={styles.value}>{today.totalHours}</span>
        </div>
      </div>

      <p className={styles.note}>
        Live punch-in and punch-out actions will be enabled in the Attendance
        Management phase.
      </p>
    </Card>
  );
}
