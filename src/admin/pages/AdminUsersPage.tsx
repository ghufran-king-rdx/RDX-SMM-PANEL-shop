import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  UserCheck,
  UserX,
  Plus,
  DollarSign,
  Shield,
  Eye,
  CheckCircle,
  AlertCircle,
  X,
  ArrowUpDown,
  Phone,
  Mail,
  KeyRound,
  FileText,
} from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { User, Order, Transaction, SupportTicket } from '../../types';

export const AdminUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Modals state
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [showAdjustModal, setShowAdjustModal] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userDetails, setUserDetails] = useState<{
    user: User;
    orders: Order[];
    transactions: Transaction[];
    tickets: SupportTicket[];
  } | null>(null);

  // New user form state
  const [newUserData, setNewUserData] = useState({
    name: '',
    email: '',
    username: '',
    whatsapp: '',
    balance: 0,
    tier: 'Standard',
  });

  // Adjust balance form state
  const [adjustAmount, setAdjustAmount] = useState<string>('');
  const [adjustReason, setAdjustReason] = useState<string>('');

  useEffect(() => {
    fetchUsers();
  }, [searchTerm, statusFilter]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await adminApiClient.getUsers({ search: searchTerm, status: statusFilter });
      if (res.success && res.users) {
        setUsers(res.users);
      }
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleSuspend = async (user: User) => {
    if (!window.confirm(`Are you sure you want to SUSPEND user "${user.name}" (${user.email})?`)) return;
    try {
      const res = await adminApiClient.suspendUser(user.id);
      if (res.success) {
        showToast('success', res.message || `User ${user.name} suspended.`);
        fetchUsers();
      } else {
        showToast('error', res.message || 'Failed to suspend user.');
      }
    } catch (err) {
      showToast('error', 'Network error suspending user.');
    }
  };

  const handleActivate = async (user: User) => {
    try {
      const res = await adminApiClient.activateUser(user.id);
      if (res.success) {
        showToast('success', res.message || `User ${user.name} activated.`);
        fetchUsers();
      } else {
        showToast('error', res.message || 'Failed to activate user.');
      }
    } catch (err) {
      showToast('error', 'Network error activating user.');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await adminApiClient.createUser(newUserData);
      if (res.success) {
        showToast('success', 'User account created successfully.');
        setShowCreateModal(false);
        setNewUserData({ name: '', email: '', username: '', whatsapp: '', balance: 0, tier: 'Standard' });
        fetchUsers();
      } else {
        showToast('error', res.message || 'Failed to create user.');
      }
    } catch (err) {
      showToast('error', 'Error creating user account.');
    }
  };

  const handleAdjustBalance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    const amountNum = parseFloat(adjustAmount);
    if (isNaN(amountNum) || amountNum === 0) {
      showToast('error', 'Please provide a valid non-zero adjustment amount.');
      return;
    }
    if (!adjustReason.trim()) {
      showToast('error', 'Please provide an adjustment reason for the audit ledger.');
      return;
    }

    try {
      const res = await adminApiClient.adjustWallet({
        userId: selectedUser.id,
        amount: amountNum,
        reason: adjustReason.trim(),
      });

      if (res.success) {
        showToast('success', res.message || 'Balance adjusted successfully.');
        setShowAdjustModal(false);
        setAdjustAmount('');
        setAdjustReason('');
        setSelectedUser(null);
        fetchUsers();
      } else {
        showToast('error', res.message || 'Adjustment failed.');
      }
    } catch (err) {
      showToast('error', 'Error executing wallet adjustment.');
    }
  };

  const openUserDetails = async (user: User) => {
    try {
      const res = await adminApiClient.getUserDetails(user.id);
      if (res.success) {
        setUserDetails(res);
      }
    } catch (err) {
      console.error('Error fetching user details:', err);
    }
  };

  return (
    <AdminLayout
      title="User Management"
      subtitle="View, search, suspend, activate, adjust balances, and audit customer accounts."
      actions={
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/20 flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          Create Customer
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
            placeholder="Search by name, email, ID, phone..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-medium text-zinc-400">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          >
            <option value="all">All Accounts ({users.length})</option>
            <option value="active">Active Only</option>
            <option value="suspended">Suspended Only</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl bg-zinc-900/80 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 border-b border-white/10 text-zinc-400 uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="px-4 py-3.5">User / Identity</th>
                <th className="px-4 py-3.5">Contact / WhatsApp</th>
                <th className="px-4 py-3.5">Balance</th>
                <th className="px-4 py-3.5">Tier / Status</th>
                <th className="px-4 py-3.5">Orders / Spent</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                    <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading user records...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                    No users matching criteria.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const isSuspended = user.tier === 'Suspended';
                  return (
                    <tr key={user.id} className="hover:bg-zinc-800/30 transition">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-rose-600/20 border border-rose-500/30 flex items-center justify-center font-bold text-rose-400">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-white flex items-center gap-1.5">
                              <span>{user.name}</span>
                              {user.twoFactorEnabled && (
                                <Shield className="w-3 h-3 text-emerald-400" title="2FA Enabled" />
                              )}
                            </div>
                            <div className="text-[11px] text-zinc-400 font-mono">{user.id}</div>
                            <div className="text-[11px] text-zinc-500">{user.email}</div>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="text-zinc-300 font-mono">{user.whatsapp || '—'}</div>
                        <div className="text-[11px] text-zinc-500">
                          Joined {new Date(user.createdAt || 0).toLocaleDateString()}
                        </div>
                      </td>

                      <td className="px-4 py-3.5 font-mono">
                        <div className="font-bold text-white text-sm">
                          ${(user.balance || 0).toFixed(2)}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setAdjustAmount('');
                            setAdjustReason('');
                            setShowAdjustModal(true);
                          }}
                          className="text-[10px] text-rose-400 hover:text-rose-300 font-sans underline"
                        >
                          Adjust Balance
                        </button>
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            isSuspended
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {isSuspended ? 'Suspended' : user.tier || 'Active'}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="text-zinc-300 font-medium">{user.totalOrders || 0} orders</div>
                        <div className="text-[11px] text-zinc-500 font-mono">
                          ${(user.totalSpent || 0).toFixed(2)} spent
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right space-x-1.5">
                        <button
                          onClick={() => openUserDetails(user)}
                          className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition"
                          title="View Details & Ledger"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {isSuspended ? (
                          <button
                            onClick={() => handleActivate(user)}
                            className="p-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 transition"
                            title="Activate Account"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleSuspend(user)}
                            className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 transition"
                            title="Suspend Account"
                          >
                            <UserX className="w-3.5 h-3.5" />
                          </button>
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

      {/* Adjust Balance Modal */}
      {showAdjustModal && selectedUser && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Adjust User Balance</h3>
                  <p className="text-xs text-zinc-400">
                    {selectedUser.name} ({selectedUser.email})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAdjustModal(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-zinc-950 rounded-xl border border-white/5 flex items-center justify-between">
              <span className="text-xs text-zinc-400">Current Balance:</span>
              <span className="text-sm font-mono font-bold text-white">
                ${(selectedUser.balance || 0).toFixed(2)} USD
              </span>
            </div>

            <form onSubmit={handleAdjustBalance} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                  Adjustment Amount (USD)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={adjustAmount}
                  onChange={(e) => setAdjustAmount(e.target.value)}
                  placeholder="e.g. 50.00 for credit, or -20.00 for debit"
                  required
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
                <p className="text-[11px] text-zinc-500 mt-1">
                  Use positive numbers to add funds; negative numbers to deduct.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1.5">
                  Audit Reason (Mandatory)
                </label>
                <textarea
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  placeholder="e.g. Manual JazzCash deposit TID#982173 or Refund for cancelled order #1234"
                  required
                  rows={2}
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAdjustModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30 transition"
                >
                  Confirm Adjustment & Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Create Customer Account</h3>
                  <p className="text-xs text-zinc-400">Add a new user manually</p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newUserData.name}
                  onChange={(e) => setNewUserData({ ...newUserData, name: e.target.value })}
                  placeholder="e.g. Asad Malik"
                  required
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={newUserData.email}
                  onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                  placeholder="user@example.com"
                  required
                  className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    WhatsApp / Phone
                  </label>
                  <input
                    type="text"
                    value={newUserData.whatsapp}
                    onChange={(e) => setNewUserData({ ...newUserData, whatsapp: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                    Initial Balance ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={newUserData.balance}
                    onChange={(e) => setNewUserData({ ...newUserData, balance: parseFloat(e.target.value) || 0 })}
                    placeholder="0.00"
                    className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30 transition"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Details Drawer Modal */}
      {userDetails && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-600/20 border border-rose-500/30 flex items-center justify-center font-bold text-rose-400">
                  {userDetails.user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{userDetails.user.name}</h3>
                  <p className="text-xs text-zinc-400">{userDetails.user.email} • {userDetails.user.id}</p>
                </div>
              </div>
              <button
                onClick={() => setUserDetails(null)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-zinc-950 rounded-xl border border-white/5">
                <span className="text-[10px] text-zinc-500 block uppercase">Wallet Balance</span>
                <span className="text-lg font-mono font-bold text-white">
                  ${(userDetails.user.balance || 0).toFixed(2)}
                </span>
              </div>
              <div className="p-3 bg-zinc-950 rounded-xl border border-white/5">
                <span className="text-[10px] text-zinc-500 block uppercase">Total Orders</span>
                <span className="text-lg font-mono font-bold text-white">{userDetails.orders.length}</span>
              </div>
              <div className="p-3 bg-zinc-950 rounded-xl border border-white/5">
                <span className="text-[10px] text-zinc-500 block uppercase">API Key</span>
                <span className="text-xs font-mono text-zinc-300 truncate block">
                  {userDetails.user.apiKey || 'None'}
                </span>
              </div>
            </div>

            {/* User Orders Table */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                Order History ({userDetails.orders.length})
              </h4>
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {userDetails.orders.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-2">No orders placed by this user.</p>
                ) : (
                  userDetails.orders.map((o) => (
                    <div
                      key={o.id}
                      className="p-2.5 bg-zinc-950/60 rounded-xl border border-white/5 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-mono font-bold text-white">#{o.id}</span>
                        <span className="text-zinc-400 text-[11px] ml-2">{o.serviceName}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-white">${o.charge?.toFixed(3)}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 uppercase">
                          {o.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Close Button */}
            <div className="pt-2">
              <button
                onClick={() => setUserDetails(null)}
                className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-semibold transition"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
