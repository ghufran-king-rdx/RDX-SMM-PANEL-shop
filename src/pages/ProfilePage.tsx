import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { formatCurrency, formatDate } from '../utils/format';
import {
  User,
  Mail,
  Phone,
  Key,
  Shield,
  Copy,
  RefreshCw,
  Wallet,
  ShoppingBag,
  HeadphonesIcon,
  CheckCircle2,
  Calendar,
  Sparkles,
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, setUser, currency, showToast, refreshData, navigateTo } = useApp();

  const [isRegeneratingKey, setIsRegeneratingKey] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isUpdating, setIsUpdating] = useState(false);

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copied to Clipboard', `${label} copied successfully.`, 'info');
  };

  const handleRegenerateKey = async () => {
    if (!window.confirm('Are you sure you want to regenerate your Customer API Key? Any existing API integrations will need to be updated.')) {
      return;
    }

    setIsRegeneratingKey(true);
    try {
      const res = await apiClient.regenerateApiKey();
      if (res.success && res.apiKey && user) {
        setUser({ ...user, apiKey: res.apiKey });
        showToast('API Key Regenerated', 'Your new customer API key is active.', 'success');
      } else {
        showToast('Error', res.message || 'Could not regenerate key.', 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message, 'error');
    } finally {
      setIsRegeneratingKey(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      const res = await apiClient.updateProfile({ name, phone });
      if (res.success && res.user) {
        setUser(res.user);
        showToast('Profile Updated', 'Your profile details were saved.', 'success');
      }
    } catch (err: any) {
      showToast('Error', err.message || 'Failed to update profile.', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 flex items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
            Customer Account
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Profile & Account Overview
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Manage your personal credentials, contact info, and customer API access key.
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-600/10 border border-rose-500/30 flex items-center justify-center text-rose-400 font-bold font-heading">
            {user?.name.slice(0, 2).toUpperCase() || 'RD'}
          </div>
          <div className="text-xs">
            <span className="font-bold text-white block">{user?.name}</span>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
              {user?.tier || 'VIP Customer'}
            </span>
          </div>
        </div>
      </div>

      {/* Account Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl glass-card border border-neutral-800 space-y-2">
          <div className="text-[10px] text-neutral-400 uppercase font-bold">Wallet Balance</div>
          <div className="text-2xl font-extrabold text-white font-mono">
            {formatCurrency(user?.balance || 0, currency)}
          </div>
          <button
            onClick={() => navigateTo('add_funds')}
            className="text-xs text-rose-400 hover:underline font-bold"
          >
            + Top Up Wallet
          </button>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-neutral-800 space-y-2">
          <div className="text-[10px] text-neutral-400 uppercase font-bold">Total Orders</div>
          <div className="text-2xl font-extrabold text-white font-mono">
            {user?.totalOrders || 0}
          </div>
          <button
            onClick={() => navigateTo('my_orders')}
            className="text-xs text-neutral-400 hover:underline"
          >
            View Orders History →
          </button>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-neutral-800 space-y-2">
          <div className="text-[10px] text-neutral-400 uppercase font-bold">Member Since</div>
          <div className="text-sm font-bold text-white">
            {formatDate(user?.createdAt || new Date().toISOString())}
          </div>
          <p className="text-[10px] text-neutral-500">Verified Customer</p>
        </div>
      </div>

      {/* Profile Form */}
      <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-neutral-800 space-y-6">
        <h2 className="text-base font-bold text-white font-heading border-b border-neutral-800 pb-3">
          Personal Information
        </h2>

        <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-neutral-300 block mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="font-bold text-neutral-300 block mb-1.5">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 cursor-not-allowed font-mono"
              />
              <span className="text-[10px] text-neutral-500 mt-1 block">
                Email address is locked for security. Contact support to change.
              </span>
            </div>

            <div>
              <label className="font-bold text-neutral-300 block mb-1.5">Phone / WhatsApp Number</label>
              <input
                type="text"
                placeholder="+92 311 3106280"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-mono focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="font-bold text-neutral-300 block mb-1.5">Username</label>
              <input
                type="text"
                disabled
                value={user?.username || ''}
                className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 cursor-not-allowed font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isUpdating}
              className="py-2.5 px-5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition-all shadow-md shadow-rose-600/20 cursor-pointer disabled:opacity-50"
            >
              {isUpdating ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      </div>

      {/* Customer API Key Card */}
      <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-neutral-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
          <div>
            <h2 className="text-base font-bold text-white font-heading flex items-center gap-2">
              <Key className="w-4 h-4 text-rose-400" />
              <span>Customer API Access Key</span>
            </h2>
            <p className="text-xs text-neutral-400">
              Use this key to automate orders and balance lookups via standard SMM REST API protocols.
            </p>
          </div>

          <button
            onClick={handleRegenerateKey}
            disabled={isRegeneratingKey}
            className="py-2 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-bold text-neutral-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRegeneratingKey ? 'animate-spin' : ''}`} />
            <span>Regenerate Key</span>
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-3">
          <code className="text-xs font-mono text-emerald-400 truncate">
            {user?.apiKey || 'rdx_sk_demo_customer_key_98412'}
          </code>

          <button
            onClick={() => copyText(user?.apiKey || 'rdx_sk_demo_customer_key_98412', 'Customer API Key')}
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors shrink-0"
            title="Copy API Key"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[11px] text-neutral-500">
          Never share your API key publicly. Requests using this key will charge your customer wallet balance automatically.
        </p>
      </div>
    </div>
  );
};
