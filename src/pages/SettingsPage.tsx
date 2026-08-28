import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { Currency } from '../types';
import {
  Settings,
  Lock,
  Globe,
  Bell,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { currency, setCurrency, showToast } = useApp();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChangingPass, setIsChangingPass] = useState(false);

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [whatsappNotifications, setWhatsappNotifications] = useState(true);
  const [newsletter, setNewsletter] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      showToast('Validation Error', 'Please fill in all password fields.', 'error');
      return;
    }

    if (newPassword.length < 6) {
      showToast('Weak Password', 'New password must be at least 6 characters.', 'error');
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast('Mismatch', 'New passwords do not match.', 'error');
      return;
    }

    setIsChangingPass(true);
    try {
      const res = await apiClient.changePassword(currentPassword, newPassword);
      if (res.success) {
        showToast('Password Changed', 'Your account password was updated successfully.', 'success');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        showToast('Error', res.message || 'Could not change password.', 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message || 'Failed to update password.', 'error');
    } finally {
      setIsChangingPass(false);
    }
  };

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Preferences Saved', 'Notification and currency preferences updated.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6">
        <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
          Preferences & Security
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
          Account Settings
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Configure your platform currency, password credentials, and order notification alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Change Password Card */}
        <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-neutral-800 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-neutral-800 pb-3">
            <Lock className="w-4 h-4 text-rose-400" />
            <h2 className="text-sm font-bold text-white font-heading">Change Password</h2>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="font-bold text-neutral-300 block mb-1">Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="font-bold text-neutral-300 block mb-1">New Password</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="font-bold text-neutral-300 block mb-1">Confirm New Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <button
              id="btn-update-password"
              type="submit"
              disabled={isChangingPass}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition-all shadow-md shadow-rose-600/20 cursor-pointer disabled:opacity-50 mt-2"
            >
              {isChangingPass ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        {/* Currency & Regional Preferences */}
        <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-neutral-800 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-neutral-800 pb-3">
            <Globe className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-bold text-white font-heading">Regional & Currency</h2>
          </div>

          <form onSubmit={handleSavePreferences} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-neutral-300 block mb-1.5">
                Display Currency
              </label>
              <select
                id="select-settings-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="USD">USD — US Dollar ($)</option>
                <option value="PKR">PKR — Pakistani Rupee (Rs)</option>
                <option value="EUR">EUR — Euro (€)</option>
                <option value="GBP">GBP — British Pound (£)</option>
                <option value="INR">INR — Indian Rupee (₹)</option>
                <option value="AED">AED — UAE Dirham (AED)</option>
              </select>
              <p className="text-[10px] text-neutral-500 mt-1">
                Prices and rates across the store adapt dynamically to your selected currency.
              </p>
            </div>

            <div>
              <label className="font-bold text-neutral-300 block mb-1.5">Timezone</label>
              <select
                defaultValue="UTC+5"
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="UTC+5">UTC+05:00 (Pakistan Standard Time / Karachi)</option>
                <option value="UTC+0">UTC+00:00 (Greenwich Mean Time / London)</option>
                <option value="UTC-5">UTC-05:00 (Eastern Standard Time / New York)</option>
                <option value="UTC+4">UTC+04:00 (Gulf Standard Time / Dubai)</option>
              </select>
            </div>

            {/* Notification Toggles */}
            <div className="pt-3 border-t border-neutral-800 space-y-3">
              <label className="font-bold text-neutral-300 block">Notification Alerts</label>

              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-white block">Email Order Updates</span>
                  <span className="text-[10px] text-neutral-400">Receive receipt & status emails</span>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="w-4 h-4 rounded accent-rose-600 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-white block">WhatsApp Status Alerts</span>
                  <span className="text-[10px] text-neutral-400">Receive order completion alerts on phone</span>
                </div>
                <input
                  type="checkbox"
                  checked={whatsappNotifications}
                  onChange={(e) => setWhatsappNotifications(e.target.checked)}
                  className="w-4 h-4 rounded accent-rose-600 cursor-pointer"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-bold transition-colors cursor-pointer mt-2"
            >
              Save Preferences
            </button>
          </form>
        </div>
      </div>

      {/* Security Sessions */}
      <div className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <h3 className="text-sm font-bold text-white font-heading">Active Login Sessions</h3>
          </div>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
            Current Device Active
          </span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800">
          <div className="flex items-center gap-3">
            <Smartphone className="w-4 h-4 text-neutral-400" />
            <div>
              <span className="font-bold text-white block">Current Web Browser Session</span>
              <span className="text-[10px] text-neutral-500">IP: 192.168.1.1 • Last Active: Just Now</span>
            </div>
          </div>
          <span className="text-emerald-400 font-bold font-mono text-[11px]">Online</span>
        </div>
      </div>
    </div>
  );
};
