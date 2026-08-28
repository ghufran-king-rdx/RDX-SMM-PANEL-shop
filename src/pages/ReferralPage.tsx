import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber, formatDate } from '../utils/format';
import {
  Gift,
  Copy,
  Check,
  Users,
  DollarSign,
  TrendingUp,
  Share2,
  CheckCircle2,
  Wallet,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const ReferralPage: React.FC = () => {
  const { user, currency, showToast } = useApp();
  const [copied, setCopied] = useState(false);

  const refCode = user ? (user.username || user.id.replace('usr_', '')) : 'rdxvip';
  const referralUrl = typeof window !== 'undefined' ? `${window.location.origin}/register?ref=${refCode}` : `https://rdxsmm.com/register?ref=${refCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    showToast('Referral Link Copied', 'Share it with your friends and audience!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  // Mocked referral ledger
  const referralStats = {
    totalReferred: 8,
    activeDepositors: 5,
    totalCommissionUSD: 14.50,
    commissionRate: '5%',
  };

  const referralLogs = [
    { id: 'REF-101', user: 'user_alex***', depositAmount: 50.00, commissionEarned: 2.50, date: '2026-08-25', status: 'Credited' },
    { id: 'REF-102', user: 'grow_expert***', depositAmount: 120.00, commissionEarned: 6.00, date: '2026-08-22', status: 'Credited' },
    { id: 'REF-103', user: 'media_pk***', depositAmount: 60.00, commissionEarned: 3.00, date: '2026-08-18', status: 'Credited' },
    { id: 'REF-104', user: 'agency_dxb***', depositAmount: 60.00, commissionEarned: 3.00, date: '2026-08-10', status: 'Credited' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-950/40 via-zinc-900 to-zinc-950 border border-rose-500/20 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5" />
              Affiliate Program
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Refer & Earn 5% Lifetime Commission
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl">
              Invite other creators, agency owners, or resellers to RDX SMM PANEL SHOP. Earn 5% automatic bonus balance whenever they add funds to their wallet.
            </p>
          </div>
        </div>
      </div>

      {/* Referral Link Box */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Share2 className="w-4 h-4 text-rose-500" />
            <span>Your Unique Referral Link</span>
          </div>
          <span className="text-[11px] text-zinc-400">Commission: 5% on every deposit</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            readOnly
            value={referralUrl}
            className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs sm:text-sm font-mono text-zinc-200 select-all"
          />
          <button
            onClick={handleCopy}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-600/25 shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Link!' : 'Copy Link'}</span>
          </button>
        </div>
      </div>

      {/* Referral Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>Referred Users</span>
            <Users className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-white font-heading">
            {referralStats.totalReferred}
          </div>
          <div className="text-[11px] text-zinc-500">Registered with your code</div>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>Active Depositors</span>
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-heading">
            {referralStats.activeDepositors}
          </div>
          <div className="text-[11px] text-zinc-500">Funded their wallets</div>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>Commission Rate</span>
            <TrendingUp className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-400 font-heading">
            {referralStats.commissionRate}
          </div>
          <div className="text-[11px] text-zinc-500">Lifetime on deposits</div>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-zinc-400 text-xs">
            <span>Total Earned</span>
            <DollarSign className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400 font-heading">
            {formatCurrency(referralStats.totalCommissionUSD, currency)}
          </div>
          <div className="text-[11px] text-emerald-400 font-semibold">Credited to Balance</div>
        </div>
      </div>

      {/* How it Works */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="text-lg font-bold text-white font-heading">How Refer & Earn Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 font-black flex items-center justify-center text-sm font-heading">
              1
            </div>
            <h3 className="text-sm font-bold text-white">Share Your Link</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Copy your personal referral link and share it on your social channels, blogs, or directly with clients.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 font-black flex items-center justify-center text-sm font-heading">
              2
            </div>
            <h3 className="text-sm font-bold text-white">They Register & Add Funds</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              When they sign up and deposit money using any payment method, our system attributes the transaction to you.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950/80 border border-zinc-800/80 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 font-black flex items-center justify-center text-sm font-heading">
              3
            </div>
            <h3 className="text-sm font-bold text-white">Get Instant 5% Bonus</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              5% of their deposit amount is credited directly to your RDX wallet balance to use for any SMM services.
            </p>
          </div>
        </div>
      </div>

      {/* Referral History Table */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white font-heading">Referral Earnings Ledger</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950 text-zinc-400 uppercase text-[10px] border-b border-zinc-800">
              <tr>
                <th className="p-3">Ref ID</th>
                <th className="p-3">User</th>
                <th className="p-3">Deposit Amount</th>
                <th className="p-3">Your Commission (5%)</th>
                <th className="p-3">Date</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {referralLogs.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-900/50 text-zinc-300">
                  <td className="p-3 font-mono font-bold text-white">{log.id}</td>
                  <td className="p-3 font-mono text-zinc-400">{log.user}</td>
                  <td className="p-3 font-semibold">{formatCurrency(log.depositAmount, currency)}</td>
                  <td className="p-3 font-bold text-emerald-400">+{formatCurrency(log.commissionEarned, currency)}</td>
                  <td className="p-3 text-zinc-500">{log.date}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
