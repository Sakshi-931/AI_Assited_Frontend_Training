import React from 'react';
import Card from '../common/Card';
import './AttendanceTable.scss';

const getStatusBadgeClass = (status) => {
  switch (status.toLowerCase()) {
    case 'present':
      return 'badge--success';
    case 'absent':
      return 'badge--danger';
    case 'leave':
      return 'badge--warning';
    case 'weekend':
      return 'badge--info';
    default:
      return '';
  }
};

const AttendanceTable = ({ records }) => {
  return (
    <Card
      title="Monthly Attendance Log"
      subtitle="Complete day-by-day record of check-in and check-out logs"
      className="attendance-table-card"
    >
      <div className="attendance-table-container">
        <table className="attendance-table">
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Day</th>
              <th scope="col">Check In</th>
              <th scope="col">Check Out</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className={`attendance-table__row--${record.status.toLowerCase()}`}>
                <td className="attendance-table__date">{record.date}</td>
                <td className="attendance-table__day">{record.day}</td>
                <td className="attendance-table__time">{record.checkIn}</td>
                <td className="attendance-table__time">{record.checkOut}</td>
                <td>
                  <span className={`badge ${getStatusBadgeClass(record.status)}`}>
                    {record.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default AttendanceTable;
