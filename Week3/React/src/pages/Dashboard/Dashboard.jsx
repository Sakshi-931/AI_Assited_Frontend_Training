import React from 'react';
import SectionHeader from '../../components/common/SectionHeader';
import EmployeeInfoCard from '../../components/dashboard/EmployeeInfoCard';
import AttendanceSummary from '../../components/dashboard/AttendanceSummary';
import { employeeData } from '../../data/employeeData';
import { attendanceSummaryData } from '../../data/attendanceData';
import './Dashboard.scss';

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <SectionHeader
        title="Dashboard"
        description="Welcome back, Sakshi. Here is an overview of your profile and attendance status."
      />

      <div className="dashboard-page__grid">
        <section aria-labelledby="section-employee-info">
          <EmployeeInfoCard employee={employeeData} />
        </section>

        <section aria-labelledby="section-attendance-summary">
          <AttendanceSummary summary={attendanceSummaryData} />
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
