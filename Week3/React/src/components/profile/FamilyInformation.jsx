import React from 'react';
import Card from '../common/Card';
import './ProfileCards.scss';

const FamilyInformation = ({ familyInfo }) => {
  const fields = [
    { label: "Father / Guardian Name", value: familyInfo.fatherName },
    { label: "Mother Name", value: familyInfo.motherName },
    { label: "Spouse Name", value: familyInfo.spouseName },
    { label: "Number of Dependents", value: familyInfo.numberOfDependents }
  ];

  return (
    <Card
      title="Family Information"
      subtitle="Registered dependent and parental details"
      className="profile-card"
    >
      <div className="profile-grid">
        {fields.map((field) => (
          <div key={field.label} className="profile-field">
            <span className="profile-field__label">{field.label}</span>
            <span className="profile-field__value">{field.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default FamilyInformation;
