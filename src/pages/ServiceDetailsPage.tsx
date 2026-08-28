import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber } from '../utils/format';
import {
  ArrowLeft,
  ShoppingBag,
  ShieldCheck,
  Zap,
  Clock,
  HelpCircle,
  Link2,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

export const ServiceDetailsPage: React.FC = () => {
  const { services, selectedServiceId, navigateTo, setSelectedServiceId, currency } = useApp();

  const service = services.find((s) => s.id === selectedServiceId) || services[0];
  const [calcQuantity, setCalcQuantity] = useState<number>(service ? service.min : 1000);

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-sm text-neutral-400">No service selected.</p>
        <button
          onClick={() => navigateTo('services')}
          className="mt-4 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
        >
          Back to Services
        </button>
      </div>
    );
  }

  const calculatedCost = (service.rate / 1000) * calcQuantity;

  const handleProceedOrder = () => {
    setSelectedServiceId(service.id);
    navigateTo('new_order');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back button */}
      <button
        onClick={() => navigateTo('services')}
        className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Services Catalog</span>
      </button>

      {/* Service Header Card */}
      <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-neutral-800 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400">
              Service ID #{service.id}
            </span>
            <span className="text-[11px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 rounded-full capitalize">
              {service.platform}
            </span>
            <span className="text-[11px] font-medium text-neutral-400 bg-neutral-900 px-2.5 py-0.5 rounded-full border border-neutral-800">
              {service.category}
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-white font-heading">
            {service.name}
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            {service.description}
          </p>
        </div>

        {/* Specifications Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-neutral-800/80">
          <div className="p-3.5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1">
            <div className="text-[10px] text-neutral-500 uppercase font-bold">Rate per 1,000</div>
            <div className="text-base font-extrabold text-white font-mono">
              {formatCurrency(service.rate, currency)}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1">
            <div className="text-[10px] text-neutral-500 uppercase font-bold">Order Limits</div>
            <div className="text-xs font-bold text-neutral-200 font-mono">
              {formatNumber(service.min)} - {formatNumber(service.max)}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1">
            <div className="text-[10px] text-neutral-500 uppercase font-bold">Avg Start Time</div>
            <div className="text-xs font-bold text-emerald-400">{service.avgTime}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-1">
            <div className="text-[10px] text-neutral-500 uppercase font-bold">Refill Policy</div>
            <div className="text-xs font-bold text-rose-400">
              {service.refill ? `${service.refillDays || 30} Days Guaranteed` : 'No Refill'}
            </div>
          </div>
        </div>
      </div>

      {/* Calculator & Order Guidance Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Live Pricing Estimator */}
        <div className="p-6 rounded-2xl glass-card border border-neutral-800 space-y-4">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-rose-400" />
            <h3 className="text-sm font-bold text-white font-heading">Live Cost Calculator</h3>
          </div>

          <div className="space-y-3">
            <label className="text-xs text-neutral-300 font-semibold block">
              Enter Desired Quantity (Min: {formatNumber(service.min)} - Max:{' '}
              {formatNumber(service.max)})
            </label>
            <input
              type="number"
              min={service.min}
              max={service.max}
              value={calcQuantity}
              onChange={(e) => setCalcQuantity(parseInt(e.target.value) || service.min)}
              className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-rose-500"
            />

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between">
              <span className="text-xs text-neutral-400">Calculated Charge:</span>
              <span className="text-lg font-extrabold text-emerald-400 font-mono">
                {formatCurrency(calculatedCost, currency)}
              </span>
            </div>

            <button
              id="btn-proceed-to-order"
              onClick={handleProceedOrder}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-600/25 transition-all cursor-pointer"
            >
              <span>Order This Service Now</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Link Format & Guidelines */}
        <div className="p-6 rounded-2xl glass-card border border-neutral-800 space-y-4">
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-bold text-white font-heading">Link Format Guidelines</h3>
          </div>

          <div className="space-y-2.5 text-xs text-neutral-300">
            <div className="p-3 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-1">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Correct Format Example:</span>
              <p className="font-mono text-emerald-400 text-[11px] truncate">
                {service.category.toLowerCase().includes('followers') || service.category.toLowerCase().includes('pages')
                  ? 'https://instagram.com/username or https://tiktok.com/@username'
                  : 'https://youtube.com/watch?v=xxxx or https://instagram.com/p/xxxx'}
              </p>
            </div>

            <ul className="space-y-1.5 text-[11px] text-neutral-400">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Ensure target profile/video is public (not private).</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Do not place multiple simultaneous orders for the identical link until complete.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Do not change your username or URL while delivery is active.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
