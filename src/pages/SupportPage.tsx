import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { apiClient } from '../services/api';
import { formatDate } from '../utils/format';
import { SupportTicket, TicketPriority, TicketStatus } from '../types';
import {
  HeadphonesIcon,
  PlusCircle,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  User,
  ShieldCheck,
  Search,
  ChevronRight,
  Mail,
} from 'lucide-react';

export const SupportPage: React.FC = () => {
  const {
    tickets,
    selectedTicketId,
    setSelectedTicketId,
    user,
    showToast,
    refreshData,
    routeParams,
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);

  // New ticket form state
  const [subject, setSubject] = useState<string>('');
  const [department, setDepartment] = useState<string>('Order Inquiry & Refill');
  const [priority, setPriority] = useState<TicketPriority>('medium');
  const [orderRef, setOrderRef] = useState<string>(routeParams?.orderId || '');
  const [message, setMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Reply form state
  const [replyText, setReplyText] = useState<string>('');
  const [isReplying, setIsReplying] = useState<boolean>(false);

  const activeTicket = tickets.find((t) => t.id === selectedTicketId) || (tickets.length > 0 ? tickets[0] : null);

  useEffect(() => {
    if (routeParams?.orderId) {
      setOrderRef(routeParams.orderId);
      setIsCreatingNew(true);
      setSubject(`Inquiry regarding Order #${routeParams.orderId}`);
    }
  }, [routeParams]);

  const filteredTickets = tickets.filter((t) => {
    const matchesTab = activeTab === 'all' || t.status === activeTab;
    const matchesSearch =
      t.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.orderId && t.orderId.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      showToast('Validation Error', 'Subject and message are required.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiClient.createTicket({
        subject: subject.trim(),
        department,
        priority,
        orderId: orderRef.trim() || undefined,
        message: message.trim(),
      });

      if (res.success && res.ticket) {
        await refreshData();
        setSelectedTicketId(res.ticket.id);
        setIsCreatingNew(false);
        setSubject('');
        setMessage('');
        setOrderRef('');
        showToast('Ticket Opened', `Support Ticket #${res.ticket.id} submitted.`, 'success');
      } else {
        showToast('Ticket Error', res.message || 'Could not create ticket.', 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message || 'Submission failed.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicket || !replyText.trim()) return;

    setIsReplying(true);
    try {
      const res = await apiClient.replyToTicket(activeTicket.id, replyText.trim());
      if (res.success) {
        await refreshData();
        setReplyText('');
        showToast('Reply Sent', 'Your message was added to the ticket.', 'success');
      } else {
        showToast('Reply Error', res.message, 'error');
      }
    } catch (err: any) {
      showToast('Error', err.message, 'error');
    } finally {
      setIsReplying(false);
    }
  };

  const getPriorityBadge = (p: TicketPriority) => {
    switch (p) {
      case 'urgent':
        return <span className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/30 px-2 py-0.5 rounded font-bold uppercase">Urgent</span>;
      case 'high':
        return <span className="text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded font-bold uppercase">High</span>;
      case 'medium':
        return <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded font-bold uppercase">Medium</span>;
      default:
        return <span className="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded font-bold uppercase">Low</span>;
    }
  };

  const getStatusBadge = (s: TicketStatus) => {
    switch (s) {
      case 'open':
        return <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">Open</span>;
      case 'answered':
        return <span className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded-full font-bold">Answered</span>;
      case 'customer_reply':
        return <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold">Customer Reply</span>;
      case 'closed':
        return <span className="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded-full font-bold">Closed</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading mb-1">
            Customer Helpdesk
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Support Tickets
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Direct communication with our technical support team for order inquiries, speed boosts, and custom solutions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/923113106280"
            target="_blank"
            rel="noreferrer"
            className="py-2.5 px-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Direct</span>
          </a>

          <button
            id="btn-open-new-ticket"
            onClick={() => setIsCreatingNew(!isCreatingNew)}
            className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-rose-600/20 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isCreatingNew ? 'View Existing Tickets' : 'Create New Ticket'}</span>
          </button>
        </div>
      </div>

      {/* New Ticket Form Mode */}
      {isCreatingNew ? (
        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl glass-panel border border-neutral-800 space-y-6">
          <div className="border-b border-neutral-800 pb-4">
            <h2 className="text-lg font-bold text-white font-heading">Open a New Support Ticket</h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Submit your inquiry and our team will respond within 15 to 30 minutes.
            </p>
          </div>

          <form onSubmit={handleCreateTicket} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-neutral-300 block mb-1">
                Subject / Issue Summary <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-ticket-subject"
                type="text"
                required
                placeholder="e.g. Order #ORD-12345 Speed Inquiry or Refill Request"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="font-bold text-neutral-300 block mb-1">Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500 cursor-pointer"
                >
                  <option value="Order Inquiry & Refill">Order & Refill</option>
                  <option value="Payment & Deposit">Payment & Deposit</option>
                  <option value="API & Reseller Integration">API / Reseller</option>
                  <option value="General Support">General Support</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-neutral-300 block mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TicketPriority)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500 cursor-pointer"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-neutral-300 block mb-1">Order ID (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. ORD-98421"
                  value={orderRef}
                  onChange={(e) => setOrderRef(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-white font-mono focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-neutral-300 block mb-1">
                Detailed Message <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="input-ticket-message"
                rows={5}
                required
                placeholder="Explain the issue in detail, including link or start count if relevant..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsCreatingNew(false)}
                className="py-2.5 px-4 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 font-bold hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                id="btn-submit-ticket-form"
                type="submit"
                disabled={isSubmitting}
                className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold shadow-lg shadow-rose-600/25 transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting Ticket...' : 'Submit Support Ticket'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Split Ticket Master-Detail Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[500px]">
          {/* Left Column: Tickets List */}
          <div className="lg:col-span-5 space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search tickets by subject or #ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            {filteredTickets.length === 0 ? (
              <div className="p-8 text-center rounded-2xl glass-panel border border-neutral-800 text-xs text-neutral-400 space-y-2">
                <p>No support tickets found.</p>
                <button
                  onClick={() => setIsCreatingNew(true)}
                  className="text-rose-400 font-bold hover:underline"
                >
                  Create your first ticket →
                </button>
              </div>
            ) : (
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                {filteredTickets.map((t) => {
                  const isSelected = activeTicket?.id === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTicketId(t.id)}
                      className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer space-y-2 ${
                        isSelected
                          ? 'border-rose-500/60 bg-rose-500/10'
                          : 'border-neutral-800/80 bg-neutral-950/60 hover:bg-neutral-900/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-xs text-white">#{t.id}</span>
                        <div className="flex items-center gap-1.5">
                          {getPriorityBadge(t.priority)}
                          {getStatusBadge(t.status)}
                        </div>
                      </div>

                      <h4 className="text-xs font-bold text-white line-clamp-1">{t.subject}</h4>

                      <div className="flex items-center justify-between text-[10px] text-neutral-500 pt-1">
                        <span>{t.department}</span>
                        <span>{formatDate(t.updatedAt)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Ticket Conversation Thread */}
          <div className="lg:col-span-7">
            {activeTicket ? (
              <div className="rounded-2xl glass-panel border border-neutral-800 p-6 flex flex-col justify-between h-full space-y-6">
                {/* Ticket Header */}
                <div className="border-b border-neutral-800 pb-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold text-neutral-400">
                      Ticket ID: #{activeTicket.id}
                    </span>
                    <div className="flex items-center gap-2">
                      {getPriorityBadge(activeTicket.priority)}
                      {getStatusBadge(activeTicket.status)}
                    </div>
                  </div>

                  <h2 className="text-base font-bold text-white font-heading">
                    {activeTicket.subject}
                  </h2>

                  <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                    <span>Department: {activeTicket.department}</span>
                    {activeTicket.orderId && (
                      <span className="font-mono text-emerald-400">
                        Order Ref: #{activeTicket.orderId}
                      </span>
                    )}
                  </div>
                </div>

                {/* Messages Thread */}
                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                  {activeTicket.messages.map((msg) => {
                    const isStaff = msg.senderRole === 'staff';
                    return (
                      <div
                        key={msg.id}
                        className={`p-4 rounded-2xl border space-y-2 text-xs ${
                          isStaff
                            ? 'bg-rose-950/20 border-rose-500/30 ml-4'
                            : 'bg-neutral-950 border-neutral-800 mr-4'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                isStaff
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-neutral-800 text-neutral-300'
                              }`}
                            >
                              {isStaff ? 'RDX' : 'YOU'}
                            </div>
                            <span className="font-bold text-white">{msg.senderName}</span>
                            {isStaff && (
                              <span className="text-[9px] bg-rose-500/20 text-rose-300 px-1.5 py-0.2 rounded font-bold uppercase">
                                Official Support
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-neutral-500 font-mono">
                            {formatDate(msg.timestamp)}
                          </span>
                        </div>

                        <p className="text-neutral-300 leading-relaxed whitespace-pre-wrap">
                          {msg.message}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Reply Box */}
                {activeTicket.status !== 'closed' ? (
                  <form onSubmit={handleSendReply} className="space-y-3 pt-4 border-t border-neutral-800">
                    <textarea
                      rows={3}
                      required
                      placeholder="Type your response to the support agent..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-500"
                    />

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-neutral-500">
                        Typical response time: under 15 minutes
                      </span>
                      <button
                        type="submit"
                        disabled={isReplying}
                        className="py-2 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-rose-600/20 transition-all cursor-pointer disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isReplying ? 'Sending...' : 'Send Reply'}</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="p-3 text-center rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-neutral-500">
                    This ticket is closed. Open a new ticket if you have further inquiries.
                  </div>
                )}
              </div>
            ) : (
              <div className="p-12 text-center rounded-2xl glass-panel border border-neutral-800 text-xs text-neutral-400">
                Select a ticket on the left to view the message thread.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
