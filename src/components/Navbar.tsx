import React, { useState } from 'react';
import { useApp, AppPage } from '../context/AppContext';
import { formatCurrency } from '../utils/format';
import { CurrencyCode } from '../types';
import {
  Home,
  ShoppingBag,
  PlusCircle,
  ListOrdered,
  Wallet,
  HeadphonesIcon,
  User,
  LogOut,
  LogIn,
  UserPlus,
  Menu,
  X,
  Coins,
  CheckCircle2,
  Settings,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    user,
    currency,
    setCurrency,
    setIsAddFundsModalOpen,
    logout,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const currencies: CurrencyCode[] = ['PKR', 'USD', 'EUR', 'INR', 'GBP', 'AED'];

  const navItems: { label: string; page: AppPage; icon: any }[] = [
    { label: 'Home', page: 'home', icon: Home },
    { label: 'Services', page: 'services', icon: ShoppingBag },
    { label: 'New Order', page: 'new_order', icon: PlusCircle },
    { label: 'Orders', page: 'my_orders', icon: ListOrdered },
    { label: 'Add Funds', page: 'add_funds', icon: Wallet },
    { label: 'Support', page: 'support', icon: HeadphonesIcon },
  ];

  const handleNavClick = (page: AppPage) => {
    navigateTo(page);
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-black/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand Logo & Name */}
          <button
            id="btn-brand-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 via-rose-600 to-red-600 flex items-center justify-center shadow-lg shadow-rose-600/20 group-hover:shadow-rose-600/40 transition-all border border-rose-400/30">
              <span className="font-black text-white text-sm tracking-wider font-heading">RDX</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-white font-heading">
                RDX SMM PANEL
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded">
                SHOP
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  id={`nav-link-${item.page}`}
                  onClick={() => handleNavClick(item.page)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30 shadow-xs'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Currency Selector */}
            <div className="relative">
              <button
                id="btn-currency-selector"
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-200 hover:border-zinc-700 transition-colors cursor-pointer"
                title="Change Currency"
              >
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span>{currency}</span>
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-xl bg-zinc-900 border border-zinc-800 shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-1.5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wider border-b border-zinc-800">
                    Currency
                  </div>
                  {currencies.map((curr) => (
                    <button
                      key={curr}
                      id={`btn-select-currency-${curr}`}
                      onClick={() => {
                        setCurrency(curr);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-zinc-800 transition-colors ${
                        currency === curr ? 'text-rose-400 font-bold bg-rose-500/10' : 'text-zinc-300'
                      }`}
                    >
                      <span>{curr}</span>
                      {currency === curr && <CheckCircle2 className="w-3 h-3 text-rose-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Authenticated User or Login/Register */}
            {user ? (
              <div className="flex items-center gap-2">
                {/* Balance Badge */}
                <button
                  id="btn-nav-balance"
                  onClick={() => handleNavClick('add_funds')}
                  className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-rose-500/40 rounded-xl transition-all text-left group"
                  title="Click to Add Funds"
                >
                  <div className="w-5 h-5 rounded-md bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Wallet className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-400 block leading-none">Balance</span>
                    <span className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight">
                      {formatCurrency(user.balance, currency)}
                    </span>
                  </div>
                </button>

                {/* Profile dropdown */}
                <div className="relative">
                  <button
                    id="btn-user-profile-menu"
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center text-zinc-200 transition-colors cursor-pointer"
                    title="User Profile Menu"
                  >
                    <User className="w-4 h-4 text-zinc-300" />
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-xl bg-zinc-900 border border-zinc-800 shadow-2xl py-2 z-50">
                      <div className="px-4 py-2 border-b border-zinc-800">
                        <p className="text-xs font-bold text-white truncate">{user.name}</p>
                        <p className="text-[11px] text-zinc-400 truncate">{user.email}</p>
                      </div>

                      <div className="py-1">
                        <button
                          id="menu-item-profile"
                          onClick={() => handleNavClick('profile')}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-2"
                        >
                          <User className="w-3.5 h-3.5 text-zinc-400" />
                          Profile & API
                        </button>
                        <button
                          id="menu-item-orders"
                          onClick={() => handleNavClick('my_orders')}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-2"
                        >
                          <ListOrdered className="w-3.5 h-3.5 text-zinc-400" />
                          My Orders
                        </button>
                        <button
                          id="menu-item-wallet"
                          onClick={() => handleNavClick('wallet')}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-2"
                        >
                          <Wallet className="w-3.5 h-3.5 text-zinc-400" />
                          Wallet & Transactions
                        </button>
                        <button
                          id="menu-item-settings"
                          onClick={() => handleNavClick('settings')}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-2"
                        >
                          <Settings className="w-3.5 h-3.5 text-zinc-400" />
                          Account Settings
                        </button>
                      </div>

                      <div className="border-t border-zinc-800 pt-1">
                        <button
                          id="menu-item-logout"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            logout();
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-2"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  id="btn-nav-login"
                  onClick={() => handleNavClick('login')}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  Login
                </button>
                <button
                  id="btn-nav-register"
                  onClick={() => handleNavClick('register')}
                  className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-md shadow-rose-600/25 flex items-center gap-1.5 cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Register</span>
                </button>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-800 bg-black/95 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-150">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                id={`mobile-nav-${item.page}`}
                onClick={() => handleNavClick(item.page)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-left transition-colors ${
                  isActive
                    ? 'bg-rose-600/20 text-rose-400 border border-rose-500/30'
                    : 'text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}

          <div className="pt-3 border-t border-zinc-800 flex flex-col gap-2">
            {!user ? (
              <div className="grid grid-cols-2 gap-2">
                <button
                  id="mobile-btn-login"
                  onClick={() => handleNavClick('login')}
                  className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Login
                </button>
                <button
                  id="mobile-btn-register"
                  onClick={() => handleNavClick('register')}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-rose-600/25"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  Register
                </button>
              </div>
            ) : (
              <button
                id="mobile-btn-add-funds"
                onClick={() => handleNavClick('add_funds')}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-600/20"
              >
                <PlusCircle className="w-4 h-4" />
                Add Funds ({formatCurrency(user.balance, currency)})
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
