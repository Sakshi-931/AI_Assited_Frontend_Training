import type { AttendanceStatus, EmploymentStatus } from "@/types/employee";
import styles from "./StatusBadge.module.scss";

type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral";

const STATUS_VARIANT_MAP: Record<
  EmploymentStatus | AttendanceStatus,
  BadgeVariant
> = {
  Active: "success",
  Present: "success",
  Remote: "info",
  "On Leave": "warning",
  "Half Day": "warning",
  Probation: "info",
  Absent: "danger",
  Inactive: "neutral",
};

interface StatusBadgeProps {
  status: EmploymentStatus | AttendanceStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variant = STATUS_VARIANT_MAP[status];

  return <span className={`${styles.badge} ${styles[variant]}`}>{status}</span>;
}
