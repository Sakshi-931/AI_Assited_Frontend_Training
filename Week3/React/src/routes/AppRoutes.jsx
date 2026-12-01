import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Dashboard from '../pages/Dashboard/Dashboard';
import MyProfile from '../pages/MyProfile/MyProfile';
import Attendance from '../pages/Attendance/Attendance';
import CompanyPolicies from '../pages/CompanyPolicies/CompanyPolicies';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<MyProfile />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="policies" element={<CompanyPolicies />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
