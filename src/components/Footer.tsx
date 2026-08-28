import React from 'react';
import { useApp } from '../context/AppContext';
import {
  MessageCircle,
  Mail,
  Youtube,
  Instagram,
  Facebook,
  Send,
  Video,
  ShieldCheck,
  Zap,
  Globe2,
  Clock,
  Sparkles,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, socialConfig } = useApp();

  return (
    <footer className="w-full bg-black border-t border-zinc-800 text-zinc-400 text-xs">
      {/* Top Features Strip */}
      <div className="border-b border-zinc-800/80 py-8 bg-zinc-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">Instant Start</h4>
              <p className="text-[11px] text-zinc-400">Automated queue processing begins within minutes of ordering.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">Refill Warranties</h4>
              <p className="text-[11px] text-zinc-400">Services with refill badges include automated replenishment.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">24/7 Dedicated Care</h4>
              <p className="text-[11px] text-zinc-400">Direct WhatsApp support (+92 311 3106280) and ticket helpdesk.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">Affordable Rates</h4>
              <p className="text-[11px] text-zinc-400">Transparent rates starting from PKR 40 per 1,000 units.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center font-black text-white text-sm font-heading shadow-md shadow-rose-600/30">
                RDX
              </div>
              <span className="text-base font-extrabold text-white font-heading">RDX SMM PANEL SHOP</span>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Affordable and organized social media marketing solutions for creators, businesses and online brands.
            </p>

            {/* Direct Contact Links */}
            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center gap-2 text-zinc-300">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>WhatsApp:</span>
                <a
                  href="https://wa.me/923113106280"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:underline font-mono font-semibold"
                >
                  +92 311 3106280
                </a>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Mail className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span>Email:</span>
                <a
                  href="mailto:ghufranking93@gmail.com"
                  className="text-zinc-300 hover:text-white hover:underline font-mono"
                >
                  ghufranking93@gmail.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-2 flex-wrap">
              <a
                id="social-link-whatsapp"
                href="https://wa.me/923113106280"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-emerald-500 hover:text-emerald-400 flex items-center justify-center transition-all"
                title="WhatsApp Direct Support"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              {socialConfig?.youtube && (
                <a
                  id="social-link-youtube"
                  href={socialConfig.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-rose-500 hover:text-rose-400 flex items-center justify-center transition-all"
                  title="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              {socialConfig?.instagram && (
                <a
                  id="social-link-instagram"
                  href={socialConfig.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-pink-500 hover:text-pink-400 flex items-center justify-center transition-all"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {socialConfig?.facebook && (
                <a
                  id="social-link-facebook"
                  href={socialConfig.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-blue-500 hover:text-blue-400 flex items-center justify-center transition-all"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {socialConfig?.telegram && (
                <a
                  id="social-link-telegram"
                  href={socialConfig.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-sky-500 hover:text-sky-400 flex items-center justify-center transition-all"
                  title="Telegram"
                >
                  <Send className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  id="footer-link-home"
                  onClick={() => navigateTo('home')}
                  className="hover:text-rose-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  id="footer-link-services"
                  onClick={() => navigateTo('services')}
                  className="hover:text-rose-400 transition-colors"
                >
                  Services Catalog
                </button>
              </li>
              <li>
                <button
                  id="footer-link-new-order"
                  onClick={() => navigateTo('new_order')}
                  className="hover:text-rose-400 transition-colors"
                >
                  New Order
                </button>
              </li>
              <li>
                <button
                  id="footer-link-orders"
                  onClick={() => navigateTo('my_orders')}
                  className="hover:text-rose-400 transition-colors"
                >
                  My Orders
                </button>
              </li>
              <li>
                <button
                  id="footer-link-add-funds"
                  onClick={() => navigateTo('add_funds')}
                  className="hover:text-rose-400 transition-colors"
                >
                  Add Funds
                </button>
              </li>
            </ul>
          </div>

          {/* Support & Information */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Information
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  id="footer-link-about"
                  onClick={() => navigateTo('about')}
                  className="hover:text-rose-400 transition-colors"
                >
                  About RDX
                </button>
              </li>
              <li>
                <button
                  id="footer-link-faq"
                  onClick={() => navigateTo('faq')}
                  className="hover:text-rose-400 transition-colors"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  id="footer-link-support"
                  onClick={() => navigateTo('support')}
                  className="hover:text-rose-400 transition-colors"
                >
                  Support Center
                </button>
              </li>
              <li>
                <button
                  id="footer-link-contact"
                  onClick={() => navigateTo('contact')}
                  className="hover:text-rose-400 transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Policies */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Policies
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  id="footer-link-terms"
                  onClick={() => navigateTo('terms')}
                  className="hover:text-rose-400 transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  id="footer-link-privacy"
                  onClick={() => navigateTo('privacy')}
                  className="hover:text-rose-400 transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  id="footer-link-refund"
                  onClick={() => navigateTo('refund')}
                  className="hover:text-rose-400 transition-colors"
                >
                  Refund Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 mt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px]">
          <p>© {new Date().getFullYear()} RDX SMM PANEL SHOP. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Powered by RDX Cloud Engine</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
