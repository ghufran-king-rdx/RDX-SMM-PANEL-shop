import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  MessageCircle,
  Mail,
  Send,
  Clock,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  PhoneCall,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { navigateTo, addToast, user } = useApp();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      addToast({
        type: 'error',
        title: 'Missing Fields',
        message: 'Please fill in all contact form fields before submitting.',
      });
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      addToast({
        type: 'success',
        title: 'Message Sent',
        message: 'Thank you! Our support team has received your message and will respond shortly.',
      });
    }, 600);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
          <PhoneCall className="w-3.5 h-3.5" />
          Direct Support Channels
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
          Get in Touch With <span className="text-rose-500">RDX Support</span>
        </h1>
        <p className="text-sm text-zinc-300">
          We are available 24/7. Reach out directly via WhatsApp for instant chat or send an inquiry through our secure message desk.
        </p>
      </div>

      {/* Primary Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* WhatsApp Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/80 border border-emerald-500/30 hover:border-emerald-500/60 transition-all space-y-5 flex flex-col justify-between group shadow-lg shadow-emerald-950/20">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <MessageCircle className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Live Chat Support
              </span>
              <h2 className="text-xl font-bold text-white font-heading">
                WhatsApp Direct Helpdesk
              </h2>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Connect with our team for instant order status inquiries, refills, bulk campaign consultation, or deposit verification.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-500 block">WhatsApp Number</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">+92 311 3106280</span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">
                Online 24/7
              </span>
            </div>
          </div>

          <a
            id="btn-contact-whatsapp-direct"
            href="https://wa.me/923113106280"
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-600/30"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open WhatsApp Chat (+92 311 3106280)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Official Email Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-all space-y-5 flex flex-col justify-between group shadow-lg shadow-black/40">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <Mail className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
                Official Inquiries
              </span>
              <h2 className="text-xl font-bold text-white font-heading">
                Email Support
              </h2>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Send formal billing inquiries, corporate partnership questions, or account security notices to our dedicated inbox.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-500 block">Support Inbox</span>
                <span className="text-sm font-bold text-white font-mono">ghufranking93@gmail.com</span>
              </div>
              <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">
                &lt; 2h Response
              </span>
            </div>
          </div>

          <a
            id="btn-contact-email-direct"
            href="mailto:ghufranking93@gmail.com"
            className="w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs flex items-center justify-center gap-2 border border-zinc-700 transition-all"
          >
            <Mail className="w-4 h-4 text-rose-400" />
            <span>Send Email (ghufranking93@gmail.com)</span>
          </a>
        </div>
      </div>

      {/* Inquiry Form & Ticket Center Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Form */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white font-heading">
              Send an Online Inquiry
            </h3>
            <p className="text-xs text-zinc-400">
              Fill out the form below and our customer support team will reply via email promptly.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-white">Thank You for Reaching Out!</h4>
              <p className="text-xs text-zinc-300 max-w-md mx-auto">
                Your message has been logged. We will review your request and get back to you at{' '}
                <strong className="text-white">{formData.email}</strong>.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: user?.name || '',
                    email: user?.email || '',
                    subject: '',
                    message: '',
                  });
                }}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Subject / Category</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Order Inquiry #10293, Deposit Issue, Service Request"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Detailed Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your inquiry with any relevant details (Order ID, transaction reference, target link)..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-600/25 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending Message...' : 'Submit Message'}</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Info Box & Ticket System Link */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
            <h3 className="text-sm font-bold text-white font-heading">
              Support Center Ticketing
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              If you have an active customer account, you can create and track formal support tickets linked directly to your orders.
            </p>
            <button
              onClick={() => navigateTo('support')}
              className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs border border-zinc-700 flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Open Support Center</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-3 text-xs text-zinc-400">
            <h4 className="font-bold text-white">Frequently Asked</h4>
            <p>
              Looking for quick answers about deposit methods, delivery times, or refill warranties?
            </p>
            <button
              onClick={() => navigateTo('faq')}
              className="text-rose-400 hover:underline font-semibold flex items-center gap-1"
            >
              <span>Read Knowledge Base FAQ</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
