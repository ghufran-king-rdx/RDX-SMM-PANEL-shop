import React, { useState, useEffect } from 'react';
import { LifeBuoy, Search, MessageSquare, CheckCircle, AlertCircle, X, Send, User, Shield } from 'lucide-react';
import { AdminLayout } from '../AdminLayout';
import { adminApiClient } from '../../services/adminApi';
import { SupportTicket, TicketStatus } from '../../types';

export const AdminTicketsPage: React.FC = () => {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeTicket, setActiveTicket] = useState<SupportTicket | null>(null);
  const [replyMessage, setReplyMessage] = useState<string>('');
  const [replyStatus, setReplyStatus] = useState<TicketStatus>('answered');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    fetchTickets();
  }, [searchTerm, statusFilter]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const res = await adminApiClient.getTickets({ search: searchTerm, status: statusFilter });
      if (res.success && res.tickets) {
        setTickets(res.tickets);
      }
    } catch (err) {
      console.error('Error fetching tickets:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicket) return;
    if (!replyMessage.trim()) {
      showToast('error', 'Please enter a reply message.');
      return;
    }

    setIsSending(true);
    try {
      const res = await adminApiClient.replyTicket(activeTicket.id, replyMessage.trim(), replyStatus);
      if (res.success && res.ticket) {
        showToast('success', 'Staff reply submitted to user.');
        setActiveTicket(res.ticket);
        setReplyMessage('');
        fetchTickets();
      } else {
        showToast('error', res.message || 'Failed to submit reply.');
      }
    } catch (err) {
      showToast('error', 'Error sending reply.');
    } finally {
      setIsSending(false);
    }
  };

  const handleStatusChange = async (ticket: SupportTicket, newStatus: TicketStatus) => {
    try {
      const res = await adminApiClient.updateTicketStatus(ticket.id, newStatus);
      if (res.success) {
        showToast('success', `Ticket status updated to ${newStatus}.`);
        if (activeTicket && activeTicket.id === ticket.id) {
          setActiveTicket({ ...activeTicket, status: newStatus });
        }
        fetchTickets();
      }
    } catch (err) {
      showToast('error', 'Error updating ticket status.');
    }
  };

  return (
    <AdminLayout
      title="Support Tickets Desk"
      subtitle="Handle customer inquiries, order acceleration requests, payment queries, and provide staff replies."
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
            placeholder="Search by Ticket ID, user, subject..."
            className="w-full pl-10 pr-4 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-zinc-950/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          >
            <option value="all">All Tickets ({tickets.length})</option>
            <option value="open">Open</option>
            <option value="pending">Pending</option>
            <option value="answered">Answered</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Tickets List Table */}
      <div className="rounded-2xl bg-zinc-900/80 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 border-b border-white/10 text-zinc-400 uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="px-4 py-3.5">Ticket / Subject</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Priority</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                    <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading support tickets...
                  </td>
                </tr>
              ) : tickets.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                    No tickets found.
                  </td>
                </tr>
              ) : (
                tickets.map((t) => (
                  <tr key={t.id} className="hover:bg-zinc-800/30 transition">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-white">#{t.id}</span>
                        {t.orderId && (
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                            Order #{t.orderId}
                          </span>
                        )}
                      </div>
                      <div className="font-semibold text-white mt-0.5">{t.subject}</div>
                      <div className="text-[10px] text-zinc-500">
                        Created {new Date(t.createdAt).toLocaleDateString()} • {t.messages.length} messages
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="font-bold text-zinc-200">{t.userName}</div>
                      <div className="text-[11px] text-zinc-500">{t.userEmail}</div>
                    </td>

                    <td className="px-4 py-3.5 uppercase font-mono text-[11px] text-zinc-400">
                      {t.category}
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          t.priority === 'urgent'
                            ? 'bg-rose-500/20 text-rose-300'
                            : t.priority === 'high'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          t.status === 'open'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : t.status === 'answered'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : t.status === 'pending'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-right">
                      <button
                        onClick={() => {
                          setActiveTicket(t);
                          setReplyStatus('answered');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 font-semibold text-xs transition inline-flex items-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Reply & Inspect
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ticket Reply Modal / Drawer */}
      {activeTicket && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-rose-400">#{activeTicket.id}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 uppercase font-mono">
                      {activeTicket.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">{activeTicket.subject}</h3>
                  <p className="text-xs text-zinc-400">
                    From: {activeTicket.userName} ({activeTicket.userEmail})
                  </p>
                </div>
                <button
                  onClick={() => setActiveTicket(null)}
                  className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Message Thread */}
              <div className="py-4 space-y-3 max-h-72 overflow-y-auto custom-scrollbar">
                {activeTicket.messages.map((m) => {
                  const isStaff = m.sender === 'support';
                  return (
                    <div
                      key={m.id}
                      className={`p-3.5 rounded-xl border text-xs max-w-[85%] ${
                        isStaff
                          ? 'ml-auto bg-rose-950/40 border-rose-500/30 text-zinc-100'
                          : 'mr-auto bg-zinc-950 border-white/5 text-zinc-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-1">
                        <span className={`font-bold flex items-center gap-1 ${isStaff ? 'text-rose-400' : 'text-zinc-400'}`}>
                          {isStaff ? <Shield className="w-3 h-3 text-rose-400" /> : <User className="w-3 h-3" />}
                          {m.senderName}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="whitespace-pre-line leading-relaxed">{m.message}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reply Input Form */}
            <form onSubmit={handleSendReply} className="pt-3 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-300">Staff Response:</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-400">Set Status:</span>
                  <select
                    value={replyStatus}
                    onChange={(e) => setReplyStatus(e.target.value as TicketStatus)}
                    className="px-2.5 py-1 bg-zinc-950 border border-white/10 rounded-lg text-xs text-white"
                  >
                    <option value="answered">Answered</option>
                    <option value="pending">Pending Customer</option>
                    <option value="closed">Close Ticket</option>
                  </select>
                </div>
              </div>

              <textarea
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                placeholder="Type your official administrative staff response..."
                rows={3}
                required
                className="w-full px-3.5 py-2 bg-zinc-950 border border-white/10 rounded-xl text-white text-xs placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTicket(null)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSending}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-rose-600/30 flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  {isSending ? 'Transmitting...' : 'Post Staff Reply'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
