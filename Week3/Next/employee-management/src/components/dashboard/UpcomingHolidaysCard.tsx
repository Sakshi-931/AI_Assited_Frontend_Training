import { Card } from "@/components/ui/Card/Card";
import { formatDisplayDate } from "@/lib/format";
import type { UpcomingHoliday } from "@/types/employee";
import styles from "./UpcomingHolidaysCard.module.scss";

interface UpcomingHolidaysCardProps {
  holidays: UpcomingHoliday[];
}

export function UpcomingHolidaysCard({ holidays }: UpcomingHolidaysCardProps) {
  return (
    <Card title="Upcoming Holidays" subtitle="Scheduled company & public holidays">
      <ul className={styles.list}>
        {holidays.map((holiday) => (
          <li key={holiday.id} className={styles.item}>
            <div className={styles.info}>
              <span className={styles.name}>{holiday.name}</span>
              <span className={styles.date}>
                {formatDisplayDate(holiday.date)} · {holiday.day}
              </span>
            </div>
            <span className={styles.typeTag}>{holiday.type}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
