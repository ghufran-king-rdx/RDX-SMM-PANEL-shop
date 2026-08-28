import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber } from '../utils/format';
import { SmmService, Platform } from '../types';
import {
  Search,
  ShoppingBag,
  Info,
  ShieldCheck,
  Zap,
  Sparkles,
  Instagram,
  Youtube,
  Send,
  Video,
  Facebook,
  Twitter,
  Globe,
  CheckCircle2,
  List,
  LayoutGrid,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { services, currency, navigateTo, setSelectedServiceId } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const categories = [
    { id: 'all', label: 'All Services', platform: 'all', icon: Sparkles },
    { id: 'instagram', label: 'Instagram Marketing', platform: 'instagram', icon: Instagram },
    { id: 'tiktok', label: 'TikTok Marketing', platform: 'tiktok', icon: Video },
    { id: 'youtube', label: 'YouTube Marketing', platform: 'youtube', icon: Youtube },
    { id: 'facebook', label: 'Facebook Marketing', platform: 'facebook', icon: Facebook },
    { id: 'telegram', label: 'Telegram Marketing', platform: 'telegram', icon: Send },
    { id: 'whatsapp', label: 'WhatsApp Marketing', platform: 'other', icon: MessageCircle },
    { id: 'twitter', label: 'X / Twitter Marketing', platform: 'twitter', icon: Twitter },
    { id: 'traffic', label: 'Website Traffic', platform: 'other', icon: Globe },
  ];

  // Filter services
  const filteredServices = services.filter((srv) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      srv.name.toLowerCase().includes(query) ||
      srv.category.toLowerCase().includes(query) ||
      srv.id.toString().includes(query);

    let matchesPlatform = true;
    if (selectedPlatform !== 'all') {
      if (selectedPlatform === 'whatsapp') {
        matchesPlatform = srv.name.toLowerCase().includes('whatsapp') || srv.category.toLowerCase().includes('whatsapp');
      } else if (selectedPlatform === 'traffic') {
        matchesPlatform = srv.name.toLowerCase().includes('traffic') || srv.category.toLowerCase().includes('traffic') || srv.platform === 'other';
      } else {
        matchesPlatform = srv.platform === selectedPlatform;
      }
    }

    const matchesCategory = selectedCategory === 'all' || srv.category === selectedCategory;

    return matchesSearch && matchesPlatform && matchesCategory;
  });

  const handleOrder = (service: SmmService) => {
    setSelectedServiceId(service.id);
    navigateTo('new_order');
  };

  const handleDetails = (service: SmmService) => {
    setSelectedServiceId(service.id);
    navigateTo('service_details');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-widest font-heading">
              Services Catalog
            </span>
            <span className="text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full font-mono">
              {filteredServices.length} Active Services
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Social Media Marketing Services
          </h1>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl">
            Browse our full catalog of marketing campaigns. Select any service to place an instant order with live rate calculations.
          </p>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-1">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'table' ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-400 hover:text-white'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">Table</span>
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'cards' ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-400 hover:text-white'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category / Platform Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedPlatform === cat.id;
          return (
            <button
              key={cat.id}
              id={`service-cat-${cat.id}`}
              onClick={() => {
                setSelectedPlatform(cat.id);
                setSelectedCategory('all');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
        <input
          id="input-services-search"
          type="text"
          placeholder="Search by service name, ID #, or platform (e.g. Followers, Views, Telegram)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-500 transition-colors"
        />
      </div>

      {/* Main Services Presentation */}
      {filteredServices.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 text-zinc-400 space-y-3">
          <p className="text-sm font-semibold text-white">No services found matching your criteria</p>
          <p className="text-xs">Try searching with different keywords or switch the platform filter to All Services.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedPlatform('all');
              setSelectedCategory('all');
            }}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'table' ? (
        /* SMM TABLE VIEW */
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden shadow-xl">
          {/* Desktop SMM Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900 border-b border-zinc-800 text-zinc-400 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4 w-16">ID</th>
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4 w-28">Min</th>
                  <th className="py-3 px-4 w-28">Max</th>
                  <th className="py-3 px-4 w-36">Price / 1k</th>
                  <th className="py-3 px-4 text-right w-36">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70 text-zinc-300">
                {filteredServices.map((srv) => (
                  <tr
                    key={srv.id}
                    className="hover:bg-zinc-800/40 transition-colors group"
                  >
                    <td className="py-3.5 px-4 font-mono text-zinc-500 font-medium">
                      #{String(srv.id).padStart(3, '0')}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-white group-hover:text-rose-300 transition-colors">
                            {srv.name}
                          </span>
                          {srv.refill && (
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.2 rounded font-mono">
                              {srv.refillDays ? `${srv.refillDays}D Refill` : 'Refill'}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 line-clamp-1">
                          {srv.description}
                        </p>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-zinc-300">{formatNumber(srv.min)}</td>
                    <td className="py-3.5 px-4 font-mono text-zinc-300">{formatNumber(srv.max)}</td>
                    <td className="py-3.5 px-4 font-bold text-rose-400 font-mono text-sm">
                      {formatCurrency(srv.rate, currency)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          id={`btn-details-${srv.id}`}
                          onClick={() => handleDetails(srv)}
                          className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          title="View Details"
                        >
                          <Info className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`btn-order-${srv.id}`}
                          onClick={() => handleOrder(srv)}
                          className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
                        >
                          Order
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards for Table Mode */}
          <div className="md:hidden divide-y divide-zinc-800/80 p-2">
            {filteredServices.map((srv) => (
              <div key={srv.id} className="p-3.5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 block">
                      #{String(srv.id).padStart(3, '0')} · {srv.category}
                    </span>
                    <h4 className="text-xs font-bold text-white leading-snug">{srv.name}</h4>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-bold text-rose-400 font-mono block">
                      {formatCurrency(srv.rate, currency)}
                    </span>
                    <span className="text-[10px] text-zinc-500">per 1k</span>
                  </div>
                </div>

                <p className="text-[11px] text-zinc-400 line-clamp-2">{srv.description}</p>

                <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/50">
                  <div>
                    Min: <span className="text-white font-mono">{formatNumber(srv.min)}</span> · Max:{' '}
                    <span className="text-white font-mono">{formatNumber(srv.max)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDetails(srv)}
                      className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 text-xs"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => handleOrder(srv)}
                      className="px-3.5 py-1 rounded-lg bg-rose-600 text-white font-bold text-xs"
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* GRID / CARDS VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((srv) => (
            <div
              key={srv.id}
              className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                    #{String(srv.id).padStart(3, '0')}
                  </span>
                  <span className="text-xs font-bold text-rose-400 font-mono">
                    {formatCurrency(srv.rate, currency)} <span className="text-[10px] text-zinc-500 font-normal">/ 1k</span>
                  </span>
                </div>

                <h3 className="text-xs font-bold text-white group-hover:text-rose-400 transition-colors leading-snug">
                  {srv.name}
                </h3>

                <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-3">
                  {srv.description}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-800/80 space-y-3">
                <div className="grid grid-cols-2 text-[11px] text-zinc-400">
                  <div>Min: <span className="text-white font-mono">{formatNumber(srv.min)}</span></div>
                  <div>Max: <span className="text-white font-mono">{formatNumber(srv.max)}</span></div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleDetails(srv)}
                    className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs transition-colors"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleOrder(srv)}
                    className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-sm shadow-rose-600/20 transition-all"
                  >
                    Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
