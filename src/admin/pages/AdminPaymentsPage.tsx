import React, { useState, useEffect } from 'react';
import { CreditCard, Edit, CheckCircle, AlertCircle, Power, DollarSign, X, Shield } from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { PaymentGatewayOption } from '../../types';

export const AdminPaymentsPage: React.FC = () => {
  const [gateways, setGateways] = useState<PaymentGatewayOption[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [editingGateway, setEditingGateway] = useState<PaymentGatewayOption | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetchGateways();
  }, []);

  const fetchGateways = async () => {
    setLoading(true);
    try {
      const res = await adminApiClient.getPaymentGateways();
      if (res.success && res.gateways) {
        setGateways(res.gateways);
      }
    } catch (err) {
      console.error('Error fetching gateways:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleToggle = async (g: PaymentGatewayOption) => {
    try {
      const res = await adminApiClient.updatePaymentGateway(g.id, { enabled: !g.enabled });
      if (res.success) {
        showToast('success', `${g.name} is now ${!g.enabled ? 'Enabled' : 'Disabled'}.`);
        fetchGateways();
      }
    } catch (err) {
      showToast('error', 'Error toggling gateway.');
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGateway) return;
    try {
      const res = await adminApiClient.updatePaymentGateway(editingGateway.id, editingGateway);
      if (res.success) {
        showToast('success', 'Payment gateway settings updated.');
        setEditingGateway(null);
        fetchGateways();
      } else {
        showToast('error', res.message || 'Failed to update gateway.');
      }
    } catch (err) {
      showToast('error', 'Error updating gateway.');
    }
  };

  return (
    <AdminLayout
      title="Payment Gateway Settings"
      subtitle="Configure deposit methods (JazzCash, EasyPaisa, Binance USDT, Cards, Bank Wire), transaction fees, and deposit bonuses."
    >
      {/* Toast */}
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

      {/* Gateway Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-full py-12 text-center text-zinc-500">
            <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            Loading gateways...
          </div>
        ) : (
          gateways.map((g) => (
            <div
              key={g.id}
              className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                g.enabled
                  ? 'bg-zinc-900/80 border-white/10'
                  : 'bg-zinc-950/60 border-white/5 opacity-70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 uppercase border border-white/5">
                    {g.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        g.enabled
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {g.enabled ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white mb-2">{g.name}</h3>

                <div className="grid grid-cols-3 gap-2 p-3 bg-zinc-950 rounded-xl border border-white/5 text-xs font-mono mb-3">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase">Min / Max</span>
                    <span className="text-zinc-200">
                      ${g.minAmount} - ${g.maxAmount}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase">Gateway Fee</span>
                    <span className="text-zinc-200">{g.feePercent}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase">Bonus</span>
                    <span className="text-emerald-400">+{g.bonusPercent}%</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-2">{g.instructions}</p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-white/5 mt-4">
                <button
                  onClick={() => handleToggle(g)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                    g.enabled
                      ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300'
                      : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300'
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  {g.enabled ? 'Disable' : 'Enable'}
                </button>

                <button
                  onClick={() => setEditingGateway(g)}
                  className="px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <Edit className="w-3.5 h-3.5" />
                  Configure
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Gateway Modal */}
      {editingGateway && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Configure {editingGateway.name}</h3>
                  <p className="text-xs text-zinc-400">Set limits, fees, bonuses, and customer instructions</p>
                </div>
              </div>
              <button
                onClick={() => setEditingGateway(null)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Display Title
                </label>
                <input
                  type="text"
                  value={editingGateway.name}
                  onChange={(e) => setEditingGateway({ ...editingGateway, name: e.target.value })}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Min Deposit ($)
                  </label>
                  <input
                    type="number"
                    value={editingGateway.minAmount}
                    onChange={(e) =>
                      setEditingGateway({ ...editingGateway, minAmount: parseFloat(e.target.value) || 1 })
                    }
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Max Deposit ($)
                  </label>
                  <input
                    type="number"
                    value={editingGateway.maxAmount}
                    onChange={(e) =>
                      setEditingGateway({ ...editingGateway, maxAmount: parseFloat(e.target.value) || 1000 })
                    }
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Gateway Fee (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={editingGateway.feePercent}
                    onChange={(e) =>
                      setEditingGateway({ ...editingGateway, feePercent: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Deposit Bonus (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={editingGateway.bonusPercent}
                    onChange={(e) =>
                      setEditingGateway({ ...editingGateway, bonusPercent: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Customer Deposit Instructions & Account Details
                </label>
                <textarea
                  value={editingGateway.instructions}
                  onChange={(e) => setEditingGateway({ ...editingGateway, instructions: e.target.value })}
                  rows={3}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingGateway(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30 transition"
                >
                  Save Gateway
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
