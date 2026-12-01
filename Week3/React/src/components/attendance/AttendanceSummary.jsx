import React from 'react';
import Card from '../common/Card';
import './AttendanceSummary.scss';

const AttendanceSummary = ({ summary }) => {
  return (
    <Card className="attendance-page-summary" padded={true}>
      <div className="attendance-page-summary__grid">
        <div className="attendance-page-summary__item attendance-page-summary__item--present">
          <span className="attendance-page-summary__label">Present</span>
          <span className="attendance-page-summary__value">{summary.presentDays}</span>
          <span className="attendance-page-summary__hint">Days recorded</span>
        </div>

        <div className="attendance-page-summary__item attendance-page-summary__item--absent">
          <span className="attendance-page-summary__label">Absent</span>
          <span className="attendance-page-summary__value">{summary.absentDays}</span>
          <span className="attendance-page-summary__hint">Days unlogged</span>
        </div>

        <div className="attendance-page-summary__item attendance-page-summary__item--leave">
          <span className="attendance-page-summary__label">Leave</span>
          <span className="attendance-page-summary__value">{summary.leaveDays}</span>
          <span className="attendance-page-summary__hint">Approved leaves</span>
        </div>

        <div className="attendance-page-summary__item attendance-page-summary__item--rate">
          <span className="attendance-page-summary__label">Attendance %</span>
          <span className="attendance-page-summary__value">{summary.attendancePercentage}</span>
          <span className="attendance-page-summary__hint">Monthly ratio</span>
        </div>
      </div>
    </Card>
  );
};

export default AttendanceSummary;
