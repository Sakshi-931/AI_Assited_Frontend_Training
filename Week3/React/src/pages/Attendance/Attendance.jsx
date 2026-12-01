import React from 'react';
import SectionHeader from '../../components/common/SectionHeader';
import AttendanceSummary from '../../components/attendance/AttendanceSummary';
import AttendanceTable from '../../components/attendance/AttendanceTable';
import { attendanceSummaryData, attendanceRecordsData } from '../../data/attendanceData';
import './Attendance.scss';

const Attendance = () => {
  return (
    <div className="attendance-page">
      <SectionHeader
        title="Attendance Records"
        description="Review your monthly check-in times, leaves, and overall attendance statistics."
      />

      <section aria-label="Monthly Attendance Summary">
        <AttendanceSummary summary={attendanceSummaryData} />
      </section>

      <section aria-label="Attendance Detail Table">
        <AttendanceTable records={attendanceRecordsData} />
      </section>
    </div>
  );
};

export default Attendance;
