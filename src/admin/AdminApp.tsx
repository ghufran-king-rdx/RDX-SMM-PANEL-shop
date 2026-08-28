import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminUsersPage } from './pages/AdminUsersPage';
import { AdminServicesPage } from './pages/AdminServicesPage';
import { AdminCategoriesPage } from './pages/AdminCategoriesPage';
import { AdminOrdersPage } from './pages/AdminOrdersPage';
import { AdminProviderApiPage } from './pages/AdminProviderApiPage';
import { AdminWalletsPage } from './pages/AdminWalletsPage';
import { AdminPaymentsPage } from './pages/AdminPaymentsPage';
import { AdminTicketsPage } from './pages/AdminTicketsPage';
import { AdminContentPage } from './pages/AdminContentPage';
import { AdminSocialLinksPage } from './pages/AdminSocialLinksPage';
import { AdminSettingsPage } from './pages/AdminSettingsPage';
import { AdminAuditLogsPage } from './pages/AdminAuditLogsPage';

export const AdminApp: React.FC = () => {
  const { isAuthenticated, isCheckingAuth, currentAdminPage } = useAdmin();

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-zinc-400">
        <div className="w-8 h-8 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-mono tracking-wider uppercase">Authenticating Administrative Session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLoginPage />;
  }

  switch (currentAdminPage) {
    case 'dashboard':
      return <AdminDashboardPage />;
    case 'users':
      return <AdminUsersPage />;
    case 'services':
      return <AdminServicesPage />;
    case 'categories':
      return <AdminCategoriesPage />;
    case 'orders':
      return <AdminOrdersPage />;
    case 'provider-api':
      return <AdminProviderApiPage />;
    case 'wallets':
      return <AdminWalletsPage />;
    case 'payments':
      return <AdminPaymentsPage />;
    case 'tickets':
      return <AdminTicketsPage />;
    case 'content':
      return <AdminContentPage />;
    case 'social-links':
      return <AdminSocialLinksPage />;
    case 'settings':
      return <AdminSettingsPage />;
    case 'audit-logs':
      return <AdminAuditLogsPage />;
    default:
      return <AdminDashboardPage />;
  }
};
