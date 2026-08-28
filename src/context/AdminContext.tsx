import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AdminDashboardStats, AdminUser } from '../types';
import { adminApiClient } from '../services/adminApi';

export type AdminPage =
  | 'dashboard'
  | 'users'
  | 'services'
  | 'categories'
  | 'orders'
  | 'provider-api'
  | 'wallets'
  | 'payments'
  | 'tickets'
  | 'content'
  | 'social-links'
  | 'settings'
  | 'audit-logs';

interface AdminContextType {
  admin: AdminUser | null;
  isAuthenticated: boolean;
  isCheckingAuth: boolean;
  currentAdminPage: AdminPage;
  setCurrentAdminPage: (page: AdminPage) => void;
  navigateAdmin: (page: AdminPage) => void;
  loginAdmin: (token: string, adminUser: AdminUser) => void;
  logoutAdmin: () => Promise<void>;
  stats: AdminDashboardStats | null;
  refreshStats: () => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);
  const [currentAdminPage, setCurrentAdminPage] = useState<AdminPage>('dashboard');
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);

  // Sync route from URL if visiting e.g. /admin/orders
  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/admin')) {
      const sub = path.replace('/admin', '').replace(/^\//, '');
      const validPages: AdminPage[] = [
        'dashboard',
        'users',
        'services',
        'categories',
        'orders',
        'provider-api',
        'wallets',
        'payments',
        'tickets',
        'content',
        'social-links',
        'settings',
        'audit-logs',
      ];
      if (validPages.includes(sub as AdminPage)) {
        setCurrentAdminPage(sub as AdminPage);
      } else {
        setCurrentAdminPage('dashboard');
      }
    }
  }, []);

  // Listen to popstate for browser back/forward buttons inside admin
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/admin')) {
        const sub = path.replace('/admin', '').replace(/^\//, '');
        if (sub) {
          setCurrentAdminPage(sub as AdminPage);
        } else {
          setCurrentAdminPage('dashboard');
        }
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Verify auth on mount
  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem('rdx_admin_token');
    if (!token) {
      setIsCheckingAuth(false);
      return;
    }
    try {
      const res = await adminApiClient.getMe();
      if (res.success && res.admin) {
        setAdmin(res.admin);
      } else {
        localStorage.removeItem('rdx_admin_token');
        setAdmin(null);
      }
    } catch {
      localStorage.removeItem('rdx_admin_token');
      setAdmin(null);
    } finally {
      setIsCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const refreshStats = useCallback(async () => {
    try {
      const res = await adminApiClient.getDashboardStats();
      if (res.success && res.stats) {
        setStats(res.stats);
      }
    } catch (err) {
      console.error('Error loading admin stats:', err);
    }
  }, []);

  useEffect(() => {
    if (admin) {
      refreshStats();
    }
  }, [admin, refreshStats]);

  const navigateAdmin = (page: AdminPage) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentAdminPage(page);
    window.history.pushState(null, '', `/admin/${page}`);
  };

  const loginAdmin = (token: string, adminUser: AdminUser) => {
    localStorage.setItem('rdx_admin_token', token);
    setAdmin(adminUser);
    setCurrentAdminPage('dashboard');
    window.history.pushState(null, '', '/admin/dashboard');
  };

  const logoutAdmin = async () => {
    await adminApiClient.logout();
    setAdmin(null);
    window.history.pushState(null, '', '/admin');
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        isAuthenticated: !!admin,
        isCheckingAuth,
        currentAdminPage,
        setCurrentAdminPage,
        navigateAdmin,
        loginAdmin,
        logoutAdmin,
        stats,
        refreshStats,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
