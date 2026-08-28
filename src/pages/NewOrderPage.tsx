import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { formatCurrency, formatNumber } from '../utils/format';
import { SmmService, Platform } from '../types';
import {
  PlusCircle,
  Search,
  CheckCircle2,
  AlertCircle,
  Wallet,
  ArrowRight,
  ShieldCheck,
  Zap,
  Info,
  Clock,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const NewOrderPage: React.FC = () => {
  const {
    services,
    selectedServiceId,
    setSelectedServiceId,
    user,
    setUser,
    currency,
    showToast,
    refreshData,
    setIsAddFundsModalOpen,
    navigateTo,
    providerStatus,
  } = useApp();

  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [serviceSearch, setServiceSearch] = useState<string>('');

  const [activeService, setActiveService] = useState<SmmService | null>(null);
  const [targetLink, setTargetLink] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');
  const [comments, setComments] = useState<string>('');

  const [showConfirmDialog, setShowConfirmDialog] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Sync active service on mount or change
  useEffect(() => {
    if (selectedServiceId) {
      const found = services.find((s) => s.id === selectedServiceId);
      if (found) {
        setActiveService(found);
        setQuantity(found.min.toString());
        setSelectedPlatform(found.platform);
        setSelectedCategory(found.category);
      }
    } else if (services.length > 0 && !activeService) {
      setActiveService(services[0]);
      setQuantity(services[0].min.toString());
    }
  }, [selectedServiceId, services]);

  const availableCategories = Array.from(
    new Set(
      services
        .filter((s) => selectedPlatform === 'all' || s.platform === selectedPlatform)
        .map((s) => s.category)
    )
  );

  const filteredServices = services.filter((s) => {
    const matchPlatform = selectedPlatform === 'all' || s.platform === selectedPlatform;
    const matchCategory = selectedCategory === 'all' || s.category === selectedCategory;
    const matchSearch =
      s.name.toLowerCase().includes(serviceSearch.toLowerCase()) ||
      s.id.toString().includes(serviceSearch);
    return matchPlatform && matchCategory && matchSearch;
  });

  const parsedQty = parseInt(quantity, 10) || 0;
  const calculatedCharge = activeService ? (activeService.rate / 1000) * parsedQty : 0;
  const userBalance = user?.balance || 0;
  const hasSufficientBalance = userBalance >= calculatedCharge;

  const validateForm = (): boolean => {
    setValidationError(null);

    if (!activeService) {
      setValidationError('Please select an active service.');
      return false;
    }

    if (!targetLink || targetLink.trim().length < 5) {
      setValidationError('Please enter a valid target URL or profile handle.');
      return false;
    }

    if (parsedQty < activeService.min) {
      setValidationError(
        `Quantity (${parsedQty.toLocaleString()}) is below service minimum of ${activeService.min.toLocaleString()}.`
      );
      return false;
    }

    if (parsedQty > activeService.max) {
      setValidationError(
        `Quantity (${parsedQty.toLocaleString()}) exceeds service maximum of ${activeService.max.toLocaleString()}.`
      );
      return false;
    }

    if (!hasSufficientBalance) {
      setValidationError(
        `Insufficient balance ($${userBalance.toFixed(2)}). You need $${calculatedCharge.toFixed(2)}. Please add funds to your wallet.`
      );
      return false;
    }

    return true;
  };

  const handlePreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setShowConfirmDialog(true);
    }
  };

  const handleExecuteOrder = async () => {
    if (!activeService) return;

    setIsSubmitting(true);
    try {
      const res = await apiClient.createOrder({
        serviceId: activeService.id,
        link: targetLink.trim(),
        quantity: parsedQty,
        comments: comments.trim() || undefined,
      });

      if (res.success && res.order) {
        if (user && res.remainingBalance !== undefined) {
          setUser({ ...user, balance: res.remainingBalance });
        }
        await refreshData();

        try {
          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.5 },
          });
        } catch {}

        showToast(
          'Order Dispatched Successfully!',
          `Order #${res.order.id} is queued. Tracking updated in My Orders.`,
          'success'
        );

        setShowConfirmDialog(false);
        navigateTo('my_orders', { orderId: res.order.id });
      } else {
        setValidationError(res.message || 'Failed to place order.');
        setShowConfirmDialog(false);
        showToast('Order Failed', res.message || 'Could not dispatch order.', 'error');
      }
    } catch (err: any) {
      setValidationError(err.message || 'An error occurred.');
      setShowConfirmDialog(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <div className="border-b border-neutral-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
            Fast Order Submission
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Place New SMM Order
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Choose a service package, input your public target link, and specify the quantity.
          </p>
        </div>

        {/* Live Balance Card */}
        <div className="p-3.5 rounded-2xl glass-card border border-neutral-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Wallet className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-neutral-400">Available Balance</div>
            <div className="text-xs font-bold text-emerald-400 font-mono">
              {formatCurrency(userBalance, currency)}
            </div>
          </div>
          <button
            onClick={() => setIsAddFundsModalOpen(true)}
            className="ml-2 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold transition-colors cursor-pointer"
          >
            + Add Funds
          </button>
        </div>
      </div>

      {/* Main Form Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Column */}
        <form
          id="form-new-order"
          onSubmit={handlePreSubmit}
          className="lg:col-span-2 space-y-5"
        >
          {/* Platform & Category Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                Platform
              </label>
              <select
                id="select-order-platform"
                value={selectedPlatform}
                onChange={(e) => {
                  setSelectedPlatform(e.target.value);
                  setSelectedCategory('all');
                }}
                className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="all">All Social Platforms</option>
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="youtube">YouTube</option>
                <option value="facebook">Facebook</option>
                <option value="telegram">Telegram</option>
                <option value="twitter">X / Twitter</option>
                <option value="other">Other Platforms</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                Category
              </label>
              <select
                id="select-order-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="all">All Categories ({availableCategories.length})</option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Service Selector with Search */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-neutral-300">Select SMM Service</label>
              <span className="text-[11px] text-neutral-500">
                {filteredServices.length} available
              </span>
            </div>

            <div className="relative mb-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-500" />
              <input
                type="text"
                placeholder="Filter services by keyword or ID..."
                value={serviceSearch}
                onChange={(e) => setServiceSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <select
              id="select-service-item"
              value={activeService?.id || ''}
              onChange={(e) => {
                const srv = services.find((s) => s.id === parseInt(e.target.value));
                if (srv) {
                  setActiveService(srv);
                  setSelectedServiceId(srv.id);
                  if (parsedQty < srv.min) setQuantity(srv.min.toString());
                }
              }}
              className="w-full px-3.5 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500 font-medium cursor-pointer"
            >
              {filteredServices.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  #{srv.id} — {srv.name} — ({formatCurrency(srv.rate, currency)} / 1k)
                </option>
              ))}
            </select>
          </div>

          {/* Active Service Details Card */}
          {activeService && (
            <div className="p-4 rounded-xl glass-card border border-neutral-800 space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
                <span className="font-bold text-rose-400 font-mono">
                  Rate: {formatCurrency(activeService.rate, currency)} / 1k
                </span>
                <span className="text-neutral-400 font-mono text-[11px]">
                  Min: {formatNumber(activeService.min)} | Max: {formatNumber(activeService.max)}
                </span>
                <span className="text-emerald-400 text-[11px] flex items-center gap-1 font-semibold">
                  <Clock className="w-3 h-3" />
                  {activeService.avgTime}
                </span>
              </div>
              <p className="text-[11px] text-neutral-300 leading-relaxed">
                {activeService.description}
              </p>
            </div>
          )}

          {/* Target Link Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-neutral-300 block">
              Target Link / Public URL <span className="text-rose-500">*</span>
            </label>
            <input
              id="input-order-link"
              type="text"
              required
              placeholder={
                activeService?.category.toLowerCase().includes('followers')
                  ? 'https://instagram.com/your_username'
                  : 'https://youtube.com/watch?v=xxxx or public post link'
              }
              value={targetLink}
              onChange={(e) => setTargetLink(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-rose-500"
            />
            <p className="text-[10px] text-neutral-500">
              Target account or post must be strictly set to Public.
            </p>
          </div>

          {/* Quantity Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-neutral-300">
                Quantity <span className="text-rose-500">*</span>
              </label>
              {activeService && (
                <span className="text-[10px] text-neutral-400 font-mono">
                  Min: {formatNumber(activeService.min)} — Max: {formatNumber(activeService.max)}
                </span>
              )}
            </div>
            <input
              id="input-order-quantity"
              type="number"
              min={activeService?.min || 1}
              max={activeService?.max || 1000000}
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* Optional Comments */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-neutral-300 block">
              Optional Comments / Custom Instructions
            </label>
            <textarea
              id="input-order-comments"
              rows={2}
              placeholder="e.g. Line-by-line custom comments if applicable, or special delivery notes."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full px-3.5 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* Validation Error Banner */}
          {validationError && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Submit Trigger */}
          <button
            id="btn-submit-order-form"
            type="submit"
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-600/25 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Review & Submit Order ({formatCurrency(calculatedCharge, currency)})</span>
          </button>
        </form>

        {/* Order Summary Column */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl glass-panel border border-neutral-800 space-y-4">
            <h3 className="text-sm font-bold text-white font-heading border-b border-neutral-800 pb-3">
              Order Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-400">Selected Service:</span>
                <span className="text-neutral-200 font-mono font-bold">
                  #{activeService?.id || '-'}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-neutral-400">Rate / 1k:</span>
                <span className="text-neutral-200 font-mono">
                  {formatCurrency(activeService?.rate || 0, currency)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-neutral-400">Order Quantity:</span>
                <span className="text-neutral-200 font-mono font-bold">
                  {formatNumber(parsedQty)}
                </span>
              </div>

              <div className="pt-2 border-t border-neutral-800 flex justify-between items-center">
                <span className="font-bold text-white">Total Charge:</span>
                <span className="text-base font-extrabold text-rose-400 font-mono">
                  {formatCurrency(calculatedCharge, currency)}
                </span>
              </div>

              <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-[11px]">
                <span className="text-neutral-400">Wallet Balance:</span>
                <span
                  className={`font-mono font-bold ${
                    hasSufficientBalance ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {formatCurrency(userBalance, currency)}
                </span>
              </div>
            </div>

            {!hasSufficientBalance && (
              <button
                type="button"
                onClick={() => setIsAddFundsModalOpen(true)}
                className="w-full py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold hover:bg-amber-500/25 transition-colors cursor-pointer"
              >
                + Top Up Wallet Balance
              </button>
            )}
          </div>

          {/* Guarantee Pill */}
          <div className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-800 space-y-2 text-[11px] text-neutral-400">
            <div className="flex items-center gap-2 text-white font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Safe Delivery Protection</span>
            </div>
            <p>
              Your order is queued in automated dispatcher. Funds are held safely with live status
              transparency.
            </p>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmDialog && activeService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-2xl space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading">
                  Confirm Order Placement
                </h3>
                <p className="text-xs text-neutral-400">Please review order details before dispatch</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2.5 text-xs">
              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Service:</span>
                <span className="text-white font-semibold">{activeService.name}</span>
              </div>

              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold">Target Link:</span>
                <span className="text-emerald-400 font-mono truncate block">{targetLink}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-800">
                <div>
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Quantity:</span>
                  <span className="text-white font-mono font-bold">{formatNumber(parsedQty)}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Total Charge:</span>
                  <span className="text-rose-400 font-mono font-bold">
                    {formatCurrency(calculatedCharge, currency)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmDialog(false)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                id="btn-confirm-order-submit"
                type="button"
                onClick={handleExecuteOrder}
                disabled={isSubmitting}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold shadow-lg shadow-rose-600/25 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? 'Dispatching...' : 'Confirm & Pay'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
