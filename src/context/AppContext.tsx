import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CurrencyCode,
  Order,
  ProviderStatusInfo,
  ServiceCategory,
  SmmService,
  SocialLinksConfig,
  SupportTicket,
  Transaction,
  User,
} from '../types';
import { apiClient } from '../services/api';

export type AppPage =
  | 'home'
  | 'services'
  | 'service_details'
  | 'new_order'
  | 'my_orders'
  | 'order_details'
  | 'wallet'
  | 'add_funds'
  | 'transactions'
  | 'support'
  | 'profile'
  | 'settings'
  | 'login'
  | 'register'
  | 'forgot_password'
  | 'terms'
  | 'privacy'
  | 'contact'
  | 'about'
  | 'faq'
  | 'refund';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
}

interface AppContextType {
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
  navigateTo: (page: AppPage, state?: any) => void;
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  currency: CurrencyCode;
  setCurrency: (curr: CurrencyCode) => void;
  providerStatus: ProviderStatusInfo;
  services: SmmService[];
  categories: ServiceCategory[];
  orders: Order[];
  transactions: Transaction[];
  tickets: SupportTicket[];
  socialConfig: SocialLinksConfig;
  selectedServiceId: number | null;
  setSelectedServiceId: (id: number | null) => void;
  selectedOrderId: string | null;
  setSelectedOrderId: (id: string | null) => void;
  selectedTicketId: string | null;
  setSelectedTicketId: (id: string | null) => void;
  isLoading: boolean;
  refreshData: () => Promise<void>;
  showToast: (title: string, message?: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  toasts: Toast[];
  removeToast: (id: string) => void;
  isAddFundsModalOpen: boolean;
  setIsAddFundsModalOpen: (open: boolean) => void;
  isProviderModalOpen: boolean;
  setIsProviderModalOpen: (open: boolean) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [user, setUser] = useState<User | null>(null);
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [providerStatus, setProviderStatus] = useState<ProviderStatusInfo>({
    connected: false,
    mode: 'demo',
    name: 'Demo Mode — Provider API Not Connected',
    message: 'Demo Mode active.',
  });

  const [services, setServices] = useState<SmmService[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [socialConfig, setSocialConfig] = useState<SocialLinksConfig>({
    whatsapp: 'https://wa.me/923113106280',
    whatsappNumber: '+92 311 3106280',
    email: 'ghufranking93@gmail.com',
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    telegram: 'https://t.me',
    tiktok: 'https://tiktok.com',
    twitter: 'https://x.com',
  });

  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isAddFundsModalOpen, setIsAddFundsModalOpen] = useState<boolean>(false);
  const [isProviderModalOpen, setIsProviderModalOpen] = useState<boolean>(false);

  const showToast = useCallback(
    (title: string, message?: string, type: 'success' | 'error' | 'info' | 'warning' = 'success') => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, title, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setCurrency = (curr: CurrencyCode) => {
    setCurrencyState(curr);
    if (user) {
      apiClient.updateProfile({ currency: curr });
    }
  };

  const refreshData = useCallback(async () => {
    try {
      const [uRes, pStatus, sList, cList, oList, tList, tickList, sCfg] = await Promise.all([
        apiClient.getCurrentUser(),
        apiClient.getProviderStatus(),
        apiClient.getServices(),
        apiClient.getCategories(),
        apiClient.getOrders(),
        apiClient.getTransactions(),
        apiClient.getTickets(),
        apiClient.getSocialConfig(),
      ]);

      if (uRes.user) {
        setUser(uRes.user);
        if (uRes.user.currency) {
          setCurrencyState(uRes.user.currency);
        }
      }
      setProviderStatus(pStatus);
      setServices(sList);
      setCategories(cList);
      setOrders(oList);
      setTransactions(tList);
      setTickets(tickList);
      setSocialConfig(sCfg);
    } catch (err) {
      console.error('Error loading SMM panel data:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const navigateTo = (page: AppPage, state?: any) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (state?.serviceId) setSelectedServiceId(state.serviceId);
    if (state?.orderId) setSelectedOrderId(state.orderId);
    if (state?.ticketId) setSelectedTicketId(state.ticketId);
    setCurrentPage(page);
  };

  const logout = () => {
    setUser(null);
    showToast('Logged Out', 'You have been signed out successfully.', 'info');
    setCurrentPage('home');
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        navigateTo,
        user,
        setUser,
        currency,
        setCurrency,
        providerStatus,
        services,
        categories,
        orders,
        transactions,
        tickets,
        socialConfig,
        selectedServiceId,
        setSelectedServiceId,
        selectedOrderId,
        setSelectedOrderId,
        selectedTicketId,
        setSelectedTicketId,
        isLoading,
        refreshData,
        showToast,
        toasts,
        removeToast,
        isAddFundsModalOpen,
        setIsAddFundsModalOpen,
        isProviderModalOpen,
        setIsProviderModalOpen,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
