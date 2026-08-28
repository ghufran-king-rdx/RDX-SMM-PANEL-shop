import React from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Zap,
  ShoppingBag,
  Clock,
  HeadphonesIcon,
  CheckCircle2,
  TrendingUp,
  Globe,
  Award,
  Users,
  MessageCircle,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
          About Our Platform
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-heading">
          About <span className="text-rose-500">RDX SMM PANEL SHOP</span>
        </h1>
        <p className="text-base text-neutral-300 leading-relaxed">
          Affordable and organized social media marketing solutions designed for creators, businesses, and online brands seeking structured digital promotion.
        </p>
      </div>

      {/* Core Mission & Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-neutral-300 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-white font-heading">
            Our Purpose & Methodology
          </h2>
          <p>
            At <strong className="text-white">RDX SMM PANEL SHOP</strong>, we streamline the process of discovering and placing promotional campaigns across major social media channels including Instagram, TikTok, YouTube, Telegram, Facebook, X (Twitter), and Website Traffic.
          </p>
          <p>
            Rather than dealing with complicated ad setups or fragmented tools, our platform provides a single, organized catalogue where services, processing estimates, min/max thresholds, and clear rates are transparently displayed before you order.
          </p>
          <p>
            Every order is processed through structured queues with real-time status updates so you can monitor progress directly from your customer dashboard.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-rose-400">
            What We Stand For
          </h3>
          <ul className="space-y-3 text-xs text-neutral-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Transparent Pricing:</strong> Clear, affordable starting rates with no hidden fees or surprise charges.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Account Safety:</strong> We only require public URLs or handles. We never request private account passwords or credentials.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Reliable Support:</strong> Responsive direct WhatsApp assistance and ticket helpdesk to assist with your campaigns.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Automated Wallet:</strong> Instant balance top-ups supporting local Pakistan gateways (JazzCash, EasyPaisa) and global crypto payments.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* 4 Pillars of Operation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 transition-all space-y-2">
          <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white">Curated Catalog</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Continuously monitored services tailored for content reach, discovery, and profile branding.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 transition-all space-y-2">
          <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white">Streamlined Ordering</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Place an order in under 30 seconds with automatic rate calculations and instant confirmation.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 transition-all space-y-2">
          <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <Clock className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white">Progress Tracking</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Track order status from Pending to Completed with real-time updates in your customer portal.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 transition-all space-y-2">
          <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <HeadphonesIcon className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white">Dedicated Helpdesk</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Live WhatsApp chat and integrated ticketing system ready to answer your questions.
          </p>
        </div>
      </div>

      {/* CTA Box */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-900 to-rose-950/40 border border-rose-500/30 text-center space-y-4">
        <h3 className="text-2xl font-bold text-white font-heading">
          Ready to Elevate Your Social Reach?
        </h3>
        <p className="text-sm text-neutral-300 max-w-xl mx-auto">
          Explore our services catalog, create a free customer account, and place your first promotion order today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            id="about-btn-register"
            onClick={() => navigateTo('register')}
            className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 transition-all"
          >
            Create Account
          </button>
          <button
            id="about-btn-services"
            onClick={() => navigateTo('services')}
            className="px-6 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs border border-neutral-700 transition-all"
          >
            View Services
          </button>
        </div>
      </div>
    </div>
  );
};
