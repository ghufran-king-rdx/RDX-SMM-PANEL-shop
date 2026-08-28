import React, { useState, useEffect } from 'react';
import {
  Wallet,
  DollarSign,
  Search,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  User,
  ShieldCheck,
} from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { Transaction, User as UserType } from '../../types';

export const AdminWalletsPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Quick Adjustment Form state
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [adjustAmount, setAdjustAmount] = useState<string>('');
  const [adjustReason, setAdjustReason] = useState<string>('');
  const [isAdjusting, setIsAdjusting] = useState<boolean>(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [txRes, usersRes] = await Promise.all([
        adminApiClient.getTransactions(),
        adminApiClient.getUsers(),
      ]);
      if (txRes.success && txRes.transactions) setTransactions(txRes.transactions);
      if (usersRes.success && usersRes.users) {
        setUsers(usersRes.users);
        if (usersRes.users.length > 0 && !selectedUserId) {
          setSelectedUserId(usersRes.users[0].id);
        }
      }
    } catch (err) {
      console.error('Error loading wallets data:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleAdjustSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId) {
      showToast('error', 'Please select a customer.');
      return;
    }
    const amountNum = parseFloat(adjustAmount);
    if (isNaN(amountNum) || amountNum === 0) {
      showToast('error', 'Please enter a valid non-zero adjustment amount.');
      return;
    }
    if (!adjustReason.trim()) {
      showToast('error', 'Please provide an adjustment reason.');
      return;
    }

    setIsAdjusting(true);
    try {
      const res = await adminApiClient.adjustWallet({
        userId: selectedUserId,
        amount: amountNum,
        reason: adjustReason.trim(),
      });

      if (res.success) {
        showToast('success', res.message || 'Balance adjusted successfully.');
        setAdjustAmount('');
        setAdjustReason('');
        fetchData();
      } else {
        showToast('error', res.message || 'Adjustment failed.');
      }
    } catch (err) {
      showToast('error', 'Error executing adjustment.');
    } finally {
      setIsAdjusting(false);
    }
  };

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.referenceId && t.referenceId.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const totalDeposits = transactions
    .filter((t) => t.type === 'deposit' && t.status === 'completed')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalUserBalance = users.reduce((acc, curr) => acc + (curr.balance || 0), 0);

  return (
    <AdminLayout
      title="Wallets & Financial Ledger"
      subtitle="Audit all deposit transactions, manual balance credits, order debits, and customer wallet balances."
    >
      {/* Toast Notification */}
      {notification && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 text-xs font-medium border ${
            notification.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          {notification.type === 'success' ? (
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-white/10">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
            Total Customer Balances
          </span>
          <div className="text-2xl sm:text-3xl font-heading font-black text-white font-mono">
            ${totalUserBalance.toFixed(2)} USD
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">Sum of active wallet liabilities</p>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-white/10">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
            Gross Deposited Volume
          </span>
          <div className="text-2xl sm:text-3xl font-heading font-black text-emerald-400 font-mono">
            ${totalDeposits.toFixed(2)} USD
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">Total lifetime gateway inflows</p>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-white/10">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
            Ledger Transactions
          </span>
          <div className="text-2xl sm:text-3xl font-heading font-black text-rose-400 font-mono">
            {transactions.length}
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">Immutable double-entry log items</p>
        </div>
      </div>

      {/* Manual Balance Adjustment Card */}
      <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Manual Wallet Adjustment Station</h3>
            <p className="text-xs text-zinc-400">
              Directly credit or debit a customer account. Automatically creates an audit trail.
            </p>
          </div>
        </div>

        <form onSubmit={handleAdjustSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
              Select Customer
            </label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} (${(u.balance || 0).toFixed(2)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
              Amount ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={adjustAmount}
              onChange={(e) => setAdjustAmount(e.target.value)}
              placeholder="+25.00 or -10.00"
              required
              className="w-full px-3 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
              Reason / Reference
            </label>
            <input
              type="text"
              value={adjustReason}
              onChange={(e) => setAdjustReason(e.target.value)}
              placeholder="e.g. JazzCash manual TID #98124"
              required
              className="w-full px-3 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={isAdjusting}
              className="w-full py-2 px-4 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/30 transition disabled:opacity-50 cursor-pointer"
            >
              {isAdjusting ? 'Processing...' : 'Execute Adjustment'}
            </button>
          </div>
        </form>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by ID, user, description..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          >
            <option value="all">All Types ({transactions.length})</option>
            <option value="deposit">Deposits</option>
            <option value="order_payment">Order Payments</option>
            <option value="adjustment">Adjustments</option>
            <option value="refund">Refunds</option>
          </select>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="rounded-2xl bg-zinc-900/80 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 border-b border-white/10 text-zinc-400 uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="px-4 py-3.5">ID / Date</th>
                <th className="px-4 py-3.5">User</th>
                <th className="px-4 py-3.5">Type</th>
                <th className="px-4 py-3.5">Amount</th>
                <th className="px-4 py-3.5">Balance After</th>
                <th className="px-4 py-3.5">Description / Ref</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                    <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading financial records...
                  </td>
                </tr>
              ) : filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                    No transactions matching criteria.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((t) => {
                  const isPositive = t.amount >= 0;
                  return (
                    <tr key={t.id} className="hover:bg-zinc-800/30 transition">
                      <td className="px-4 py-3.5 font-mono">
                        <div className="font-bold text-white">{t.id}</div>
                        <div className="text-[10px] text-zinc-500">
                          {new Date(t.createdAt).toLocaleString()}
                        </div>
                      </td>

                      <td className="px-4 py-3.5 font-mono text-zinc-300">
                        {t.userId}
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            t.type === 'deposit'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : t.type === 'adjustment'
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                              : t.type === 'refund'
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                              : 'bg-zinc-800 text-zinc-400 border border-white/5'
                          }`}
                        >
                          {t.type}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 font-mono font-bold">
                        <span className={isPositive ? 'text-emerald-400' : 'text-rose-400'}>
                          {isPositive ? `+$${t.amount.toFixed(2)}` : `-$${Math.abs(t.amount).toFixed(2)}`}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 font-mono text-zinc-400">
                        ${t.balanceAfter?.toFixed(2) ?? '—'}
                      </td>

                      <td className="px-4 py-3.5 text-zinc-300 max-w-sm">
                        <div>{t.description}</div>
                        {t.referenceId && (
                          <div className="text-[10px] text-zinc-500 font-mono">Ref: {t.referenceId}</div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};
