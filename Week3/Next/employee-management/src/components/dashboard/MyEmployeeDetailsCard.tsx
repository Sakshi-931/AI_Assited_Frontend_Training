import { Avatar } from "@/components/ui/Avatar/Avatar";
import { Card } from "@/components/ui/Card/Card";
import { StatusBadge } from "@/components/ui/StatusBadge/StatusBadge";
import { formatDisplayDate } from "@/lib/format";
import type { Employee } from "@/types/employee";
import styles from "./MyEmployeeDetailsCard.module.scss";

interface MyEmployeeDetailsCardProps {
  employee: Employee;
}

export function MyEmployeeDetailsCard({
  employee,
}: MyEmployeeDetailsCardProps) {
  const { emergencyContact } = employee;

  return (
    <Card
      title="My Employee Details"
      subtitle="Personal, employment, and emergency contact information"
    >
      <div className={styles.wrapper}>
        <div className={styles.headerBanner}>
          <div className={styles.identityRow}>
            <Avatar
              src={employee.avatarUrl}
              alt={employee.fullName}
              size="lg"
            />
            <div className={styles.identityMeta}>
              <p className={styles.fullName}>{employee.fullName}</p>
              <p className={styles.designation}>{employee.designation}</p>
              <div className={styles.subMeta}>
                <span className={styles.idChip}>{employee.id}</span>
                <span>{employee.department}</span>
              </div>
            </div>
          </div>
          <StatusBadge status={employee.status} />
        </div>

        <div className={styles.sectionsGrid}>
          <div className={styles.subSection}>
            <h3 className={styles.subHeading}>Personal Information</h3>
            <dl className={styles.infoList}>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Date of Birth</dt>
                <dd className={styles.infoValue}>
                  {formatDisplayDate(employee.dateOfBirth)}
                </dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Gender</dt>
                <dd className={styles.infoValue}>{employee.gender}</dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Blood Group</dt>
                <dd className={styles.infoValue}>{employee.bloodGroup}</dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Contact Number</dt>
                <dd className={styles.infoValue}>{employee.phone}</dd>
              </div>
              <div className={`${styles.infoItem} ${styles.fullWidth}`}>
                <dt className={styles.infoLabel}>Email Address</dt>
                <dd className={styles.infoValue}>{employee.email}</dd>
              </div>
              <div className={`${styles.infoItem} ${styles.fullWidth}`}>
                <dt className={styles.infoLabel}>Residential Address</dt>
                <dd className={styles.infoValue}>{employee.address}</dd>
              </div>
            </dl>
          </div>

          <div className={styles.subSection}>
            <h3 className={styles.subHeading}>
              Employment & Emergency Contact
            </h3>
            <dl className={styles.infoList}>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Employee ID</dt>
                <dd className={`${styles.infoValue} ${styles.mono}`}>
                  {employee.id}
                </dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Date of Joining</dt>
                <dd className={styles.infoValue}>
                  {formatDisplayDate(employee.joiningDate)}
                </dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Employment Type</dt>
                <dd className={styles.infoValue}>{employee.employmentType}</dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Reporting Manager</dt>
                <dd className={styles.infoValue}>
                  {employee.reportingManager}
                </dd>
              </div>
              <div className={`${styles.infoItem} ${styles.fullWidth}`}>
                <dt className={styles.infoLabel}>Work Location</dt>
                <dd className={styles.infoValue}>{employee.workLocation}</dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Emergency Contact</dt>
                <dd className={styles.infoValue}>
                  {emergencyContact.name} ({emergencyContact.relationship})
                </dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Emergency Phone</dt>
                <dd className={styles.infoValue}>{emergencyContact.phone}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </Card>
  );
}
