import React, { useState, useEffect } from 'react';
import {
  Users,
  ShoppingCart,
  Clock,
  CheckCircle,
  XCircle,
  DollarSign,
  LifeBuoy,
  Radio,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  Layers,
  Plus,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { adminApiClient } from '../../services/adminApi';
import { Order, Transaction } from '../../types';

export const AdminDashboardPage: React.FC = () => {
  const { stats, navigateAdmin, refreshStats } = useAdmin();
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [ordersRes, txnsRes] = await Promise.all([
        adminApiClient.getOrders(),
        adminApiClient.getTransactions(),
      ]);
      if (ordersRes.success && ordersRes.orders) {
        setRecentOrders(ordersRes.orders.slice(0, 6));
      }
      if (txnsRes.success && txnsRes.transactions) {
        setRecentTransactions(txnsRes.transactions.slice(0, 6));
      }
    } catch (err) {
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      id: 'total-users',
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      subtext: `${stats?.activeUsers || 0} active, ${stats?.suspendedUsers || 0} suspended`,
      icon: Users,
      color: 'from-blue-600/20 to-blue-500/10 border-blue-500/30 text-blue-400',
      action: () => navigateAdmin('users'),
    },
    {
      id: 'total-orders',
      title: 'Total Orders',
      value: stats?.totalOrders || 0,
      subtext: `${stats?.completedOrders || 0} completed successfully`,
      icon: ShoppingCart,
      color: 'from-emerald-600/20 to-emerald-500/10 border-emerald-500/30 text-emerald-400',
      action: () => navigateAdmin('orders'),
    },
    {
      id: 'pending-orders',
      title: 'Pending Orders',
      value: stats?.pendingOrders || 0,
      subtext: `${stats?.processingOrders || 0} currently processing in queue`,
      icon: Clock,
      color: 'from-amber-600/20 to-amber-500/10 border-amber-500/30 text-amber-400',
      action: () => navigateAdmin('orders'),
    },
    {
      id: 'total-revenue',
      title: 'Processed Volume',
      value: `$${(stats?.totalRevenueUSD || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      subtext: `$${(stats?.totalDeposits || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })} total wallet deposits`,
      icon: DollarSign,
      color: 'from-rose-600/20 to-rose-500/10 border-rose-500/30 text-rose-400',
      action: () => navigateAdmin('wallets'),
    },
    {
      id: 'open-tickets',
      title: 'Support Tickets',
      value: stats?.openTickets || 0,
      subtext: `${stats?.pendingTickets || 0} awaiting customer reply`,
      icon: LifeBuoy,
      color: 'from-purple-600/20 to-purple-500/10 border-purple-500/30 text-purple-400',
      action: () => navigateAdmin('tickets'),
    },
    {
      id: 'provider-status',
      title: 'Provider API Link',
      value: stats?.providerConnected ? 'CONNECTED' : 'DEMO MODE',
      subtext: stats?.providerConnected ? 'Automated v2 dispatch live' : 'In-memory simulator active',
      icon: Radio,
      color: stats?.providerConnected
        ? 'from-emerald-600/20 to-emerald-500/10 border-emerald-500/30 text-emerald-400'
        : 'from-yellow-600/20 to-yellow-500/10 border-yellow-500/30 text-yellow-400',
      action: () => navigateAdmin('provider-api'),
    },
  ];

  return (
    <AdminLayout
      title="Operations Dashboard"
      subtitle="Real-time SMM panel metrics, user statistics, order dispatch status, and revenue telemetry."
      actions={
        <>
          <button
            onClick={() => navigateAdmin('services')}
            className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition"
          >
            <Plus className="w-4 h-4 text-rose-400" />
            Add Service
          </button>
          <button
            onClick={() => navigateAdmin('orders')}
            className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/20 flex items-center gap-2 transition"
          >
            <ShoppingCart className="w-4 h-4" />
            Manage Orders
          </button>
        </>
      }
    >
      {/* Demo Mode Notice Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-zinc-900 to-zinc-900 border border-amber-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                ACTIVE ENVIRONMENT: DEMO MODE
              </span>
              <span className="text-xs text-zinc-400">• Full local simulation ready</span>
            </div>
            <p className="text-xs text-zinc-300 mt-1 max-w-3xl">
              All admin actions (adding balance, modifying orders, updating services, replying to tickets, content editing) operate seamlessly on the local state engine. Connect your SMM Provider API keys in Settings to activate real-world external provider dispatching.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigateAdmin('provider-api')}
          className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white border border-white/10 shrink-0 transition flex items-center gap-2"
        >
          <span>Provider Config</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
        </button>
      </div>

      {/* 6 High-Contrast Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              onClick={card.action}
              className="group p-5 rounded-2xl bg-zinc-900/90 border border-white/10 hover:border-rose-500/40 transition-all cursor-pointer shadow-lg hover:shadow-rose-500/5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  {card.title}
                </span>
                <div className={`p-2.5 rounded-xl border bg-gradient-to-br ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="text-2xl sm:text-3xl font-heading font-black text-white tracking-tight">
                {card.value}
              </div>

              <div className="mt-2 text-xs text-zinc-400 flex items-center justify-between">
                <span>{card.subtext}</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-rose-400 transition" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Matrix */}
      <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-rose-500" />
          Quick Management Shortcuts
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <button
            onClick={() => navigateAdmin('users')}
            className="p-3.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-800/80 border border-white/5 hover:border-white/20 text-left transition flex flex-col justify-between h-24"
          >
            <Users className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-xs font-bold text-white">Users</p>
              <p className="text-[10px] text-zinc-500">Suspend/Activate</p>
            </div>
          </button>

          <button
            onClick={() => navigateAdmin('services')}
            className="p-3.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-800/80 border border-white/5 hover:border-white/20 text-left transition flex flex-col justify-between h-24"
          >
            <Layers className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-xs font-bold text-white">Services</p>
              <p className="text-[10px] text-zinc-500">Rates & Limits</p>
            </div>
          </button>

          <button
            onClick={() => navigateAdmin('wallets')}
            className="p-3.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-800/80 border border-white/5 hover:border-white/20 text-left transition flex flex-col justify-between h-24"
          >
            <DollarSign className="w-5 h-5 text-rose-400" />
            <div>
              <p className="text-xs font-bold text-white">Adjust Funds</p>
              <p className="text-[10px] text-zinc-500">Manual Credit</p>
            </div>
          </button>

          <button
            onClick={() => navigateAdmin('tickets')}
            className="p-3.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-800/80 border border-white/5 hover:border-white/20 text-left transition flex flex-col justify-between h-24"
          >
            <LifeBuoy className="w-5 h-5 text-purple-400" />
            <div>
              <p className="text-xs font-bold text-white">Tickets</p>
              <p className="text-[10px] text-zinc-500">Reply & Resolve</p>
            </div>
          </button>

          <button
            onClick={() => navigateAdmin('content')}
            className="p-3.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-800/80 border border-white/5 hover:border-white/20 text-left transition flex flex-col justify-between h-24"
          >
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <div>
              <p className="text-xs font-bold text-white">Content CMS</p>
              <p className="text-[10px] text-zinc-500">Hero & FAQs</p>
            </div>
          </button>

          <button
            onClick={() => navigateAdmin('audit-logs')}
            className="p-3.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-800/80 border border-white/5 hover:border-white/20 text-left transition flex flex-col justify-between h-24"
          >
            <ShieldCheck className="w-5 h-5 text-zinc-300" />
            <div>
              <p className="text-xs font-bold text-white">Audit Logs</p>
              <p className="text-[10px] text-zinc-500">Security Ledger</p>
            </div>
          </button>
        </div>
      </div>

      {/* Two Column Section: Recent Orders & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders List */}
        <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-emerald-400" />
                Live Order Stream
              </h2>
              <button
                onClick={() => navigateAdmin('orders')}
                className="text-xs text-rose-400 hover:text-rose-300 font-medium flex items-center gap-1"
              >
                View all <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {recentOrders.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 text-center">No orders recorded yet.</p>
              ) : (
                recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-3 rounded-xl bg-zinc-950/60 border border-white/5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-white">#{order.id}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-white/5 uppercase">
                          {order.platform}
                        </span>
                      </div>
                      <p className="text-zinc-400 truncate text-[11px] mt-0.5">{order.serviceName}</p>
                    </div>

                    <div className="text-right">
                      <p className="font-mono font-bold text-white">${(order.charge || 0).toFixed(3)}</p>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-semibold ${
                          order.status === 'completed'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : order.status === 'processing'
                            ? 'bg-blue-500/20 text-blue-300'
                            : order.status === 'pending'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Recent Transactions & Wallet Ledger */}
        <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-rose-400" />
                Recent Financial Activity
              </h2>
              <button
                onClick={() => navigateAdmin('wallets')}
                className="text-xs text-rose-400 hover:text-rose-300 font-medium flex items-center gap-1"
              >
                View all <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {recentTransactions.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 text-center">No transactions recorded yet.</p>
              ) : (
                recentTransactions.map((t) => (
                  <div
                    key={t.id}
                    className="p-3 rounded-xl bg-zinc-950/60 border border-white/5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-white">{t.id}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-semibold ${
                            t.type === 'deposit'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : t.type === 'adjustment'
                              ? 'bg-purple-500/20 text-purple-300'
                              : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          {t.type}
                        </span>
                      </div>
                      <p className="text-zinc-400 truncate text-[11px] mt-0.5">{t.description}</p>
                    </div>

                    <div className="text-right">
                      <p
                        className={`font-mono font-bold ${
                          t.amount >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {t.amount >= 0 ? `+$${t.amount.toFixed(2)}` : `-$${Math.abs(t.amount).toFixed(2)}`}
                      </p>
                      <p className="text-[10px] text-zinc-500">
                        {new Date(t.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
