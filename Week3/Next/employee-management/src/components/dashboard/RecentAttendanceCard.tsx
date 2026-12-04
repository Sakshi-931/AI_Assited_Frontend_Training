import { Card } from "@/components/ui/Card/Card";
import { StatusBadge } from "@/components/ui/StatusBadge/StatusBadge";
import { formatDisplayDate } from "@/lib/format";
import type { RecentAttendanceRecord } from "@/types/employee";
import styles from "./RecentAttendanceCard.module.scss";

interface RecentAttendanceCardProps {
  records: RecentAttendanceRecord[];
}

export function RecentAttendanceCard({ records }: RecentAttendanceCardProps) {
  return (
    <div id="recent-attendance">
      <Card
        title="Recent Attendance Records"
        subtitle="Latest recorded workdays"
      >
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="recent-attendance-caption"
          className={styles.tableRegion}
        >
          <table className={styles.table}>
            <caption id="recent-attendance-caption" className="sr-only">
              Recent attendance logs showing date, punch times, total hours, and
              status
            </caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Day</th>
                <th scope="col">Punch In</th>
                <th scope="col">Punch Out</th>
                <th scope="col">Hours</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  <th scope="row">{formatDisplayDate(record.date)}</th>
                  <td>{record.day}</td>
                  <td>{record.punchIn}</td>
                  <td>{record.punchOut}</td>
                  <td>{record.totalHours}</td>
                  <td>
                    <StatusBadge status={record.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
