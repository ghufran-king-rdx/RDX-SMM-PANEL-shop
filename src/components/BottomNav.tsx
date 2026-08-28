import React from 'react';
import { useApp, AppPage } from '../context/AppContext';
import {
  ListOrdered,
  Wallet,
  Plus,
  ShoppingBag,
  HeadphonesIcon,
} from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { currentPage, navigateTo } = useApp();

  const handleNav = (page: AppPage) => {
    navigateTo(page);
  };

  return (
    <nav
      id="mobile-bottom-navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-lg border-t border-zinc-800/80 px-2 py-1.5"
      aria-label="Mobile Navigation Bar"
    >
      <div className="flex items-center justify-around max-w-md mx-auto relative">
        {/* Orders */}
        <button
          id="btn-bottom-nav-orders"
          onClick={() => handleNav('my_orders')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            currentPage === 'my_orders' || currentPage === 'order_details'
              ? 'text-rose-400 font-bold'
              : 'text-zinc-400 hover:text-zinc-200 font-medium'
          }`}
        >
          <ListOrdered className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">Orders</span>
        </button>

        {/* Add Funds */}
        <button
          id="btn-bottom-nav-add-funds"
          onClick={() => handleNav('add_funds')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            currentPage === 'add_funds' || currentPage === 'wallet'
              ? 'text-rose-400 font-bold'
              : 'text-zinc-400 hover:text-zinc-200 font-medium'
          }`}
        >
          <Wallet className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">Add Funds</span>
        </button>

        {/* Highlighted Glowing Center "New Order" Button */}
        <div className="relative -top-4 flex flex-col items-center">
          <button
            id="btn-bottom-nav-new-order"
            onClick={() => handleNav('new_order')}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-rose-600 via-rose-500 to-pink-500 text-white shadow-lg shadow-rose-600/40 border-2 border-zinc-950 active:scale-95 transition-transform cursor-pointer"
            aria-label="Place New Order"
          >
            <Plus className="w-6 h-6 stroke-[2.5]" />
          </button>
          <span
            className={`text-[10px] font-bold mt-1 ${
              currentPage === 'new_order' ? 'text-rose-400' : 'text-zinc-300'
            }`}
          >
            New Order
          </span>
        </div>

        {/* Services */}
        <button
          id="btn-bottom-nav-services"
          onClick={() => handleNav('services')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            currentPage === 'services' || currentPage === 'service_details'
              ? 'text-rose-400 font-bold'
              : 'text-zinc-400 hover:text-zinc-200 font-medium'
          }`}
        >
          <ShoppingBag className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">Services</span>
        </button>

        {/* Support */}
        <button
          id="btn-bottom-nav-support"
          onClick={() => handleNav('support')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            currentPage === 'support' || currentPage === 'contact'
              ? 'text-rose-400 font-bold'
              : 'text-zinc-400 hover:text-zinc-200 font-medium'
          }`}
        >
          <HeadphonesIcon className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight">Support</span>
        </button>
      </div>
    </nav>
  );
};
