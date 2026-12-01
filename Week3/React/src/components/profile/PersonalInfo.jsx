import React from 'react';
import Card from '../common/Card';
import './ProfileCards.scss';

const PersonalInfo = ({ personalInfo }) => {
  const fields = [
    { label: "Full Name", value: personalInfo.fullName },
    { label: "Employee ID", value: personalInfo.employeeId, highlight: true },
    { label: "Designation", value: personalInfo.designation },
    { label: "Date of Birth", value: personalInfo.dateOfBirth },
    { label: "Gender", value: personalInfo.gender },
    { label: "Blood Group", value: personalInfo.bloodGroup },
    { label: "Email Address", value: personalInfo.email },
    { label: "Phone Number", value: personalInfo.phoneNumber },
    { label: "Residential Address", value: personalInfo.address, fullWidth: true }
  ];

  return (
    <Card
      title="Personal Information"
      subtitle="Basic identity, contact, and employment profile details"
      className="profile-card"
    >
      <div className="profile-grid">
        {fields.map((field) => (
          <div
            key={field.label}
            className={`profile-field ${field.fullWidth ? 'profile-field--full' : ''}`}
          >
            <span className="profile-field__label">{field.label}</span>
            <span
              className={`profile-field__value ${
                field.highlight ? 'profile-field__value--highlight' : ''
              }`}
            >
              {field.value}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default PersonalInfo;
