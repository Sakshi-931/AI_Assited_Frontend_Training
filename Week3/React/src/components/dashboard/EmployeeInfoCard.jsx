import React from 'react';
import Card from '../common/Card';
import Avatar from '../common/Avatar';
import './EmployeeInfoCard.scss';

const EmployeeInfoCard = ({ employee }) => {
  return (
    <Card
      title="Employee Information"
      subtitle="Overview of your current role and identity details"
      className="employee-info-card"
    >
      <div className="employee-info-card__content">
        <div className="employee-info-card__avatar-section">
          <Avatar
            name={employee.name}
            src={employee.avatarUrl}
            size="large"
            alt={employee.name}
          />
          <div className="employee-info-card__title-meta">
            <h4 className="employee-info-card__name">{employee.name}</h4>
            <span className="badge badge--info">{employee.designation}</span>
          </div>
        </div>

        <div className="employee-info-card__grid">
          <div className="employee-info-card__item">
            <span className="employee-info-card__label">Employee Name</span>
            <span className="employee-info-card__value">{employee.name}</span>
          </div>

          <div className="employee-info-card__item">
            <span className="employee-info-card__label">Employee ID</span>
            <span className="employee-info-card__value employee-info-card__value--highlight">
              {employee.employeeId}
            </span>
          </div>

          <div className="employee-info-card__item">
            <span className="employee-info-card__label">Designation</span>
            <span className="employee-info-card__value">{employee.designation}</span>
          </div>

          <div className="employee-info-card__item">
            <span className="employee-info-card__label">Joining Date</span>
            <span className="employee-info-card__value">{employee.joiningDate}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default EmployeeInfoCard;
