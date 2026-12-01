import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  IconDashboard,
  IconProfile,
  IconAttendance,
  IconPolicies
} from '../../assets/icons/Icons';
import './Sidebar.scss';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: <IconDashboard size={20} /> },
  { name: 'My Profile', path: '/profile', icon: <IconProfile size={20} /> },
  { name: 'Attendance', path: '/attendance', icon: <IconAttendance size={20} /> },
  { name: 'Company Policies', path: '/policies', icon: <IconPolicies size={20} /> }
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile/Tablet Backdrop Overlay */}
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__navigation">
          <span className="sidebar__section-label">MAIN MENU</span>
          <nav className="sidebar__nav" aria-label="Main Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                }
              >
                <span className="sidebar__icon">{item.icon}</span>
                <span className="sidebar__label">{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar__footer">
          <p className="sidebar__copyright">© 2026 All Rights Reserved</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
