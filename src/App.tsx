/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AdminProvider } from './context/AdminContext';
import { AdminApp } from './admin/AdminApp';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AddFundsModal } from './components/AddFundsModal';
import { ToastContainer } from './components/ToastContainer';

// Customer Pages
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailsPage } from './pages/ServiceDetailsPage';
import { NewOrderPage } from './pages/NewOrderPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { OrderDetailsPage } from './pages/OrderDetailsPage';
import { WalletPage } from './pages/WalletPage';
import { AddFundsPage } from './pages/AddFundsPage';
import { TransactionsPage } from './pages/TransactionsPage';
import { SupportPage } from './pages/SupportPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { RefundPage } from './pages/RefundPage';

const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'services':
        return <ServicesPage />;
      case 'service_details':
        return <ServiceDetailsPage />;
      case 'new_order':
        return <NewOrderPage />;
      case 'my_orders':
        return <MyOrdersPage />;
      case 'order_details':
        return <OrderDetailsPage />;
      case 'wallet':
        return <WalletPage />;
      case 'add_funds':
        return <AddFundsPage />;
      case 'transactions':
        return <TransactionsPage />;
      case 'support':
        return <SupportPage />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage />;
      case 'login':
        return <LoginPage />;
      case 'register':
        return <RegisterPage />;
      case 'forgot_password':
        return <ForgotPasswordPage />;
      case 'terms':
        return <TermsPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'contact':
        return <ContactPage />;
      case 'about':
        return <AboutPage />;
      case 'faq':
        return <FaqPage />;
      case 'refund':
        return <RefundPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col selection:bg-rose-500 selection:text-white font-sans">
      <Navbar />

      <main className="flex-1 w-full animate-in fade-in duration-200">
        {renderCurrentPage()}
      </main>

      <Footer />

      {/* Global Modals & Overlays (No technical status modals in customer UI) */}
      <AddFundsModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  const [isAdminPath, setIsAdminPath] = useState<boolean>(() => {
    return window.location.pathname.startsWith('/admin');
  });

  useEffect(() => {
    const handleLocationChange = () => {
      setIsAdminPath(window.location.pathname.startsWith('/admin'));
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  if (isAdminPath) {
    return (
      <AdminProvider>
        <AdminApp />
      </AdminProvider>
    );
  }

  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
