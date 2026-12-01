import React, { useState } from 'react';
import Avatar from '../common/Avatar';
import Button from '../common/Button';
import { IconBuilding, IconMenu, IconClose, IconSignOut } from '../../assets/icons/Icons';
import './TopNavbar.scss';

const TopNavbar = ({ employee, onToggleSidebar, isSidebarOpen }) => {
  const [showSignOutToast, setShowSignOutToast] = useState(false);

  const handleSignOutClick = () => {
    setShowSignOutToast(true);
    setTimeout(() => {
      setShowSignOutToast(false);
    }, 3000);
  };

  return (
    <header className="top-navbar">
      <div className="top-navbar__left">
        <button
          type="button"
          className="top-navbar__toggle-btn"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
        >
          {isSidebarOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
        </button>
        <div className="top-navbar__brand">
          <div className="top-navbar__brand-icon">
            <IconBuilding size={20} />
          </div>
          <span className="top-navbar__brand-name">Employee Management System</span>
        </div>
      </div>

      <div className="top-navbar__right">
        <div className="top-navbar__user-profile">
          <Avatar
            name={employee.name}
            src={employee.avatarUrl}
            size="medium"
            alt={employee.name}
          />
          <div className="top-navbar__user-details">
            <span className="top-navbar__user-name">{employee.name}</span>
            <span className="top-navbar__user-role">{employee.designation}</span>
          </div>
        </div>

        <div className="top-navbar__actions">
          <Button
            variant="danger-outline"
            size="small"
            icon={<IconSignOut size={16} />}
            onClick={handleSignOutClick}
            ariaLabel="Sign out of system"
          >
            Sign Out
          </Button>
        </div>
      </div>

      {showSignOutToast && (
        <div className="top-navbar__toast" role="status" aria-live="polite">
          <span>Sign Out clicked (UI demo action — no authentication session).</span>
        </div>
      )}
    </header>
  );
};

export default TopNavbar;
