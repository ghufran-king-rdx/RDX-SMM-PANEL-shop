import React, { useState, useEffect } from 'react';
import { FileText, Save, Plus, Trash2, CheckCircle, AlertCircle, Sparkles, MessageSquare } from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { SiteContentConfig } from '../../types';

export const AdminContentPage: React.FC = () => {
  const [content, setContent] = useState<SiteContentConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    setLoading(true);
    try {
      const res = await adminApiClient.getContent();
      if (res.success && res.content) {
        setContent(res.content);
      }
    } catch (err) {
      console.error('Error loading content:', err);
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
    if (!content) return;
    setIsSaving(true);
    try {
      const res = await adminApiClient.updateContent(content);
      if (res.success) {
        showToast('success', 'Website content & FAQs updated successfully.');
      } else {
        showToast('error', res.message || 'Failed to save content.');
      }
    } catch (err) {
      showToast('error', 'Error updating website content.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddFaq = () => {
    if (!content) return;
    const updatedFaqs = [...(content.faqs || []), { question: 'New Question?', answer: 'Answer details here.' }];
    setContent({ ...content, faqs: updatedFaqs });
  };

  const handleRemoveFaq = (index: number) => {
    if (!content || !content.faqs) return;
    const updatedFaqs = content.faqs.filter((_, i) => i !== index);
    setContent({ ...content, faqs: updatedFaqs });
  };

  const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
    if (!content || !content.faqs) return;
    const updatedFaqs = [...content.faqs];
    updatedFaqs[index] = { ...updatedFaqs[index], [field]: value };
    setContent({ ...content, faqs: updatedFaqs });
  };

  return (
    <AdminLayout
      title="Content Management System (CMS)"
      subtitle="Customize customer-facing copywriting, hero headlines, broadcast announcement banners, and FAQ answers."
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

      {loading || !content ? (
        <div className="py-12 text-center text-zinc-500">
          <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          Loading content configuration...
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-6">
          {/* Announcement Banner */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Top Announcement Broadcast Banner
              </h3>
              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={content.announcementBanner?.enabled ?? true}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      announcementBanner: {
                        ...(content.announcementBanner || { type: 'info', text: '' }),
                        enabled: e.target.checked,
                      },
                    })
                  }
                  className="rounded text-rose-600 focus:ring-rose-500"
                />
                <span>Banner Visible</span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                Banner Broadcast Text
              </label>
              <input
                type="text"
                value={content.announcementBanner?.text || ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    announcementBanner: {
                      ...(content.announcementBanner || { enabled: true, type: 'info' }),
                      text: e.target.value,
                    },
                  })
                }
                className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
              />
            </div>
          </div>

          {/* Homepage Hero Section */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-rose-400" />
              Homepage Copywriting
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Site Name Branding
                </label>
                <input
                  type="text"
                  value={content.siteName}
                  onChange={(e) => setContent({ ...content, siteName: e.target.value })}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Brand Tagline
                </label>
                <input
                  type="text"
                  value={content.tagline || ''}
                  onChange={(e) => setContent({ ...content, tagline: e.target.value })}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                Hero Heading (H1)
              </label>
              <input
                type="text"
                value={content.heroHeading}
                onChange={(e) => setContent({ ...content, heroHeading: e.target.value })}
                className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                Hero Subheading Supporting Text
              </label>
              <textarea
                value={content.heroSubheading}
                onChange={(e) => setContent({ ...content, heroSubheading: e.target.value })}
                rows={2}
                className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                About Us Description
              </label>
              <textarea
                value={content.aboutText || ''}
                onChange={(e) => setContent({ ...content, aboutText: e.target.value })}
                rows={2}
                className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
              />
            </div>
          </div>

          {/* FAQ Manager */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-purple-400" />
                Frequently Asked Questions (FAQ) Manager
              </h3>
              <button
                type="button"
                onClick={handleAddFaq}
                className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                Add FAQ
              </button>
            </div>

            <div className="space-y-3">
              {content.faqs?.map((faq, index) => (
                <div key={index} className="p-4 bg-zinc-950 rounded-xl border border-white/5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                      placeholder="Question"
                      className="w-full px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-lg text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveFaq(index)}
                      className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg"
                      title="Remove Question"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea
                    value={faq.answer}
                    onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                    placeholder="Answer details..."
                    rows={2}
                    className="w-full px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-lg text-zinc-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/30 flex items-center gap-2 transition disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving Changes...' : 'Save All CMS Changes'}
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  );
};
