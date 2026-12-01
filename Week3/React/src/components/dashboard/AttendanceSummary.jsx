import React from 'react';
import Card from '../common/Card';
import './AttendanceSummary.scss';

const AttendanceSummary = ({ summary }) => {
  return (
    <Card
      title="Attendance Summary"
      subtitle="Current month attendance tracking and performance"
      className="dashboard-attendance-summary"
    >
      <div className="attendance-stats">
        <div className="attendance-stat-card attendance-stat-card--total">
          <span className="attendance-stat-card__label">Total Working Days</span>
          <span className="attendance-stat-card__value">{summary.totalWorkingDays}</span>
          <span className="attendance-stat-card__subtext">Scheduled Days</span>
        </div>

        <div className="attendance-stat-card attendance-stat-card--present">
          <span className="attendance-stat-card__label">Present Days</span>
          <span className="attendance-stat-card__value">{summary.presentDays}</span>
          <span className="attendance-stat-card__subtext">Full Days Logged</span>
        </div>

        <div className="attendance-stat-card attendance-stat-card--absent">
          <span className="attendance-stat-card__label">Absent Days</span>
          <span className="attendance-stat-card__value">{summary.absentDays}</span>
          <span className="attendance-stat-card__subtext">Unplanned Absences</span>
        </div>

        <div className="attendance-stat-card attendance-stat-card--leave">
          <span className="attendance-stat-card__label">Leave Days</span>
          <span className="attendance-stat-card__value">{summary.leaveDays}</span>
          <span className="attendance-stat-card__subtext">Approved Paid Leaves</span>
        </div>

        <div className="attendance-stat-card attendance-stat-card--rate">
          <span className="attendance-stat-card__label">Attendance %</span>
          <span className="attendance-stat-card__value attendance-stat-card__value--highlight">
            {summary.attendancePercentage}
          </span>
          <span className="attendance-stat-card__subtext">Overall Ratio</span>
        </div>
      </div>
    </Card>
  );
};

export default AttendanceSummary;
