import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { formatCurrency, formatNumber, formatDate } from '../utils/format';
import { Order, OrderStatus } from '../types';
import {
  ListOrdered,
  Search,
  RefreshCw,
  ExternalLink,
  RotateCcw,
  XCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  Filter,
  Eye,
  Copy,
  Check,
  Zap,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  Radio,
  Sparkles,
} from 'lucide-react';

export const MyOrdersPage: React.FC = () => {
  const { orders, currency, navigateTo, setSelectedOrderId, showToast, refreshData } = useApp();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'charge-desc' | 'qty-desc'>('newest');
  
  // Real-time tracking and sync state
  const [isSyncingId, setIsSyncingId] = useState<string | null>(null);
  const [isSyncingAll, setIsSyncingAll] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [autoRefreshActive, setAutoRefreshActive] = useState<boolean>(true);

  // Status categories with live counts from orders array
  const statuses: { id: string; label: string; count: number; color: string }[] = useMemo(() => {
    return [
      { id: 'all', label: 'All Orders', count: orders.length, color: 'text-white' },
      { id: 'pending', label: 'Pending', count: orders.filter((o) => o.status === 'pending').length, color: 'text-amber-400' },
      { id: 'processing', label: 'Processing', count: orders.filter((o) => o.status === 'processing').length, color: 'text-sky-400' },
      { id: 'completed', label: 'Completed', count: orders.filter((o) => o.status === 'completed').length, color: 'text-emerald-400' },
      { id: 'partial', label: 'Partial', count: orders.filter((o) => o.status === 'partial').length, color: 'text-purple-400' },
      { id: 'cancelled', label: 'Cancelled', count: orders.filter((o) => o.status === 'cancelled').length, color: 'text-zinc-400' },
      { id: 'refunded', label: 'Refunded', count: orders.filter((o) => o.status === 'refunded').length, color: 'text-rose-400' },
      { id: 'failed', label: 'Failed', count: orders.filter((o) => o.status === 'failed').length, color: 'text-red-400' },
    ];
  }, [orders]);

  // Real-time filtered and sorted orders
  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    
    return orders
      .filter((ord) => {
        // Status filter
        const matchesStatus = selectedStatus === 'all' || ord.status === selectedStatus;
        
        if (!matchesStatus) return false;

        // Search query filter (Order ID, Service name, Link, Provider Order ID)
        if (!query) return true;

        const cleanOrderId = ord.id.toLowerCase().replace('#', '');
        const cleanQuery = query.replace('#', '');

        const matchesId = cleanOrderId.includes(cleanQuery) || ord.id.toLowerCase().includes(query);
        const matchesService = ord.serviceName.toLowerCase().includes(query);
        const matchesLink = ord.link.toLowerCase().includes(query);
        const matchesStatusName = ord.status.toLowerCase().includes(query);
        const matchesProviderId = ord.providerOrderId ? String(ord.providerOrderId).toLowerCase().includes(query) : false;

        return matchesId || matchesService || matchesLink || matchesStatusName || matchesProviderId;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === 'oldest') {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        if (sortBy === 'charge-desc') {
          return b.charge - a.charge;
        }
        if (sortBy === 'qty-desc') {
          return b.quantity - a.quantity;
        }
        return 0;
      });
  }, [orders, searchQuery, selectedStatus, sortBy]);

  // If query is an exact order ID match, find that order for instant Live Tracking preview card
  const exactMatchedOrder = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const cleanQuery = searchQuery.trim().toLowerCase().replace('#', '');
    return orders.find(
      (o) => o.id.toLowerCase().replace('#', '') === cleanQuery || o.id.toLowerCase() === cleanQuery
    );
  }, [orders, searchQuery]);

  // Copy order ID to clipboard
  const handleCopyId = (orderId: string) => {
    navigator.clipboard.writeText(orderId);
    setCopiedId(orderId);
    showToast('Copied', `Order ID #${orderId} copied to clipboard`, 'info');
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Sync a single order's real-time status with provider
  const handleSyncOrder = async (orderId: string) => {
    setIsSyncingId(orderId);
    try {
      const res = await apiClient.syncOrderStatus(orderId);
      if (res.success) {
        await refreshData();
        showToast('Live Order Synced', res.message || `Status updated for #${orderId}`, 'info');
      } else {
        showToast('Sync Notice', res.message || 'Status is already up to date', 'info');
      }
    } catch (err: any) {
      showToast('Sync Error', err.message || 'Could not sync status.', 'error');
    } finally {
      setIsSyncingId(null);
    }
  };

  // Sync all active (pending/processing) orders at once
  const handleSyncAllActive = async () => {
    const activeOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing');
    if (activeOrders.length === 0) {
      showToast('No Active Orders', 'All orders are already in completed or finalized state.', 'info');
      return;
    }

    setIsSyncingAll(true);
    try {
      let count = 0;
      for (const ord of activeOrders) {
        await apiClient.syncOrderStatus(ord.id);
        count++;
      }
      await refreshData();
      showToast('Live Sync Complete', `Successfully refreshed ${count} active orders in real-time.`, 'success');
    } catch (err: any) {
      showToast('Sync Error', 'Encountered issue during batch sync.', 'error');
    } finally {
      setIsSyncingAll(false);
    }
  };

  const handleRefill = async (orderId: string) => {
    try {
      const res = await apiClient.requestRefill(orderId);
      if (res.success) {
        await refreshData();
        showToast('Refill Requested', res.message, 'success');
      } else {
        showToast('Refill Error', res.message, 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message || 'Could not request refill.', 'error');
    }
  };

  const handleCancel = async (orderId: string) => {
    if (!window.confirm(`Are you sure you want to request cancellation for Order #${orderId}?`)) return;
    try {
      const res = await apiClient.requestCancel(orderId);
      if (res.success) {
        await refreshData();
        showToast('Order Cancelled', res.message, 'success');
      } else {
        showToast('Cancel Failed', res.message, 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message || 'Could not cancel order.', 'error');
    }
  };

  const handleViewOrder = (orderId: string) => {
    setSelectedOrderId(orderId);
    navigateTo('order_details');
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3 h-3" />
            <span>Completed</span>
          </span>
        );
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 bg-sky-500/10 border border-sky-500/30 px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3 animate-spin" />
            <span>Processing</span>
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            <span>Pending</span>
          </span>
        );
      case 'partial':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-400 bg-purple-500/10 border border-purple-500/30 px-2.5 py-1 rounded-full">
            <span>Partial</span>
          </span>
        );
      case 'cancelled':
      case 'refunded':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-400 bg-zinc-800 border border-zinc-700 px-2.5 py-1 rounded-full">
            <span>{status.toUpperCase()}</span>
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/30 px-2.5 py-1 rounded-full">
            <AlertCircle className="w-3 h-3" />
            <span>Failed</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header & Quick Action Buttons */}
      <div className="border-b border-zinc-800 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading">
              Order Activity & Live Tracking
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Sync Active
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            My Orders Dashboard
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Track real-time delivery status, live progress, start counts, remains, and request automated warranty refills.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-auto">
          {/* Batch Live Sync Button */}
          <button
            id="btn-sync-all-orders"
            onClick={handleSyncAllActive}
            disabled={isSyncingAll}
            className="py-2.5 px-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white font-bold text-xs flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-sm"
            title="Sync all pending and processing orders with provider API"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncingAll ? 'animate-spin text-rose-400' : 'text-zinc-400'}`} />
            <span>{isSyncingAll ? 'Syncing Active...' : 'Sync Active Orders'}</span>
          </button>

          {/* Place New Order Button */}
          <button
            id="btn-nav-new-order"
            onClick={() => navigateTo('new_order')}
            className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-rose-600/20 transition-all cursor-pointer"
          >
            <span>+ Place New Order</span>
          </button>
        </div>
      </div>

      {/* LIVE ORDER TRACKING SEARCH BAR & FILTER PANEL */}
      <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-xl space-y-4">
        {/* Top search input row */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-zinc-400 pointer-events-none">
              <Search className="w-4 h-4 text-rose-400" />
            </div>
            <input
              id="input-orders-search"
              type="text"
              placeholder="Search by Order ID (e.g. ORD-98421 or 98421), target link, service name, or status..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-rose-500 transition-colors shadow-inner"
            />
            {searchQuery && (
              <button
                id="btn-clear-search"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Status Select Dropdown (Mobile / Quick Select) */}
          <div className="flex items-center gap-2">
            <div className="relative shrink-0">
              <select
                id="select-order-status-filter"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="appearance-none pl-9 pr-8 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500 cursor-pointer font-medium"
              >
                <option value="all">All Statuses ({orders.length})</option>
                <option value="pending">Pending ({statuses.find(s => s.id === 'pending')?.count})</option>
                <option value="processing">Processing ({statuses.find(s => s.id === 'processing')?.count})</option>
                <option value="completed">Completed ({statuses.find(s => s.id === 'completed')?.count})</option>
                <option value="partial">Partial ({statuses.find(s => s.id === 'partial')?.count})</option>
                <option value="cancelled">Cancelled ({statuses.find(s => s.id === 'cancelled')?.count})</option>
                <option value="refunded">Refunded ({statuses.find(s => s.id === 'refunded')?.count})</option>
                <option value="failed">Failed ({statuses.find(s => s.id === 'failed')?.count})</option>
              </select>
              <Filter className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Sort Dropdown */}
            <div className="relative shrink-0">
              <select
                id="select-order-sort"
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="appearance-none pl-9 pr-8 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500 cursor-pointer font-medium"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="oldest">Sort: Oldest First</option>
                <option value="charge-desc">Sort: Highest Charge</option>
                <option value="qty-desc">Sort: Highest Quantity</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Status Filter Chips (Pill Bar) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-1">
          {statuses.map((tab) => {
            const isSelected = selectedStatus === tab.id;
            return (
              <button
                key={tab.id}
                id={`order-status-tab-${tab.id}`}
                onClick={() => setSelectedStatus(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                    : 'bg-zinc-950 hover:bg-zinc-800/80 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/25 text-white' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Filter Metrics & Feedback Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800/80 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span>
              Showing <strong className="text-white font-mono">{filteredOrders.length}</strong> of{' '}
              <strong className="text-white font-mono">{orders.length}</strong> orders
            </span>
            {(searchQuery || selectedStatus !== 'all') && (
              <button
                id="btn-reset-filters"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatus('all');
                }}
                className="text-rose-400 hover:text-rose-300 font-semibold underline underline-offset-2 ml-1 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-[11px] text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Auto-Calculated Progress
            </span>
            <span className="hidden sm:inline-block text-zinc-600">•</span>
            <span className="hidden sm:inline-block">Real-time Provider Status</span>
          </div>
        </div>
      </div>

      {/* INSTANT LIVE TRACKER CARD (Shows when an exact order ID or single high match is typed) */}
      {exactMatchedOrder && (
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-rose-950/30 via-zinc-900 to-zinc-900 border border-rose-500/30 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-rose-400 uppercase tracking-wider font-heading">
                  Live Order Tracker
                </div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-mono font-bold text-white">
                    #{exactMatchedOrder.id}
                  </h3>
                  <button
                    onClick={() => handleCopyId(exactMatchedOrder.id)}
                    className="text-zinc-400 hover:text-white transition-colors p-1"
                    title="Copy Order ID"
                  >
                    {copiedId === exactMatchedOrder.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  {getStatusBadge(exactMatchedOrder.status)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSyncOrder(exactMatchedOrder.id)}
                disabled={isSyncingId === exactMatchedOrder.id}
                className="py-1.5 px-3 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                title="Sync Status in Real-Time"
              >
                <RefreshCw className={`w-3 h-3 ${isSyncingId === exactMatchedOrder.id ? 'animate-spin text-rose-400' : ''}`} />
                <span>Sync Status</span>
              </button>
              <button
                onClick={() => handleViewOrder(exactMatchedOrder.id)}
                className="py-1.5 px-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Eye className="w-3 h-3" />
                <span>Full Details</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block mb-0.5">Service</span>
              <span className="font-semibold text-white truncate block" title={exactMatchedOrder.serviceName}>
                {exactMatchedOrder.serviceName}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block mb-0.5">Start Count / Qty</span>
              <span className="font-mono font-bold text-white">
                {exactMatchedOrder.startCount} / {formatNumber(exactMatchedOrder.quantity)}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block mb-0.5">Delivered / Remains</span>
              <span className="font-mono font-bold text-emerald-400">
                {formatNumber(Math.max(0, exactMatchedOrder.quantity - exactMatchedOrder.remains))}
              </span>{' '}
              /{' '}
              <span className="font-mono text-rose-400">
                {formatNumber(exactMatchedOrder.remains)}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 block mb-0.5">Total Charge</span>
              <span className="font-mono font-bold text-white">
                {formatCurrency(exactMatchedOrder.charge, currency)}
              </span>
            </div>
          </div>

          {/* Live Progress Bar */}
          {(() => {
            const delivered = Math.max(0, exactMatchedOrder.quantity - exactMatchedOrder.remains);
            const progress = exactMatchedOrder.quantity > 0 ? Math.min(100, Math.round((delivered / exactMatchedOrder.quantity) * 100)) : 0;
            return (
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                    Live Delivery Completion
                  </span>
                  <span className="font-mono text-white">{progress}% Completed</span>
                </div>
                <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      exactMatchedOrder.status === 'completed'
                        ? 'bg-emerald-400'
                        : exactMatchedOrder.status === 'processing'
                        ? 'bg-sky-400'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Orders List Table or Empty State */}
      {filteredOrders.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4 shadow-xl">
          <div className="inline-flex p-3 rounded-2xl bg-zinc-800 text-zinc-400">
            <ListOrdered className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">No Orders Found</h3>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              {searchQuery || selectedStatus !== 'all'
                ? `No orders matched your search query "${searchQuery}" or status filter "${selectedStatus}". Try clearing filters or searching for another Order ID.`
                : "You haven't placed any orders yet. Explore our automated SMM services to get started."}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            {(searchQuery || selectedStatus !== 'all') ? (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatus('all');
                }}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Clear Search & Filters
              </button>
            ) : (
              <button
                onClick={() => navigateTo('new_order')}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-600/20 transition-all cursor-pointer"
              >
                Place Your First Order
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-950 text-zinc-400 uppercase text-[10px] font-bold tracking-wider border-b border-zinc-800">
                <tr>
                  <th className="py-3.5 px-4">Order ID & Date</th>
                  <th className="py-3.5 px-4">Service & Target Link</th>
                  <th className="py-3.5 px-4 text-center">Charge</th>
                  <th className="py-3.5 px-4 text-center">Start / Qty / Remains</th>
                  <th className="py-3.5 px-4 text-center">Live Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {filteredOrders.map((ord) => {
                  const delivered = Math.max(0, ord.quantity - ord.remains);
                  const progressPercent =
                    ord.quantity > 0 ? Math.min(100, Math.round((delivered / ord.quantity) * 100)) : 0;

                  return (
                    <tr
                      key={ord.id}
                      className="hover:bg-zinc-800/40 transition-colors group"
                    >
                      {/* ID & Date */}
                      <td className="py-4 px-4 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-white text-xs">
                            #{ord.id}
                          </span>
                          <button
                            onClick={() => handleCopyId(ord.id)}
                            className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5"
                            title="Copy Order ID"
                          >
                            {copiedId === ord.id ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                        <div className="text-[10px] text-zinc-400">{formatDate(ord.createdAt)}</div>
                        {ord.isDemo && (
                          <span className="inline-block text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.2 rounded font-mono">
                            DEMO
                          </span>
                        )}
                      </td>

                      {/* Service & Link */}
                      <td className="py-4 px-4 max-w-xs sm:max-w-md space-y-1">
                        <div className="text-xs font-bold text-white group-hover:text-rose-400 transition-colors line-clamp-1">
                          {ord.serviceName}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-zinc-400 font-mono">
                          <a
                            href={ord.link.startsWith('http') ? ord.link : `https://${ord.link}`}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-rose-400 truncate max-w-xs flex items-center gap-1"
                          >
                            <span>{ord.link}</span>
                            <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                          </a>
                        </div>
                      </td>

                      {/* Charge */}
                      <td className="py-4 px-4 text-center">
                        <div className="font-mono font-bold text-white text-xs">
                          {formatCurrency(ord.charge, currency)}
                        </div>
                      </td>

                      {/* Start / Qty / Remains & Progress Bar */}
                      <td className="py-4 px-4 text-center space-y-1.5 min-w-[140px]">
                        <div className="text-[11px] font-mono text-zinc-300">
                          <span className="text-zinc-400" title="Start Count">{ord.startCount}</span> /{' '}
                          <span className="font-bold text-white" title="Quantity">{formatNumber(ord.quantity)}</span> /{' '}
                          <span className="text-rose-400 font-semibold" title="Remains">{formatNumber(ord.remains)}</span>
                        </div>

                        {/* Progress bar */}
                        <div className="w-full bg-zinc-950 rounded-full h-1.5 overflow-hidden border border-zinc-800">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              ord.status === 'completed'
                                ? 'bg-emerald-400'
                                : ord.status === 'processing'
                                ? 'bg-sky-400'
                                : 'bg-rose-500'
                            }`}
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <div className="text-[9px] text-zinc-400 font-mono">
                          {progressPercent}% delivered
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4 text-center">{getStatusBadge(ord.status)}</td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right space-x-1 whitespace-nowrap">
                        {/* Refill action */}
                        {ord.refillStatus === 'eligible' && (
                          <button
                            id={`btn-refill-${ord.id}`}
                            onClick={() => handleRefill(ord.id)}
                            className="p-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-emerald-400 hover:text-emerald-300 transition-colors"
                            title="Request Refill Warranty"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Cancel action if pending */}
                        {ord.status === 'pending' && (
                          <button
                            id={`btn-cancel-${ord.id}`}
                            onClick={() => handleCancel(ord.id)}
                            className="p-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-rose-400 hover:text-rose-300 transition-colors"
                            title="Request Order Cancellation"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Live Sync action */}
                        <button
                          id={`btn-sync-${ord.id}`}
                          onClick={() => handleSyncOrder(ord.id)}
                          disabled={isSyncingId === ord.id}
                          className="p-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors disabled:opacity-50"
                          title="Sync Live Status with Provider API"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 ${isSyncingId === ord.id ? 'animate-spin text-rose-400' : ''}`}
                          />
                        </button>

                        {/* Details action */}
                        <button
                          id={`btn-view-order-${ord.id}`}
                          onClick={() => handleViewOrder(ord.id)}
                          className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer inline-flex items-center"
                          title="View Full Order Details & Timeline"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
