import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber, formatDate } from '../utils/format';
import {
  ShoppingBag,
  PlusCircle,
  HeadphonesIcon,
  Search,
  CheckCircle2,
  ChevronRight,
  Clock,
  Zap,
  Wallet,
  ListOrdered,
  RefreshCw,
  Code2,
  Gift,
  ArrowUpRight,
  Send,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  FileText,
  TrendingUp,
} from 'lucide-react';
import { apiClient } from '../services/api';

export const DashboardPage: React.FC = () => {
  const {
    user,
    orders,
    services,
    currency,
    navigateTo,
    setSelectedServiceId,
    refreshData,
    showToast,
  } = useApp();

  const [quickCategory, setQuickCategory] = useState<string>('');
  const [quickServiceId, setQuickServiceId] = useState<number | ''>('');
  const [quickLink, setQuickLink] = useState<string>('');
  const [quickQuantity, setQuickQuantity] = useState<number | ''>('');
  const [isSubmittingQuick, setIsSubmittingQuick] = useState(false);
  const [syncingOrderId, setSyncingOrderId] = useState<string | null>(null);

  // Stats calculation
  const totalOrders = orders.length;
  const totalSpent = user?.totalSpent || orders.reduce((acc, o) => acc + (o.charge || 0), 0);
  const currentBalance = user?.balance || 0;
  const pendingOrders = orders.filter(
    (o) => o.status === 'pending' || o.status === 'processing'
  ).length;

  // Categories list
  const categories = Array.from(new Set(services.map((s) => s.category)));

  // Available services under selected category
  const filteredServices = quickCategory
    ? services.filter((s) => s.category === quickCategory)
    : services;

  const selectedService = services.find((s) => s.id === Number(quickServiceId));

  // Estimated charge calculation
  const estimatedCharge =
    selectedService && typeof quickQuantity === 'number' && quickQuantity > 0
      ? (selectedService.rate / 1000) * quickQuantity
      : 0;

  const handleQuickOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast('Authentication Required', 'Please login to place an order.', 'warning');
      navigateTo('login');
      return;
    }

    if (!selectedService) {
      showToast('Select Service', 'Please choose a service.', 'error');
      return;
    }

    if (!quickLink.trim()) {
      showToast('Link Required', 'Please enter a valid URL or handle.', 'error');
      return;
    }

    const qty = Number(quickQuantity);
    if (!qty || qty < selectedService.min || qty > selectedService.max) {
      showToast(
        'Invalid Quantity',
        `Quantity must be between ${selectedService.min} and ${selectedService.max}.`,
        'error'
      );
      return;
    }

    if (currentBalance < estimatedCharge) {
      showToast(
        'Insufficient Balance',
        `You need ${formatCurrency(estimatedCharge, currency)} to place this order. Please add funds.`,
        'error'
      );
      return;
    }

    setIsSubmittingQuick(true);
    try {
      const res = await apiClient.createOrder({
        serviceId: selectedService.id,
        link: quickLink.trim(),
        quantity: qty,
      });

      if (res.success) {
        showToast('Order Placed!', `Order #${res.order?.id} placed successfully.`, 'success');
        setQuickLink('');
        setQuickQuantity('');
        await refreshData();
      } else {
        showToast('Order Failed', res.message || 'Could not place order.', 'error');
      }
    } catch (err: any) {
      showToast('Order Failed', err.message || 'Network error.', 'error');
    } finally {
      setIsSubmittingQuick(false);
    }
  };

  const handleSyncOrder = async (orderId: string) => {
    setSyncingOrderId(orderId);
    try {
      const res = await apiClient.syncOrderStatus(orderId);
      if (res.success) {
        showToast('Status Synced', `Order #${orderId} updated: ${res.order?.status}`, 'success');
        await refreshData();
      } else {
        showToast('Sync Failed', res.message || 'Could not sync status.', 'error');
      }
    } catch (err: any) {
      showToast('Sync Error', err.message || 'Network error.', 'error');
    } finally {
      setSyncingOrderId(null);
    }
  };

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-zinc-950 border border-zinc-800/80 p-6 sm:p-8">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              Customer Dashboard
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Welcome to <span className="text-rose-500">RDX SMM PANEL SHOP</span>
              {user?.name ? `, ${user.name}` : ''}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
              Manage your social growth campaigns, check real-time order delivery progress, add wallet funds, and access reseller API integrations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="dash-btn-new-order"
              onClick={() => navigateTo('new_order')}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-rose-600/25 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>New Order</span>
            </button>
            <button
              id="dash-btn-add-funds"
              onClick={() => navigateTo('add_funds')}
              className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 border border-zinc-700 transition-all cursor-pointer"
            >
              <Wallet className="w-4 h-4 text-emerald-400" />
              <span>Add Funds</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Orders */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400">Total Orders</span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <ListOrdered className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-heading">
            {formatNumber(totalOrders)}
          </div>
          <div className="text-[11px] text-zinc-500 flex items-center justify-between">
            <span>Lifetime placed</span>
            <button
              onClick={() => navigateTo('my_orders')}
              className="text-rose-400 hover:underline font-semibold flex items-center gap-0.5"
            >
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Total Spent */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400">Total Spent</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-heading">
            {formatCurrency(totalSpent, currency)}
          </div>
          <div className="text-[11px] text-zinc-500 flex items-center justify-between">
            <span>Completed orders</span>
            <button
              onClick={() => navigateTo('transactions')}
              className="text-purple-400 hover:underline font-semibold flex items-center gap-0.5"
            >
              History <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Current Balance */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400">Current Balance</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-heading">
            {formatCurrency(currentBalance, currency)}
          </div>
          <div className="text-[11px] text-zinc-500 flex items-center justify-between">
            <span>Available for orders</span>
            <button
              onClick={() => navigateTo('add_funds')}
              className="text-emerald-400 hover:underline font-semibold flex items-center gap-0.5"
            >
              + Deposit <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400">Pending Orders</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400 font-heading">
            {formatNumber(pendingOrders)}
          </div>
          <div className="text-[11px] text-zinc-500 flex items-center justify-between">
            <span>Active in queue</span>
            <button
              onClick={() => navigateTo('my_orders')}
              className="text-amber-400 hover:underline font-semibold flex items-center gap-0.5"
            >
              Track live <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Quick Order Widget & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Quick New Order Form (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-rose-500" />
                <h2 className="text-base font-bold text-white font-heading">Quick New Order</h2>
              </div>
              <button
                onClick={() => navigateTo('new_order')}
                className="text-xs text-rose-400 hover:underline font-semibold"
              >
                Advanced Form
              </button>
            </div>

            <form onSubmit={handleQuickOrder} className="space-y-4">
              {/* Category */}
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Category
                </label>
                <select
                  id="quick-order-category"
                  value={quickCategory}
                  onChange={(e) => {
                    setQuickCategory(e.target.value);
                    setQuickServiceId('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Service */}
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Service
                </label>
                <select
                  id="quick-order-service"
                  value={quickServiceId}
                  onChange={(e) => setQuickServiceId(e.target.value ? Number(e.target.value) : '')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="">Select Service</option>
                  {filteredServices.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      #{srv.id} - {srv.name} ({formatCurrency(srv.rate, currency)}/1k)
                    </option>
                  ))}
                </select>
              </div>

              {selectedService && (
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 text-[11px] space-y-1.5 text-zinc-400">
                  <div className="flex justify-between">
                    <span>Rate per 1k:</span>
                    <span className="text-rose-400 font-bold">
                      {formatCurrency(selectedService.rate, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Min / Max:</span>
                    <span className="text-zinc-200">
                      {formatNumber(selectedService.min)} / {formatNumber(selectedService.max)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Speed:</span>
                    <span className="text-zinc-200">{selectedService.avgTime}</span>
                  </div>
                </div>
              )}

              {/* Link */}
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Link / Username
                </label>
                <input
                  id="quick-order-link"
                  type="text"
                  placeholder="https://instagram.com/username or @handle"
                  value={quickLink}
                  onChange={(e) => setQuickLink(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Quantity
                </label>
                <input
                  id="quick-order-quantity"
                  type="number"
                  placeholder={selectedService ? `Min: ${selectedService.min}` : 'e.g. 1000'}
                  value={quickQuantity}
                  onChange={(e) =>
                    setQuickQuantity(e.target.value === '' ? '' : Number(e.target.value))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Charge summary */}
              <div className="p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/20 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-zinc-400 block">Total Charge</span>
                  <span className="text-base font-bold text-white font-heading">
                    {formatCurrency(estimatedCharge, currency)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-zinc-400 block">Your Balance</span>
                  <span
                    className={`text-xs font-bold ${
                      currentBalance >= estimatedCharge ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {formatCurrency(currentBalance, currency)}
                  </span>
                </div>
              </div>

              <button
                id="btn-submit-quick-order"
                type="submit"
                disabled={isSubmittingQuick || !selectedService || !quickLink || !quickQuantity}
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs transition-all shadow-lg shadow-rose-600/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmittingQuick ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>{isSubmittingQuick ? 'Placing Order...' : 'Submit Order'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Quick Navigation & Recent Orders (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Action Shortcuts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              onClick={() => navigateTo('services')}
              className="p-4 rounded-xl bg-zinc-900/80 hover:bg-zinc-800/80 border border-zinc-800 transition-all text-left group cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-rose-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white">Services</div>
              <div className="text-[10px] text-zinc-500">300+ packages</div>
            </button>

            <button
              onClick={() => navigateTo('add_funds')}
              className="p-4 rounded-xl bg-zinc-900/80 hover:bg-zinc-800/80 border border-zinc-800 transition-all text-left group cursor-pointer"
            >
              <Wallet className="w-5 h-5 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white">Add Funds</div>
              <div className="text-[10px] text-zinc-500">Instant deposits</div>
            </button>

            <button
              onClick={() => navigateTo('support')}
              className="p-4 rounded-xl bg-zinc-900/80 hover:bg-zinc-800/80 border border-zinc-800 transition-all text-left group cursor-pointer"
            >
              <HeadphonesIcon className="w-5 h-5 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white">Support</div>
              <div className="text-[10px] text-zinc-500">24/7 Live Desk</div>
            </button>

            <button
              onClick={() => navigateTo('refer_and_earn')}
              className="p-4 rounded-xl bg-zinc-900/80 hover:bg-zinc-800/80 border border-zinc-800 transition-all text-left group cursor-pointer"
            >
              <Gift className="w-5 h-5 text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white">Refer & Earn</div>
              <div className="text-[10px] text-zinc-500">5% Commission</div>
            </button>
          </div>

          {/* Recent Orders Card */}
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white font-heading">Recent Orders</h3>
                <p className="text-[11px] text-zinc-400">Live order delivery status tracking</p>
              </div>
              <button
                onClick={() => navigateTo('my_orders')}
                className="text-xs text-rose-400 hover:underline font-semibold flex items-center gap-1"
              >
                All Orders <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentOrders.length === 0 ? (
              <div className="text-center py-10 space-y-2">
                <ListOrdered className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-xs text-zinc-400">No orders placed yet.</p>
                <button
                  onClick={() => navigateTo('new_order')}
                  className="text-xs text-rose-400 font-bold hover:underline"
                >
                  Place your first order
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800/70 hover:border-zinc-700/80 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white font-mono">#{order.id}</span>
                        <span
                          className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md ${
                            order.status === 'completed'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : order.status === 'processing'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                              : order.status === 'pending'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 truncate max-w-sm">{order.serviceName}</p>
                      <div className="flex items-center gap-3 text-[10px] text-zinc-500">
                        <span>Qty: {formatNumber(order.quantity)}</span>
                        <span>•</span>
                        <span>{formatCurrency(order.charge, currency)}</span>
                        <span>•</span>
                        <span>{formatDate(order.createdAt)}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleSyncOrder(order.id)}
                        disabled={syncingOrderId === order.id}
                        className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                        title="Sync Live Status"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 ${
                            syncingOrderId === order.id ? 'animate-spin text-rose-400' : ''
                          }`}
                        />
                      </button>
                      <button
                        onClick={() => navigateTo('order_details', { orderId: order.id })}
                        className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
