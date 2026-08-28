import React from 'react';
import {
  LayoutDashboard,
  Users,
  Layers,
  FolderTree,
  ShoppingCart,
  Radio,
  Wallet,
  CreditCard,
  LifeBuoy,
  FileText,
  Share2,
  Settings,
  ShieldCheck,
  LogOut,
  X,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { AdminPage, useAdmin } from '../context/AdminContext';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const { currentAdminPage, navigateAdmin, logoutAdmin, admin, stats } = useAdmin();

  const navigationItems: Array<{ id: AdminPage; label: string; icon: React.FC<{ className?: string }>; badge?: string | number }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users, badge: stats?.totalUsers },
    { id: 'services', label: 'Services', icon: Layers },
    { id: 'categories', label: 'Categories', icon: FolderTree },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, badge: stats?.pendingOrders ? `${stats.pendingOrders} pending` : undefined },
    { id: 'provider-api', label: 'Provider API', icon: Radio, badge: stats?.providerConnected ? 'Live' : 'Demo' },
    { id: 'wallets', label: 'Wallets', icon: Wallet },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'tickets', label: 'Support Tickets', icon: LifeBuoy, badge: stats?.openTickets ? `${stats.openTickets} open` : undefined },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'social-links', label: 'Social Links', icon: Share2 },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'audit-logs', label: 'Audit Logs', icon: ShieldCheck },
  ];

  const handleNavClick = (id: AdminPage) => {
    navigateAdmin(id);
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="admin-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-zinc-950 border-r border-white/10 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-500 flex items-center justify-center font-heading font-black text-white text-lg tracking-wider shadow-lg shadow-rose-600/20 ring-1 ring-white/20">
              RDX
            </div>
            <div>
              <div className="font-heading font-bold text-white tracking-wide text-sm flex items-center gap-2">
                CONTROL CENTER
                <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  ADMIN
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 font-sans font-medium">RDX SMM Panel Shop</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Admin Profile Chip */}
        <div className="p-4 mx-3 my-3 rounded-xl bg-zinc-900/80 border border-white/5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-rose-600/20 border border-rose-500/30 flex items-center justify-center font-bold text-rose-400 text-sm">
            {admin?.name?.charAt(0) || 'A'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">{admin?.name || 'Administrator'}</p>
            <p className="text-[11px] text-zinc-400 truncate">{admin?.email || 'admin@rdxsmm.com'}</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Admin Online" />
        </div>

        {/* Navigation List */}
        <div className="flex-1 px-3 py-2 overflow-y-auto space-y-1 custom-scrollbar">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            Operations & Management
          </div>

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentAdminPage === item.id;
            return (
              <button
                key={item.id}
                id={`admin-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-rose-600 text-white font-semibold shadow-lg shadow-rose-600/20'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/70'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-zinc-800 text-zinc-300 border border-white/5'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-white/10 bg-zinc-950/80 space-y-2">
          {/* Quick link to view customer site in new tab or direct */}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
              Preview Customer Site
            </span>
            <span className="text-[10px] text-zinc-500">/</span>
          </a>

          {/* Logout Button */}
          <button
            id="admin-logout-btn"
            onClick={logoutAdmin}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-rose-500/20 transition"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sign Out Admin</span>
          </button>
        </div>
      </aside>
    </>
  );
};
