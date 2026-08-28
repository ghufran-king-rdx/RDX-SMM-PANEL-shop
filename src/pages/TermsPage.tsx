import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, FileText, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const TermsPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6">
        <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
          Legal & Compliance
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
          Terms of Service
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Effective Date: January 1, 2025 • RDX SMM PANEL SHOP Customer Platform
        </p>
      </div>

      <div className="space-y-6 text-xs text-neutral-300 leading-relaxed">
        {/* Section 1 */}
        <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-heading flex items-center gap-2">
            <span className="text-rose-400 font-mono">1.</span> General Agreement & Platform Use
          </h2>
          <p>
            By accessing or placing an order through <strong>RDX SMM PANEL SHOP</strong>, you agree to
            be bound by these Terms of Service. You understand that our platform provides automated
            social media marketing promotion services strictly intended to enhance engagement,
            discoverability, and brand visibility.
          </p>
        </div>

        {/* Section 2 */}
        <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-heading flex items-center gap-2">
            <span className="text-rose-400 font-mono">2.</span> Account & Target Link Safety
          </h2>
          <p>
            You agree to provide accurate, public target links (e.g. Instagram profiles, YouTube
            videos, TikTok posts). <strong>RDX SMM PANEL SHOP will NEVER request your account passwords</strong>
            or administrative login credentials.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-neutral-400">
            <li>Your social media account or post must remain <strong>Public</strong> during delivery.</li>
            <li>Do not change your username or URL handle while an order is processing.</li>
            <li>Do not place simultaneous duplicate orders for the same link until the prior order completes.</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-heading flex items-center gap-2">
            <span className="text-rose-400 font-mono">3.</span> Refill Guarantee & Drop Policy
          </h2>
          <p>
            Services labeled with a <strong>Refill Guarantee</strong> (e.g. 30 Days, 60 Days, 365 Days)
            are protected against natural drops caused by platform algorithm cleanups.
          </p>
          <p>
            If natural drops occur within the stated warranty window, you may request an automated
            refill directly from your <em>My Orders</em> dashboard or by submitting a ticket to support.
          </p>
        </div>

        {/* Section 4 */}
        <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-heading flex items-center gap-2">
            <span className="text-rose-400 font-mono">4.</span> Wallet Deposits & Refund Policy
          </h2>
          <p>
            All deposits made to your customer wallet balance are dedicated to purchasing services on
            our platform. In the event an order cannot be completed, encounters a technical error, or is
            partially fulfilled, <strong>the unused balance is immediately refunded directly to your customer wallet</strong>.
          </p>
        </div>

        {/* Section 5 */}
        <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-heading flex items-center gap-2">
            <span className="text-rose-400 font-mono">5.</span> Support & Contact
          </h2>
          <p>
            For any billing disputes, refill verifications, or technical assistance, contact our 24/7
            support team directly via WhatsApp at{' '}
            <a href="https://wa.me/923113106280" className="text-emerald-400 font-mono font-bold hover:underline">
              +92 311 3106280
            </a>{' '}
            or via email at{' '}
            <a href="mailto:ghufranking93@gmail.com" className="text-rose-400 font-mono font-bold hover:underline">
              ghufranking93@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};
