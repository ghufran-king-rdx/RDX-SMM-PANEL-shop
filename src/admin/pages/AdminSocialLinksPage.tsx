import React, { useState, useEffect } from 'react';
import { Share2, Save, ExternalLink, CheckCircle, AlertCircle, MessageCircle, Youtube, Instagram, Facebook, Send } from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { SocialLinksConfig } from '../../types';

export const AdminSocialLinksPage: React.FC = () => {
  const [socialConfig, setSocialConfig] = useState<SocialLinksConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetchSocialLinks();
  }, []);

  const fetchSocialLinks = async () => {
    setLoading(true);
    try {
      const res = await adminApiClient.getSocialLinks();
      if (res.success && res.socialConfig) {
        setSocialConfig(res.socialConfig);
      }
    } catch (err) {
      console.error('Error fetching social links:', err);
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
    if (!socialConfig) return;
    setIsSaving(true);
    try {
      const res = await adminApiClient.updateSocialLinks(socialConfig);
      if (res.success) {
        showToast('success', 'Social links configuration saved.');
      } else {
        showToast('error', res.message || 'Failed to save links.');
      }
    } catch (err) {
      showToast('error', 'Error updating social links.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Social Links & Community Channels"
      subtitle="Manage official WhatsApp contact buttons, WhatsApp Channels, Groups, YouTube, and official community media handles."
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

      {loading || !socialConfig ? (
        <div className="py-12 text-center text-zinc-500">
          <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          Loading social channels...
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          {/* WhatsApp Direct & Groups */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              WhatsApp & Pakistan Support Channels
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  WhatsApp Direct Number
                </label>
                <input
                  type="text"
                  value={socialConfig.whatsappNumber || ''}
                  onChange={(e) => setSocialConfig({ ...socialConfig, whatsappNumber: e.target.value })}
                  placeholder="+92 311 3106280"
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  WhatsApp Default Pre-filled Message
                </label>
                <input
                  type="text"
                  value={socialConfig.whatsappDefaultMessage || ''}
                  onChange={(e) => setSocialConfig({ ...socialConfig, whatsappDefaultMessage: e.target.value })}
                  placeholder="Hello RDX SMM Panel support, I need assistance..."
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Official WhatsApp Channel URL
                </label>
                <input
                  type="url"
                  value={socialConfig.whatsappChannelUrl || ''}
                  onChange={(e) => setSocialConfig({ ...socialConfig, whatsappChannelUrl: e.target.value })}
                  placeholder="https://whatsapp.com/channel/..."
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Official WhatsApp VIP Group URL
                </label>
                <input
                  type="url"
                  value={socialConfig.whatsappGroupUrl || ''}
                  onChange={(e) => setSocialConfig({ ...socialConfig, whatsappGroupUrl: e.target.value })}
                  placeholder="https://chat.whatsapp.com/..."
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>
            </div>
          </div>

          {/* Social Platforms */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Share2 className="w-4 h-4 text-rose-400" />
              Social Media Handles & Portals
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  YouTube Channel URL
                </label>
                <input
                  type="url"
                  value={socialConfig.youtubeUrl || ''}
                  onChange={(e) => setSocialConfig({ ...socialConfig, youtubeUrl: e.target.value })}
                  placeholder="https://youtube.com/@rdxsmm"
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Instagram Profile URL
                </label>
                <input
                  type="url"
                  value={socialConfig.instagramUrl || ''}
                  onChange={(e) => setSocialConfig({ ...socialConfig, instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/rdxsmm"
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Telegram Channel / Group URL
                </label>
                <input
                  type="url"
                  value={socialConfig.telegramUrl || ''}
                  onChange={(e) => setSocialConfig({ ...socialConfig, telegramUrl: e.target.value })}
                  placeholder="https://t.me/rdxsmmofficial"
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Facebook Page URL
                </label>
                <input
                  type="url"
                  value={socialConfig.facebookUrl || ''}
                  onChange={(e) => setSocialConfig({ ...socialConfig, facebookUrl: e.target.value })}
                  placeholder="https://facebook.com/rdxsmm"
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/30 flex items-center gap-2 transition disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving Channels...' : 'Save Social Channels'}
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  );
};
