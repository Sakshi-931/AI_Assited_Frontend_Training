import React from 'react';
import './SectionHeader.scss';

const SectionHeader = ({ title, description, action }) => {
  return (
    <div className="section-header">
      <div className="section-header__content">
        <h1 className="section-header__title">{title}</h1>
        {description && <p className="section-header__description">{description}</p>}
      </div>
      {action && <div className="section-header__action">{action}</div>}
    </div>
  );
};

export default SectionHeader;
