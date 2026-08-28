import React from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/format';
import {
  Wallet,
  PlusCircle,
  TrendingUp,
  History,
  ShieldCheck,
  CreditCard,
  Coins,
  ArrowUpRight,
  ArrowDownLeft,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

export const WalletPage: React.FC = () => {
  const { user, currency, navigateTo, transactions, setIsAddFundsModalOpen } = useApp();

  const userBalance = user?.balance || 0;
  const totalSpent = user?.totalSpent || 0;
  const totalOrders = user?.totalOrders || 0;

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
        <div>
          <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
            Customer Financials
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            My Wallet & Funds
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Manage your customer wallet balance, deposit via automated gateways, and view transaction records.
          </p>
        </div>

        <button
          id="btn-wallet-add-funds"
          onClick={() => navigateTo('add_funds')}
          className="py-3 px-5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-rose-600/25 transition-all cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Funds to Wallet</span>
        </button>
      </div>

      {/* Balance & Statistics Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Main Balance Card */}
        <div className="p-6 rounded-2xl glass-card border border-neutral-800 space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-400">Current Available Balance</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
            {formatCurrency(userBalance, currency)}
          </div>
          <div className="pt-2 flex items-center gap-2 text-xs">
            <button
              onClick={() => setIsAddFundsModalOpen(true)}
              className="text-emerald-400 font-bold hover:underline"
            >
              + Quick Top-Up
            </button>
            <span className="text-neutral-600">•</span>
            <button onClick={() => navigateTo('transactions')} className="text-neutral-400 hover:underline">
              View Ledger
            </button>
          </div>
        </div>

        {/* Total Spent */}
        <div className="p-6 rounded-2xl glass-card border border-neutral-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-400">Total Spent on Services</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
            {formatCurrency(totalSpent, currency)}
          </div>
          <p className="text-[11px] text-neutral-500">Across all completed orders</p>
        </div>

        {/* Total Orders Placed */}
        <div className="p-6 rounded-2xl glass-card border border-neutral-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-400">Orders Dispatched</span>
            <div className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
            {totalOrders}
          </div>
          <p className="text-[11px] text-neutral-500">Active and archived customer orders</p>
        </div>
      </div>

      {/* Payment Methods Supported */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-white font-heading uppercase tracking-wider">
          Available Deposit Gateways
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl glass-panel border border-neutral-800 space-y-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <CreditCard className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Credit & Debit Cards</h4>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Visa, Mastercard, American Express with instant balance credit.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-neutral-800 space-y-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Coins className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Cryptocurrency (USDT/BTC)</h4>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              USDT TRC20, Bitcoin, Ethereum. Automatic +5% deposit bonus.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-neutral-800 space-y-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">
              PK
            </div>
            <h4 className="text-xs font-bold text-white">JazzCash / EasyPaisa</h4>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Direct mobile payment accounts in Pakistan with manual receipt slip verification.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-neutral-800 space-y-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Bank Wire & IBAN</h4>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Local and international business wire transfers for high-volume customers.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Transactions List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white font-heading uppercase tracking-wider">
            Recent Ledger Activity
          </h2>
          <button
            onClick={() => navigateTo('transactions')}
            className="text-xs text-rose-400 hover:underline font-semibold"
          >
            View Full History →
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="p-8 text-center rounded-2xl glass-panel border border-neutral-800 text-xs text-neutral-400">
            No transactions found.
          </div>
        ) : (
          <div className="rounded-2xl glass-panel border border-neutral-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-900 text-neutral-400 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-800">
                  <tr>
                    <th className="py-3 px-4">Transaction ID & Date</th>
                    <th className="py-3 px-4">Description</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60">
                  {recentTransactions.map((txn) => {
                    const isCredit = txn.amount > 0;
                    return (
                      <tr key={txn.id} className="hover:bg-neutral-900/40 transition-colors">
                        <td className="py-3.5 px-4 space-y-0.5">
                          <div className="font-mono font-bold text-white">{txn.id}</div>
                          <div className="text-[10px] text-neutral-500">{formatDate(txn.createdAt)}</div>
                        </td>

                        <td className="py-3.5 px-4 text-neutral-200">
                          <div>{txn.description}</div>
                          {txn.paymentMethod && (
                            <span className="text-[10px] text-neutral-500 font-mono">
                              via {txn.paymentMethod}
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                              txn.type === 'deposit'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                : txn.type === 'bonus'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                                : txn.type === 'refund'
                                ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                                : 'bg-neutral-800 text-neutral-300'
                            }`}
                          >
                            {txn.type.replace('_', ' ')}
                          </span>
                        </td>

                        <td
                          className={`py-3.5 px-4 text-right font-mono font-bold ${
                            isCredit ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {isCredit ? '+' : ''}
                          {formatCurrency(txn.amount, currency)}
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
    </div>
  );
};
