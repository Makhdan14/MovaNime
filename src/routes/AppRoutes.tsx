import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { ManhwaDetailPage } from '../pages/ManhwaDetailPage';
import { ReaderPage } from '../pages/ReaderPage';
import { LoginPage } from '../pages/LoginPage';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';
import { ProtectedRoute } from './ProtectedRoute';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/manhwa/:slug" element={<ManhwaDetailPage />} />
      <Route path="/read/:slug/:chapterNum" element={<ReaderPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Admin Route with Guard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />

      {/* Fallback to Home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
