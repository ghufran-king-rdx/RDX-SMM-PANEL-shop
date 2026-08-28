import React, { useState, useEffect } from 'react';
import {
  Layers,
  Search,
  Plus,
  Edit,
  Trash2,
  Power,
  CheckCircle,
  AlertCircle,
  X,
  Sparkles,
  RefreshCw,
  Clock,
  Zap,
} from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { SmmService, ServiceCategory } from '../../types';

export const AdminServicesPage: React.FC = () => {
  const [services, setServices] = useState<SmmService[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Modals
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editingService, setEditingService] = useState<SmmService | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<SmmService>>({
    name: '',
    platform: 'instagram',
    category: 'Instagram Followers',
    rate: 0.85,
    min: 50,
    max: 100000,
    description: '',
    avgTime: '15 minutes',
    speed: '10,000 / Day',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [srvRes, catRes] = await Promise.all([
        adminApiClient.getServices(),
        adminApiClient.getCategories(),
      ]);
      if (srvRes.success && srvRes.services) setServices(srvRes.services);
      if (catRes.success && catRes.categories) setCategories(catRes.categories);
    } catch (err) {
      console.error('Error loading services:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const filteredServices = services.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toString().includes(searchTerm) ||
      s.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || s.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  const handleOpenAdd = () => {
    setEditingService(null);
    setFormData({
      name: '',
      platform: 'instagram',
      category: 'Instagram Followers',
      rate: 0.85,
      min: 50,
      max: 100000,
      description: 'High retention instant delivery service with automated refill warranty.',
      avgTime: '15 minutes',
      speed: '10,000 / Day',
      refill: true,
      refillDays: 30,
      cancelable: true,
      status: 'active',
    });
    setShowModal(true);
  };

  const handleOpenEdit = (s: SmmService) => {
    setEditingService(s);
    setFormData({ ...s });
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingService) {
        const res = await adminApiClient.updateService(editingService.id, formData);
        if (res.success) {
          showToast('success', `Service #${editingService.id} updated successfully.`);
          setShowModal(false);
          fetchData();
        } else {
          showToast('error', res.message || 'Failed to update service.');
        }
      } else {
        const res = await adminApiClient.createService(formData);
        if (res.success) {
          showToast('success', 'New service added successfully.');
          setShowModal(false);
          fetchData();
        } else {
          showToast('error', res.message || 'Failed to create service.');
        }
      }
    } catch (err) {
      showToast('error', 'Error saving service.');
    }
  };

  const handleToggle = async (s: SmmService) => {
    try {
      const res = await adminApiClient.toggleService(s.id);
      if (res.success) {
        showToast('success', res.message || 'Service status updated.');
        fetchData();
      }
    } catch (err) {
      showToast('error', 'Error toggling service.');
    }
  };

  const handleDelete = async (s: SmmService) => {
    if (!window.confirm(`Are you sure you want to permanently delete service #${s.id} (${s.name})?`)) return;
    try {
      const res = await adminApiClient.deleteService(s.id);
      if (res.success) {
        showToast('success', res.message || 'Service deleted.');
        fetchData();
      } else {
        showToast('error', res.message || 'Delete failed.');
      }
    } catch (err) {
      showToast('error', 'Error deleting service.');
    }
  };

  return (
    <AdminLayout
      title="Service Catalog & Pricing"
      subtitle="Configure SMM packages, reseller price per 1k, min/max limits, refill warranties, and delivery metrics."
      actions={
        <button
          onClick={handleOpenAdd}
          className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/20 flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          Add SMM Service
        </button>
      }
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

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by ID, name, category..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-medium text-zinc-400">Platform:</span>
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="px-3 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          >
            <option value="all">All Platforms ({services.length})</option>
            <option value="instagram">Instagram</option>
            <option value="tiktok">TikTok</option>
            <option value="youtube">YouTube</option>
            <option value="telegram">Telegram</option>
            <option value="facebook">Facebook</option>
            <option value="spotify">Spotify</option>
          </select>
        </div>
      </div>

      {/* Services Table */}
      <div className="rounded-2xl bg-zinc-900/80 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 border-b border-white/10 text-zinc-400 uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="px-4 py-3.5">ID</th>
                <th className="px-4 py-3.5">Service Details</th>
                <th className="px-4 py-3.5">Rate / 1k</th>
                <th className="px-4 py-3.5">Min / Max</th>
                <th className="px-4 py-3.5">Refill / Speed</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-zinc-500">
                    <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading service catalog...
                  </td>
                </tr>
              ) : filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-zinc-500">
                    No services found matching filters.
                  </td>
                </tr>
              ) : (
                filteredServices.map((s) => {
                  const isActive = s.status === 'active';
                  return (
                    <tr key={s.id} className="hover:bg-zinc-800/30 transition">
                      <td className="px-4 py-3.5 font-mono font-bold text-white">#{s.id}</td>

                      <td className="px-4 py-3.5 max-w-sm">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-300 uppercase border border-white/5">
                            {s.platform}
                          </span>
                          <span className="text-[11px] text-zinc-400">{s.category}</span>
                        </div>
                        <div className="font-semibold text-white truncate">{s.name}</div>
                      </td>

                      <td className="px-4 py-3.5 font-mono font-bold text-rose-400 text-sm">
                        ${s.rate.toFixed(3)}
                      </td>

                      <td className="px-4 py-3.5 font-mono text-zinc-300">
                        {s.min.toLocaleString()} — {s.max.toLocaleString()}
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5 text-[11px]">
                          {s.refill ? (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                              {s.refillDays ? `${s.refillDays}d Refill` : 'Refill'}
                            </span>
                          ) : (
                            <span className="text-zinc-500">No Refill</span>
                          )}
                        </div>
                        <div className="text-[10px] text-zinc-400 mt-0.5">{s.speed || s.avgTime}</div>
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            isActive
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-zinc-800 text-zinc-400 border border-white/5'
                          }`}
                        >
                          {isActive ? 'Active' : 'Disabled'}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right space-x-1.5">
                        <button
                          onClick={() => handleToggle(s)}
                          className={`p-1.5 rounded-lg transition ${
                            isActive
                              ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white'
                              : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300'
                          }`}
                          title={isActive ? 'Disable Service' : 'Enable Service'}
                        >
                          <Power className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(s)}
                          className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition"
                          title="Edit Service"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(s)}
                          className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 transition"
                          title="Delete Service"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Service Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {editingService ? `Edit Service #${editingService.id}` : 'Create SMM Service'}
                  </h3>
                  <p className="text-xs text-zinc-400">Configure package details & rate rules</p>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Service Title / Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Instagram Followers [Real & Active • Instant Start • 30D Refill]"
                  required
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Platform
                  </label>
                  <select
                    value={formData.platform}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  >
                    <option value="instagram">Instagram</option>
                    <option value="tiktok">TikTok</option>
                    <option value="youtube">YouTube</option>
                    <option value="telegram">Telegram</option>
                    <option value="facebook">Facebook</option>
                    <option value="spotify">Spotify</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Category Group
                  </label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g. Instagram Followers"
                    required
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Rate per 1k ($)
                  </label>
                  <input
                    type="number"
                    step="0.001"
                    value={formData.rate}
                    onChange={(e) => setFormData({ ...formData, rate: parseFloat(e.target.value) || 0 })}
                    placeholder="0.85"
                    required
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Min Quantity
                  </label>
                  <input
                    type="number"
                    value={formData.min}
                    onChange={(e) => setFormData({ ...formData, min: parseInt(e.target.value, 10) || 10 })}
                    placeholder="50"
                    required
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Max Quantity
                  </label>
                  <input
                    type="number"
                    value={formData.max}
                    onChange={(e) => setFormData({ ...formData, max: parseInt(e.target.value, 10) || 100000 })}
                    placeholder="100000"
                    required
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Speed Metric
                  </label>
                  <input
                    type="text"
                    value={formData.speed}
                    onChange={(e) => setFormData({ ...formData, speed: e.target.value })}
                    placeholder="e.g. 10,000 / Day"
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Average Start Time
                  </label>
                  <input
                    type="text"
                    value={formData.avgTime}
                    onChange={(e) => setFormData({ ...formData, avgTime: e.target.value })}
                    placeholder="e.g. 15 minutes"
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 p-3 bg-zinc-950 rounded-xl border border-white/5">
                <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.refill}
                    onChange={(e) => setFormData({ ...formData, refill: e.target.checked })}
                    className="rounded text-rose-600 focus:ring-rose-500"
                  />
                  <span>Refill Guarantee</span>
                </label>

                {formData.refill && (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      value={formData.refillDays || 30}
                      onChange={(e) => setFormData({ ...formData, refillDays: parseInt(e.target.value, 10) || 30 })}
                      className="w-16 px-2 py-1 bg-zinc-900 border border-white/10 rounded-lg text-white text-xs font-mono text-center"
                    />
                    <span className="text-xs text-zinc-400">days warranty</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Service Description & Customer Instructions
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30 transition"
                >
                  {editingService ? 'Save Changes' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
