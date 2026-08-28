import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/format';
import { Transaction } from '../types';
import {
  History,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
  Download,
  CheckCircle2,
} from 'lucide-react';

export const TransactionsPage: React.FC = () => {
  const { transactions, currency, navigateTo } = useApp();

  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTransactions = transactions.filter((txn) => {
    const matchesType = filterType === 'all' || txn.type === filterType;
    const matchesSearch =
      txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (txn.paymentMethod && txn.paymentMethod.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const exportCSV = () => {
    const headers = 'ID,Date,Type,Description,Amount,Method,Status\n';
    const rows = filteredTransactions
      .map(
        (t) =>
          `"${t.id}","${t.createdAt}","${t.type}","${t.description}","${t.amount}","${
            t.paymentMethod || ''
          }","${t.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `RDX_Transactions_${new Date().toISOString().slice(0, 10)}.csv`);
    a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
            Financial Ledger
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Transaction History
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Complete records of all wallet deposits, order debits, refill refunds, and promotional bonuses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportCSV}
            className="py-2 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs text-neutral-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => navigateTo('add_funds')}
            className="py-2 px-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-colors cursor-pointer"
          >
            + Add Funds
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by transaction ID, method, or note..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500"
          />
        </div>

        <div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500 cursor-pointer"
          >
            <option value="all">All Transaction Types</option>
            <option value="deposit">Deposits Only (+)</option>
            <option value="order_charge">Order Charges (-)</option>
            <option value="refund">Refunds (+)</option>
            <option value="bonus">Bonuses (+)</option>
          </select>
        </div>
      </div>

      {/* Transactions Table */}
      {filteredTransactions.length === 0 ? (
        <div className="p-12 text-center rounded-2xl glass-panel border border-neutral-800 space-y-3">
          <History className="w-8 h-8 text-neutral-500 mx-auto" />
          <h3 className="text-sm font-bold text-white">No Transactions Found</h3>
          <p className="text-xs text-neutral-400">
            No entries match your selected criteria.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl glass-panel border border-neutral-800 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-900/80 text-neutral-400 uppercase text-[10px] font-bold tracking-wider border-b border-neutral-800">
                <tr>
                  <th className="py-3.5 px-4">Transaction ID & Date</th>
                  <th className="py-3.5 px-4">Description & Method</th>
                  <th className="py-3.5 px-4 text-center">Type</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                  <th className="py-3.5 px-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {filteredTransactions.map((txn) => {
                  const isCredit = txn.amount > 0;
                  return (
                    <tr key={txn.id} className="hover:bg-neutral-900/40 transition-colors">
                      {/* ID & Date */}
                      <td className="py-4 px-4 space-y-0.5">
                        <div className="font-mono font-bold text-white text-xs">#{txn.id}</div>
                        <div className="text-[10px] text-neutral-500">{formatDate(txn.createdAt)}</div>
                      </td>

                      {/* Description & Method */}
                      <td className="py-4 px-4 space-y-0.5 max-w-sm">
                        <div className="text-white font-medium">{txn.description}</div>
                        {txn.paymentMethod && (
                          <div className="text-[10px] text-neutral-400 font-mono">
                            Gateway: {txn.paymentMethod}
                          </div>
                        )}
                      </td>

                      {/* Type */}
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-block text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                            txn.type === 'deposit'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                              : txn.type === 'bonus'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                              : txn.type === 'refund'
                              ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                              : 'bg-neutral-800 text-neutral-400'
                          }`}
                        >
                          {txn.type.replace('_', ' ')}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Success</span>
                        </span>
                      </td>

                      {/* Amount */}
                      <td
                        className={`py-4 px-4 text-right font-mono font-bold text-sm ${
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
  );
};
