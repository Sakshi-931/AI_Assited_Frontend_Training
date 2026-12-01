import React from 'react';
import SectionHeader from '../../components/common/SectionHeader';
import PolicyCard from '../../components/policies/PolicyCard';
import { policiesData } from '../../data/policiesData';
import './CompanyPolicies.scss';

const CompanyPolicies = () => {
  return (
    <div className="policies-page">
      <SectionHeader
        title="Company Policies"
        description="Important guidelines, procedures, and expectations for all employees."
      />

      <div className="policies-page__grid">
        {policiesData.map((policy) => (
          <PolicyCard key={policy.id} policy={policy} />
        ))}
      </div>
    </div>
  );
};

export default CompanyPolicies;
