import React from 'react';
import Card from '../common/Card';
import './ProfileCards.scss';

const EmergencyContact = ({ emergencyContact }) => {
  const fields = [
    { label: "Emergency Contact Name", value: emergencyContact.name },
    { label: "Relationship", value: emergencyContact.relationship },
    { label: "Contact Number", value: emergencyContact.contactNumber },
    { label: "Address", value: emergencyContact.address, fullWidth: true }
  ];

  return (
    <Card
      title="Emergency Contact"
      subtitle="Authorized family or contact person to notify in case of an emergency"
      className="profile-card"
    >
      <div className="profile-grid">
        {fields.map((field) => (
          <div
            key={field.label}
            className={`profile-field ${field.fullWidth ? 'profile-field--full' : ''}`}
          >
            <span className="profile-field__label">{field.label}</span>
            <span className="profile-field__value">{field.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default EmergencyContact;
