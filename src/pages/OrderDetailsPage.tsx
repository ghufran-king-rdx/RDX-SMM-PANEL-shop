import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { formatCurrency, formatNumber, formatDate } from '../utils/format';
import { OrderStatus } from '../types';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
  ExternalLink,
  ShieldCheck,
  HeadphonesIcon,
  RefreshCw,
  Server,
  AlertCircle,
} from 'lucide-react';

export const OrderDetailsPage: React.FC = () => {
  const {
    orders,
    selectedOrderId,
    navigateTo,
    setSelectedTicketId,
    currency,
    showToast,
    refreshData,
  } = useApp();

  const [isSyncing, setIsSyncing] = useState(false);

  const order = orders.find((o) => o.id === selectedOrderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-sm text-neutral-400">No order found.</p>
        <button
          onClick={() => navigateTo('my_orders')}
          className="mt-4 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
        >
          Back to My Orders
        </button>
      </div>
    );
  }

  const delivered = Math.max(0, order.quantity - order.remains);
  const progressPercent = order.quantity > 0 ? Math.min(100, Math.round((delivered / order.quantity) * 100)) : 0;

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const res = await apiClient.syncOrderStatus(order.id);
      if (res.success) {
        await refreshData();
        showToast('Synced', res.message, 'info');
      }
    } catch (err: any) {
      showToast('Error', err.message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleRefill = async () => {
    try {
      const res = await apiClient.requestRefill(order.id);
      if (res.success) {
        await refreshData();
        showToast('Refill Requested', res.message, 'success');
      } else {
        showToast('Refill Failed', res.message, 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message, 'error');
    }
  };

  const handleOpenTicketForOrder = () => {
    navigateTo('support', { orderId: order.id });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back button */}
      <button
        onClick={() => navigateTo('my_orders')}
        className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Orders</span>
      </button>

      {/* Main Order Card */}
      <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-neutral-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800/80 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-white font-mono">
                Order #{order.id}
              </span>
              {order.isDemo ? (
                <span className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono">
                  DEMO ORDER
                </span>
              ) : (
                <span className="text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono">
                  LIVE PROVIDER
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-400">Placed on {formatDate(order.createdAt)}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-sync-order-details"
              onClick={handleSync}
              disabled={isSyncing}
              className="py-2 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-semibold text-neutral-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>Sync Status</span>
            </button>

            <button
              id="btn-help-order"
              onClick={handleOpenTicketForOrder}
              className="py-2 px-3 rounded-xl bg-rose-600/15 hover:bg-rose-600/25 border border-rose-500/30 text-xs font-bold text-rose-400 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <HeadphonesIcon className="w-3.5 h-3.5" />
              <span>Need Help?</span>
            </button>
          </div>
        </div>

        {/* Service Details */}
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">
            Target Service & Destination
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
            {order.serviceName}
          </h2>

          <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-3 text-xs">
            <span className="text-neutral-500 font-mono">Target URL:</span>
            <a
              href={order.link.startsWith('http') ? order.link : `https://${order.link}`}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 hover:underline font-mono truncate flex items-center gap-1.5"
            >
              <span>{order.link}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Live Delivery Progress Bar */}
        <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-neutral-400">Delivery Fulfillment:</span>
            <span className="text-white font-mono">
              {formatNumber(delivered)} / {formatNumber(order.quantity)} ({progressPercent}%)
            </span>
          </div>

          <div className="w-full bg-neutral-900 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                order.status === 'completed'
                  ? 'bg-emerald-400'
                  : order.status === 'processing'
                  ? 'bg-sky-400'
                  : 'bg-rose-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
            <div>
              <span className="text-[10px] text-neutral-500 block">Start Count</span>
              <span className="font-mono font-bold text-neutral-300">
                {formatNumber(order.startCount)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 block">Total Quantity</span>
              <span className="font-mono font-bold text-white">
                {formatNumber(order.quantity)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 block">Remains</span>
              <span className="font-mono font-bold text-rose-400">
                {formatNumber(order.remains)}
              </span>
            </div>
          </div>
        </div>

        {/* Status Timeline History */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
            Status Logs & Execution Timeline
          </h3>

          <div className="space-y-2">
            {order.history && order.history.length > 0 ? (
              order.history.map((log, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-neutral-950/60 border border-neutral-800/80 flex items-start justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                    <div>
                      <span className="font-bold text-white uppercase text-[10px] bg-neutral-900 px-1.5 py-0.5 rounded border border-neutral-800 mr-2">
                        {log.status}
                      </span>
                      <span className="text-neutral-300">{log.note || 'Status updated'}</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-neutral-500 shrink-0 font-mono">
                    {formatDate(log.timestamp)}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-3 rounded-xl bg-neutral-950/60 border border-neutral-800 text-xs text-neutral-400">
                Order status: {order.status.toUpperCase()} (Recorded at {formatDate(order.createdAt)})
              </div>
            )}
          </div>
        </div>

        {/* Actions bar */}
        <div className="pt-4 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-neutral-400 font-mono">
            Total Charge: <span className="text-white font-bold">{formatCurrency(order.charge, currency)}</span>
          </div>

          <div className="flex items-center gap-2">
            {order.refillStatus === 'eligible' && (
              <button
                onClick={handleRefill}
                className="py-2 px-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Request Refill</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
