import React from 'react';
import SectionHeader from '../../components/common/SectionHeader';
import PersonalInfo from '../../components/profile/PersonalInfo';
import EmergencyContact from '../../components/profile/EmergencyContact';
import FamilyInformation from '../../components/profile/FamilyInformation';
import { employeeData } from '../../data/employeeData';
import './MyProfile.scss';

const MyProfile = () => {
  return (
    <div className="profile-page">
      <SectionHeader
        title="My Profile"
        description="View and verify your registered personal, emergency, and family information."
      />

      <div className="profile-page__sections">
        <PersonalInfo personalInfo={employeeData.personalInfo} />
        <EmergencyContact emergencyContact={employeeData.emergencyContact} />
        <FamilyInformation familyInfo={employeeData.familyInfo} />
      </div>
    </div>
  );
};

export default MyProfile;
