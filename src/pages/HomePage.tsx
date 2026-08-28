import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber } from '../utils/format';
import { SmmService, Platform } from '../types';
import {
  ShoppingBag,
  PlusCircle,
  HeadphonesIcon,
  Search,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowRight,
  HelpCircle,
  MessageCircle,
  Mail,
  ChevronDown,
  Instagram,
  Youtube,
  Send,
  Video,
  Facebook,
  Twitter,
  Globe,
  Wallet,
  ListOrdered,
  Zap,
  TrendingUp,
  UserPlus,
  LogIn,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const {
    services,
    currency,
    navigateTo,
    setSelectedServiceId,
    user,
    orders,
    transactions,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Platform badges data
  const platforms: { id: Platform | 'all'; label: string; icon: any }[] = [
    { id: 'all', label: 'All Services', icon: Sparkles },
    { id: 'instagram', label: 'Instagram', icon: Instagram },
    { id: 'tiktok', label: 'TikTok', icon: Video },
    { id: 'youtube', label: 'YouTube', icon: Youtube },
    { id: 'facebook', label: 'Facebook', icon: Facebook },
    { id: 'telegram', label: 'Telegram', icon: Send },
    { id: 'twitter', label: 'X / Twitter', icon: Twitter },
    { id: 'other', label: 'Website Traffic', icon: Globe },
  ];

  // Filter services
  const filteredServices = services.filter((srv) => {
    const matchesSearch =
      srv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = selectedPlatform === 'all' || srv.platform === selectedPlatform;
    return matchesSearch && matchesPlatform;
  });

  const popularServices = services.slice(0, 8);

  const faqs = [
    {
      q: 'What is an SMM panel and how does RDX work?',
      a: 'RDX SMM PANEL SHOP is an automated platform where you can purchase promotional campaigns for Instagram, TikTok, YouTube, Telegram, Facebook, and Web Traffic. Orders are queued immediately and status can be tracked in real-time.',
    },
    {
      q: 'How do I place an order?',
      a: 'Simply select your desired service from the catalog, paste your public link or handle, enter your desired quantity, and click Place Order. Your wallet balance will be automatically calculated.',
    },
    {
      q: 'How do I add funds to my wallet?',
      a: 'We support local Pakistan mobile payments (JazzCash & EasyPaisa), Binance Pay / Crypto (USDT TRC20/BEP20), and Bank Wire Transfer with instant or rapid verification.',
    },
    {
      q: 'How fast do orders start and complete?',
      a: 'Most services start within 2 to 15 minutes of placement. Delivery times depend on the selected package and platform safety parameters.',
    },
    {
      q: 'What is your refill and refund policy?',
      a: 'If an order cannot be completed, the unused funds are automatically refunded to your wallet. Eligible services include 30 to 365 days refill protection.',
    },
  ];

  const handleOrderService = (service: SmmService) => {
    setSelectedServiceId(service.id);
    navigateTo('new_order');
  };

  // User Stats (when logged in)
  const completedOrdersCount = orders.filter((o) => o.status === 'completed').length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length;

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section className="relative pt-12 sm:pt-16 pb-12 sm:pb-20 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[280px] bg-rose-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          {/* Main Hero Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-heading max-w-3xl mx-auto leading-[1.15]">
            Grow Your Social Presence With{' '}
            <span className="text-rose-500">
              RDX SMM PANEL SHOP
            </span>
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Affordable social media marketing services with a simple ordering experience for creators, businesses and online brands.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {!user ? (
              <>
                <button
                  id="hero-btn-register-now"
                  onClick={() => navigateTo('register')}
                  className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register Now</span>
                </button>
                <button
                  id="hero-btn-view-services"
                  onClick={() => navigateTo('services')}
                  className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 border border-zinc-800 hover:border-zinc-700 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-rose-400" />
                  <span>View Services</span>
                </button>
                <button
                  id="hero-btn-login"
                  onClick={() => navigateTo('login')}
                  className="px-5 py-3 rounded-xl text-zinc-400 hover:text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Login
                </button>
              </>
            ) : (
              <>
                <button
                  id="hero-btn-new-order"
                  onClick={() => navigateTo('new_order')}
                  className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Place New Order</span>
                </button>
                <button
                  id="hero-btn-view-services"
                  onClick={() => navigateTo('services')}
                  className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 border border-zinc-800 hover:border-zinc-700 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-rose-400" />
                  <span>View Services</span>
                </button>
                <button
                  id="hero-btn-add-funds"
                  onClick={() => navigateTo('add_funds')}
                  className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white font-semibold text-xs sm:text-sm border border-zinc-800 transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Wallet className="w-4 h-4 text-emerald-400" />
                  <span>Add Funds</span>
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* LOGGED-IN CUSTOMER DASHBOARD OVERVIEW */}
      {user && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white font-heading">
                  Customer Dashboard
                </h2>
                <p className="text-xs text-zinc-400">
                  Welcome back, <span className="text-white font-semibold">{user.name}</span>
                </p>
              </div>
              <button
                onClick={() => navigateTo('new_order')}
                className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-md shadow-rose-600/20 flex items-center gap-1.5"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>New Order</span>
              </button>
            </div>

            {/* 4 Overview Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800/90 space-y-2">
                <div className="flex items-center justify-between text-zinc-400 text-xs">
                  <span>Wallet Balance</span>
                  <Wallet className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-emerald-400 font-heading">
                  {formatCurrency(user.balance, currency)}
                </div>
                <button
                  onClick={() => navigateTo('add_funds')}
                  className="text-[11px] text-rose-400 hover:underline font-semibold flex items-center gap-1"
                >
                  + Add Funds
                </button>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800/90 space-y-2">
                <div className="flex items-center justify-between text-zinc-400 text-xs">
                  <span>Total Orders</span>
                  <ListOrdered className="w-4 h-4 text-rose-400" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-white font-heading">
                  {orders.length}
                </div>
                <div className="text-[11px] text-zinc-500">Lifetime placed</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800/90 space-y-2">
                <div className="flex items-center justify-between text-zinc-400 text-xs">
                  <span>Completed Orders</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-white font-heading">
                  {completedOrdersCount}
                </div>
                <div className="text-[11px] text-emerald-400 font-semibold">Fulfilled safely</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800/90 space-y-2">
                <div className="flex items-center justify-between text-zinc-400 text-xs">
                  <span>Pending Orders</span>
                  <Clock className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-white font-heading">
                  {pendingOrdersCount}
                </div>
                <div className="text-[11px] text-amber-400 font-semibold">Active in queue</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* POPULAR SERVICES / SMM TABLE PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-zinc-800 pb-4">
          <div>
            <span className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading">
              Service Catalog
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading mt-0.5">
              Popular SMM Services
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Affordable starting prices from PKR 40 per 1k units. Transparent speed and min/max limits.
            </p>
          </div>

          <button
            id="btn-view-all-services"
            onClick={() => navigateTo('services')}
            className="text-xs font-bold text-rose-400 hover:text-rose-300 flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <span>View Full Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Platform Quick Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {platforms.map((p) => {
            const Icon = p.icon;
            const isSelected = selectedPlatform === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPlatform(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        {/* Service Table Style Preview */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900 border-b border-zinc-800 text-zinc-400 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4 w-16">ID</th>
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4 w-28">Min</th>
                  <th className="py-3 px-4 w-28">Max</th>
                  <th className="py-3 px-4 w-32">Price / 1k</th>
                  <th className="py-3 px-4 text-right w-28">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                {filteredServices.slice(0, 7).map((srv) => (
                  <tr key={srv.id} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-zinc-500 font-medium">
                      #{String(srv.id).padStart(3, '0')}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-white">
                      <div className="flex items-center gap-2">
                        <span>{srv.name}</span>
                        {srv.refill && (
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono">
                            Refill
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono">{formatNumber(srv.min)}</td>
                    <td className="py-3.5 px-4 font-mono">{formatNumber(srv.max)}</td>
                    <td className="py-3.5 px-4 font-bold text-rose-400 font-mono">
                      {formatCurrency(srv.rate, currency)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleOrderService(srv)}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
                      >
                        Order
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View */}
          <div className="md:hidden divide-y divide-zinc-800/80 p-2">
            {filteredServices.slice(0, 6).map((srv) => (
              <div key={srv.id} className="p-3.5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 block">
                      #{String(srv.id).padStart(3, '0')} · {srv.category}
                    </span>
                    <h4 className="text-xs font-bold text-white leading-snug">{srv.name}</h4>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-rose-400 font-mono block">
                      {formatCurrency(srv.rate, currency)}
                    </span>
                    <span className="text-[10px] text-zinc-500">per 1k</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
                  <div>
                    Min: <span className="text-white font-mono">{formatNumber(srv.min)}</span> · Max:{' '}
                    <span className="text-white font-mono">{formatNumber(srv.max)}</span>
                  </div>
                  <button
                    onClick={() => handleOrderService(srv)}
                    className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
                  >
                    Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE RDX - 4 CORE PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
              Why Creators & Businesses Choose RDX
            </h3>
            <p className="text-xs text-zinc-400">
              Structured marketing infrastructure with transparent delivery and direct customer care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">Instant Queue Start</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Automated order routing starts processing within 2 to 15 minutes of placement.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">Safe & Password-Free</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Only public handles or post URLs are needed. We never request private account passwords.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                <Wallet className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">Local & Crypto Deposits</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Deposit easily via JazzCash, EasyPaisa, Binance Pay USDT, or direct bank transfer.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">24/7 WhatsApp Support</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Direct WhatsApp assistance (+92 311 3106280) for urgent refills, speedups, and inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-zinc-900/90 border-rose-500/40'
                    : 'bg-zinc-900/40 border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'bg-rose-500/20 text-rose-400 rotate-180' : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-zinc-300 leading-relaxed border-t border-zinc-800/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => navigateTo('faq')}
            className="text-xs text-rose-400 hover:underline font-semibold inline-flex items-center gap-1"
          >
            <span>View All FAQ Articles</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* WHATSAPP / CONTACT CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-rose-950/40 border border-rose-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
              Need Instant Support or Have a Question?
            </h3>
            <p className="text-xs text-zinc-300 max-w-lg">
              Our team is live 24/7 on WhatsApp. Message us directly for fast support and inquiries.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              id="cta-whatsapp-link"
              href="https://wa.me/923113106280"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/25 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: +92 311 3106280</span>
            </a>
            <button
              id="cta-contact-link"
              onClick={() => navigateTo('contact')}
              className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs border border-zinc-700 transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
