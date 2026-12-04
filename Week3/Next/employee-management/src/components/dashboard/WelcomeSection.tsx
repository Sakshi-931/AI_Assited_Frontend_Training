import { CalendarIcon } from "@/components/ui/Icons";
import styles from "./WelcomeSection.module.scss";

interface WelcomeSectionProps {
  employeeName: string;
  currentDateLabel: string;
}

export function WelcomeSection({
  employeeName,
  currentDateLabel,
}: WelcomeSectionProps) {
  return (
    <section className={styles.welcome} aria-labelledby="dashboard-welcome-title">
      <div className={styles.copy}>
        <p className={styles.kicker}>Employee Workspace</p>
        <h1 id="dashboard-welcome-title" className={styles.heading}>
          Welcome back, {employeeName}
        </h1>
        <p className={styles.subtitle}>
          Here is your daily attendance overview, profile summary, and upcoming
          company schedule.
        </p>
      </div>

      <div className={styles.dateBox} aria-label="Current date">
        <CalendarIcon />
        <span>{currentDateLabel}</span>
      </div>
    </section>
  );
}
