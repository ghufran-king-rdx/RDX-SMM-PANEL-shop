import React, { useState, useEffect } from 'react';
import {
  Settings,
  Save,
  Shield,
  CheckCircle,
  AlertCircle,
  Lock,
  Globe,
  Sliders,
  DollarSign,
  AlertTriangle,
} from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { GeneralSettingsConfig } from '../../types';

export const AdminSettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<GeneralSettingsConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await adminApiClient.getSettings();
      if (res.success && res.settings) {
        setSettings(res.settings);
      }
    } catch (err) {
      console.error('Error fetching settings:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setIsSaving(true);
    try {
      const res = await adminApiClient.updateSettings(settings);
      if (res.success) {
        showToast('success', 'General system settings saved successfully.');
      } else {
        showToast('error', res.message || 'Failed to save settings.');
      }
    } catch (err) {
      showToast('error', 'Error updating system settings.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Platform Operations & Settings"
      subtitle="Configure platform operational controls, multi-currency exchange rates, maintenance switches, and security policies."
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

      {loading || !settings ? (
        <div className="py-12 text-center text-zinc-500">
          <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          Loading platform settings...
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          {/* Operational Toggles */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-rose-400" />
              Platform Controls & Registration
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-zinc-950 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Public Registration</div>
                  <div className="text-[11px] text-zinc-400">Allow new customers to register</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.allowRegistration}
                  onChange={(e) => setSettings({ ...settings, allowRegistration: e.target.checked })}
                  className="rounded text-rose-600 focus:ring-rose-500"
                />
              </div>

              <div className="p-4 bg-zinc-950 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Maintenance Mode</div>
                  <div className="text-[11px] text-zinc-400">Temporarily restrict customer orders</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                  className="rounded text-rose-600 focus:ring-rose-500"
                />
              </div>

              <div className="p-4 bg-zinc-950 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Force Email Verification</div>
                  <div className="text-[11px] text-zinc-400">Require email code on signup</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.requireEmailVerification}
                  onChange={(e) => setSettings({ ...settings, requireEmailVerification: e.target.checked })}
                  className="rounded text-rose-600 focus:ring-rose-500"
                />
              </div>
            </div>

            {settings.maintenanceMode && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                <label className="block text-xs font-semibold text-amber-300 mb-1">
                  Customer Maintenance Notice
                </label>
                <input
                  type="text"
                  value={settings.maintenanceNotice || ''}
                  onChange={(e) => setSettings({ ...settings, maintenanceNotice: e.target.value })}
                  placeholder="System undergoing scheduled server optimization. Back shortly!"
                  className="w-full px-3 py-1.5 bg-zinc-950 border border-white/10 rounded-lg text-white text-xs"
                />
              </div>
            )}
          </div>

          {/* Currencies & Pricing Configuration */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              Currency & Threshold Rules
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Base System Currency
                </label>
                <input
                  type="text"
                  value={settings.defaultCurrency}
                  onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value })}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono uppercase focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  PKR Exchange Rate (1 USD =)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={settings.currencyRatePkr || 280}
                  onChange={(e) =>
                    setSettings({ ...settings, currencyRatePkr: parseFloat(e.target.value) || 280 })
                  }
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Minimum Wallet Deposit ($)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={settings.minDepositAmount}
                  onChange={(e) =>
                    setSettings({ ...settings, minDepositAmount: parseFloat(e.target.value) || 1 })
                  }
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  required
                />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-purple-400" />
              Administrative Contact Coordinates
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Customer Support Email
                </label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Customer Support Phone / Helpline
                </label>
                <input
                  type="text"
                  value={settings.supportPhone || ''}
                  onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/30 flex items-center gap-2 transition disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Applying Settings...' : 'Save Operations Settings'}
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  );
};
