import React from 'react';
import { Shield, Lock, EyeOff, Server, CheckCircle2 } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6">
        <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
          Data Privacy & Confidentiality
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
          Privacy Policy
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          How RDX SMM PANEL SHOP protects your personal information and link data.
        </p>
      </div>

      <div className="space-y-6 text-xs text-neutral-300 leading-relaxed">
        {/* Core commitments */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl glass-panel border border-neutral-800 space-y-2">
            <Lock className="w-5 h-5 text-emerald-400" />
            <h3 className="text-xs font-bold text-white">No Passwords Required</h3>
            <p className="text-[11px] text-neutral-400">
              We never ask for or store passwords to your social media accounts.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-neutral-800 space-y-2">
            <EyeOff className="w-5 h-5 text-rose-400" />
            <h3 className="text-xs font-bold text-white">Zero Data Resale</h3>
            <p className="text-[11px] text-neutral-400">
              Your contact details and order destinations are strictly confidential.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-neutral-800 space-y-2">
            <Server className="w-5 h-5 text-sky-400" />
            <h3 className="text-xs font-bold text-white">Encrypted Transport</h3>
            <p className="text-[11px] text-neutral-400">
              All communications and API dispatches use 256-bit SSL encryption.
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-heading">1. Information We Collect</h2>
          <p>
            When registering and using RDX SMM PANEL SHOP, we collect only the minimal data necessary
            to fulfill your orders and manage your account:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-neutral-400">
            <li>Your account username and email address for system notifications.</li>
            <li>Optional WhatsApp/phone number for direct order delivery alerts.</li>
            <li>Target URLs and quantities submitted during order placement.</li>
            <li>Transaction reference codes for deposit verification.</li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-heading">2. How We Use Order Links</h2>
          <p>
            Public URLs provided in orders are transmitted securely to automated service delivery
            queues. We do not index, share, or publish links associated with your customer account.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-heading">3. Customer Inquiries & Erasure</h2>
          <p>
            You may request complete account deletion or ledger data exports at any time by opening a
            support ticket or contacting our data team at{' '}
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
