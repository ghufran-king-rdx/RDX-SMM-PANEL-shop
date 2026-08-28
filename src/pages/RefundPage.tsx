import React from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  Clock,
  HelpCircle,
  MessageCircle,
} from 'lucide-react';

export const RefundPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
          <RotateCcw className="w-3.5 h-3.5" />
          Customer Protection
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
          Refund & Refill Policy
        </h1>
        <p className="text-sm text-neutral-300 max-w-xl mx-auto">
          Clear and transparent guidelines regarding automated order cancellations, partial refunds, wallet credits, and refill guarantees.
        </p>
      </div>

      {/* Main Content */}
      <div className="p-6 sm:p-8 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-8 text-neutral-300 text-xs sm:text-sm leading-relaxed">
        {/* Section 1 */}
        <div className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-500" />
            1. Automated Cancellation & Failed Orders
          </h2>
          <p>
            If an order fails to initiate or cannot be fulfilled due to technical issues, broken URLs, private profiles, or service downtime, the order is marked as <strong>Cancelled</strong> and the <strong>100% full amount</strong> is instantly credited back to your customer account wallet balance.
          </p>
        </div>

        {/* Section 2 */}
        <div className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-500" />
            2. Partial Orders & Pro-Rata Credits
          </h2>
          <p>
            If a service is partially delivered (for example, 7,000 out of 10,000 ordered units), the order status is updated to <strong>Partial</strong>. The unused portion of your payment (for the remaining 3,000 units) is automatically refunded directly to your customer wallet balance.
          </p>
        </div>

        {/* Section 3 */}
        <div className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-500" />
            3. Refill Warranties & Guarantee Policy
          </h2>
          <p>
            Services labeled with the <strong>Refill Guarantee</strong> (e.g. 30 Days, 60 Days, 365 Days) are backed by replenishment tracking. If natural algorithmic drops occur within the specified warranty period:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-neutral-400">
            <li>You can click the &ldquo;Refill&rdquo; button on your order in the My Orders tab.</li>
            <li>Alternatively, message our WhatsApp support (+92 311 3106280) with your Order ID.</li>
            <li>Our system will verify the start count and queue a free replenishment dispatch.</li>
          </ul>
        </div>

        {/* Section 4 */}
        <div className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            4. User Error & Link Requirements
          </h2>
          <p>
            Customers are responsible for ensuring that the link provided is correct and that the targeted profile or post is public during campaign delivery.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-neutral-400">
            <li>Do not change your username or URL while an order is processing.</li>
            <li>Do not set your account to private during an active delivery queue.</li>
            <li>Do not place duplicate orders for the same link from multiple providers simultaneously.</li>
          </ul>
        </div>

        {/* Section 5 */}
        <div className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-rose-500" />
            5. Wallet Balance & Payment Disputes
          </h2>
          <p>
            All deposits made to the platform are credited as usable customer wallet balance for placing services on RDX SMM PANEL SHOP. If you experience an accidental double-deposit or payment discrepancy, contact our support team immediately before initiating bank chargebacks so we can promptly verify and assist you.
          </p>
        </div>
      </div>

      {/* Support Box */}
      <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 text-center space-y-3">
        <h3 className="text-sm font-bold text-white">Need assistance with a refund or refill request?</h3>
        <p className="text-xs text-neutral-400 max-w-md mx-auto">
          Contact our live support team directly on WhatsApp or submit a support ticket.
        </p>
        <div className="flex justify-center gap-3 pt-1">
          <a
            id="refund-btn-whatsapp"
            href="https://wa.me/923113106280"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/20"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp (+92 311 3106280)</span>
          </a>
          <button
            id="refund-btn-support"
            onClick={() => navigateTo('support')}
            className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs border border-neutral-700 transition-all"
          >
            Support Center
          </button>
        </div>
      </div>
    </div>
  );
};
