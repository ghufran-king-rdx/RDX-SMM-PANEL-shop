import React, { useState, useEffect } from 'react';
import { Menu, Bell, Shield, Radio, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { AdminSidebar } from './AdminSidebar';
import { useAdmin } from '../context/AdminContext';

export const AdminLayout: React.FC<{ children: React.ReactNode; title: string; subtitle?: string; actions?: React.ReactNode }> = ({
  children,
  title,
  subtitle,
  actions,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const { admin, stats, refreshStats } = useAdmin();
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshStats();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex font-sans">
      {/* Sidebar */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
        {/* Top Sticky Header */}
        <header className="sticky top-0 z-30 h-16 bg-zinc-950/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              id="admin-mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-zinc-400">/admin</span>
                <span className="text-zinc-600">/</span>
                <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider">
                  {title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Header Statuses */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Live UTC Clock */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-900 border border-white/5 text-[11px] font-mono text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>{currentTime}</span>
            </div>

            {/* Provider Status Pill */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/5 text-xs">
              <Radio className={`w-3.5 h-3.5 ${stats?.providerConnected ? 'text-emerald-400' : 'text-amber-400'}`} />
              <span className="text-zinc-300 font-medium">
                {stats?.providerConnected ? 'Provider Live' : 'Provider Demo'}
              </span>
            </div>

            {/* Refresh Stats Button */}
            <button
              onClick={handleRefresh}
              className={`p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 hover:text-white transition ${
                isRefreshing ? 'animate-spin text-rose-400' : ''
              }`}
              title="Refresh Dashboard Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* Admin Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10">
              <Shield className="w-4 h-4 text-rose-500 shrink-0" />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-white leading-none">{admin?.username || 'admin'}</p>
                <p className="text-[10px] font-mono text-zinc-400 leading-none mt-0.5">{admin?.role || 'Super Admin'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Page Title & Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-white/5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-heading font-black text-white tracking-tight">
                {title}
              </h1>
              {subtitle && <p className="text-sm text-zinc-400 mt-1">{subtitle}</p>}
            </div>

            {actions && <div className="flex items-center gap-2.5 flex-wrap">{actions}</div>}
          </div>

          {/* Child Page Content */}
          {children}
        </main>
      </div>
    </div>
  );
};
