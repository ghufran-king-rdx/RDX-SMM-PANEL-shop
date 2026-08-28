import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Mail,
  Search,
  Zap,
  ShoppingBag,
  Wallet,
  Clock,
  ShieldCheck,
  PhoneCall,
} from 'lucide-react';

interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FaqPage: React.FC = () => {
  const { navigateTo } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq_1');

  const faqs: FaqItem[] = [
    {
      id: 'faq_1',
      category: 'General',
      question: 'What is an SMM panel?',
      answer:
        'An SMM (Social Media Marketing) panel is an online platform where users, content creators, digital marketers, and agencies can purchase promotional marketing services for platforms such as Instagram, TikTok, YouTube, Telegram, Facebook, X (Twitter), and Website Traffic. It allows you to conveniently organize and scale promotional campaigns for your online presence from a single dashboard.',
    },
    {
      id: 'faq_2',
      category: 'Ordering',
      question: 'How do I place an order?',
      answer:
        'Placing an order is simple: 1) Go to the "New Order" page or click "Order" next to any service on the Services page. 2) Select your desired service. 3) Paste your public profile or post URL into the Link field. 4) Enter the quantity you wish to order. 5) Review the total price and click "Place Order". Your order will be immediately queued for processing.',
    },
    {
      id: 'faq_3',
      category: 'Billing',
      question: 'How do I add funds?',
      answer:
        'Navigate to the "Add Funds" page in your wallet section. Select your preferred payment method—we support Pakistan instant mobile gateways (JazzCash, EasyPaisa), Crypto / Binance Pay (USDT TRC20/BEP20), Debit/Credit Cards, and manual Bank Wire Transfer. Enter your desired deposit amount, follow the payment instructions, and your wallet balance will be updated.',
    },
    {
      id: 'faq_4',
      category: 'Orders',
      question: 'How can I track my order?',
      answer:
        'You can view and monitor all your active and past orders by clicking "My Orders" in the navigation bar. Each order shows its unique Order ID, Service name, target Link, Quantity, Remainder, and live status badge (Pending, Processing, Completed, Partial, Cancelled, or Refunded).',
    },
    {
      id: 'faq_5',
      category: 'Delivery',
      question: 'How long does an order take?',
      answer:
        'Delivery times vary depending on the specific service, order size, and platform queue. Most services initiate processing within 2 to 15 minutes, while completion can range from a few minutes for smaller promotional packages to several hours or days for large volume campaigns. Please check the estimated speed on the service description prior to ordering.',
    },
    {
      id: 'faq_6',
      category: 'Support',
      question: 'Can I contact support?',
      answer:
        'Yes, our customer support team is available 24/7. You can reach out directly via WhatsApp at +92 311 3106280 (https://wa.me/923113106280) for instant chat assistance, email us at ghufranking93@gmail.com, or open an official support ticket in the Support Center.',
    },
    {
      id: 'faq_7',
      category: 'Pricing',
      question: 'Are prices fixed?',
      answer:
        'All prices listed in the Services catalog are displayed per 1,000 units (Rate per 1k) in your selected currency (PKR, USD, etc.). Prices are competitive and managed directly by our administration. Service rates, delivery times, and availability depend on the selected service and provider conditions, and any updates are reflected live in the catalogue.',
    },
    {
      id: 'faq_8',
      category: 'Safety',
      question: 'Do you require my social media account passwords?',
      answer:
        'No, never! We strictly require only the public link or handle (e.g. https://instagram.com/username or your post URL). We will never ask for your account password or private login details.',
    },
    {
      id: 'faq_9',
      category: 'Orders',
      question: 'What happens if my order cannot be completed?',
      answer:
        'If an order is marked as Cancelled or Partial due to technical reasons or a broken URL, the unused funds for the remaining quantity are automatically credited back to your account wallet balance immediately.',
    },
  ];

  const categories = ['all', 'General', 'Ordering', 'Billing', 'Orders', 'Delivery', 'Support', 'Pricing', 'Safety'];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
          <HelpCircle className="w-3.5 h-3.5" />
          Frequently Asked Questions
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-neutral-300 max-w-xl mx-auto">
          Find answers to common questions about services, ordering, wallet deposits, delivery timelines, and support.
        </p>
      </div>

      {/* Search and Category Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search questions (e.g. how to order, deposit, delivery time)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-neutral-900/80 border border-neutral-800 rounded-xl text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-rose-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All Questions' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 text-neutral-400 text-xs">
            No matching questions found. Try searching for something else or contact our support team.
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-neutral-900/90 border-rose-500/40'
                    : 'bg-neutral-900/40 border-neutral-800/80 hover:border-neutral-700'
                }`}
              >
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="text-sm font-bold text-white leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'bg-rose-500/20 text-rose-400 rotate-180' : 'bg-neutral-800 text-neutral-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-neutral-800/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Quick Help & WhatsApp Box */}
      <div className="p-6 sm:p-8 rounded-2xl bg-neutral-900/70 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-base font-bold text-white font-heading">
            Still have questions?
          </h3>
          <p className="text-xs text-neutral-400 max-w-md">
            Our support team is active 24/7. Reach out via WhatsApp or submit a support ticket.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            id="faq-btn-whatsapp"
            href="https://wa.me/923113106280"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-md shadow-emerald-600/20"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
          <button
            id="faq-btn-contact"
            onClick={() => navigateTo('contact')}
            className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs border border-neutral-700 transition-all"
          >
            Contact Page
          </button>
        </div>
      </div>
    </div>
  );
};
