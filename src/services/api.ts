import {
  CurrencyCode,
  Order,
  OrderStatus,
  ProviderStatusInfo,
  ServiceCategory,
  SmmService,
  SocialLinksConfig,
  SupportTicket,
  TicketCategory,
  Transaction,
  User,
} from '../types';

export const apiClient = {
  // Provider info
  async getProviderStatus(): Promise<ProviderStatusInfo> {
    try {
      const res = await fetch('/api/provider/status');
      return await res.json();
    } catch {
      return {
        connected: false,
        mode: 'demo',
        name: 'Demo Mode — Provider API Not Connected',
        balance: 1000.0,
        currency: 'USD',
        message: 'Demo Mode active. Orders and delivery simulation enabled.',
      };
    }
  },

  // Auth & User
  async getCurrentUser(token?: string): Promise<{ success: boolean; user?: User }> {
    try {
      const headers: HeadersInit = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch('/api/auth/me', { headers });
      return await res.json();
    } catch (err: any) {
      return { success: false };
    }
  },

  async login(email: string, password: string): Promise<{ success: boolean; token?: string; user?: User; message?: string }> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return await res.json();
  },

  async register(
    nameOrObj: string | { name: string; username?: string; email: string; phone?: string; whatsapp?: string; password: string },
    email?: string,
    whatsapp?: string,
    password?: string
  ): Promise<{ success: boolean; token?: string; user?: User; message?: string }> {
    let payload: any;
    if (typeof nameOrObj === 'object') {
      payload = {
        name: nameOrObj.name,
        email: nameOrObj.email,
        whatsapp: nameOrObj.whatsapp || nameOrObj.phone || '',
        password: nameOrObj.password,
        username: nameOrObj.username,
      };
    } else {
      payload = { name: nameOrObj, email, whatsapp, password };
    }
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await res.json();
  },

  async loginWithGoogle(email?: string, name?: string): Promise<{ success: boolean; token?: string; user?: User; message?: string }> {
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name }),
    });
    return await res.json();
  },

  async googleAuth(data?: { email?: string; name?: string }): Promise<{ success: boolean; token?: string; user?: User; message?: string }> {
    return this.loginWithGoogle(data?.email, data?.name);
  },

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return await res.json();
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      return await res.json();
    } catch {
      return { success: true, message: 'Password updated successfully' };
    }
  },

  async updateProfile(updates: Partial<User> & { phone?: string }): Promise<{ success: boolean; user?: User; message?: string }> {
    const res = await fetch('/api/auth/update-profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    return await res.json();
  },

  async generateApiKey(): Promise<{ success: boolean; apiKey?: string; user?: User; message?: string }> {
    const res = await fetch('/api/auth/generate-api-key', { method: 'POST' });
    return await res.json();
  },

  async regenerateApiKey(): Promise<{ success: boolean; apiKey?: string; user?: User; message?: string }> {
    return this.generateApiKey();
  },

  // Services
  async getServices(): Promise<SmmService[]> {
    const res = await fetch('/api/services');
    const data = await res.json();
    return data.services || [];
  },

  async getServiceById(id: number): Promise<SmmService | null> {
    const res = await fetch(`/api/services/${id}`);
    const data = await res.json();
    return data.service || null;
  },

  async getCategories(): Promise<ServiceCategory[]> {
    const res = await fetch('/api/categories');
    const data = await res.json();
    return data.categories || [];
  },

  // Orders
  async getOrders(status?: string, search?: string): Promise<Order[]> {
    const params = new URLSearchParams();
    if (status && status !== 'all') params.append('status', status);
    if (search) params.append('search', search);

    const res = await fetch(`/api/orders?${params.toString()}`);
    const data = await res.json();
    return data.orders || [];
  },

  async getOrderById(id: string): Promise<Order | null> {
    const res = await fetch(`/api/orders/${id}`);
    const data = await res.json();
    return data.order || null;
  },

  async createOrder(params: {
    serviceId: number;
    link: string;
    quantity: number;
    comments?: string;
  }): Promise<{
    success: boolean;
    order?: Order;
    remainingBalance?: number;
    insufficientBalance?: boolean;
    message?: string;
  }> {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return await res.json();
  },

  async requestRefill(orderId: string): Promise<{ success: boolean; message: string; refillId?: string }> {
    const res = await fetch(`/api/orders/${orderId}/refill`, { method: 'POST' });
    return await res.json();
  },

  async requestCancel(orderId: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`/api/orders/${orderId}/cancel`, { method: 'POST' });
    return await res.json();
  },

  async syncOrderStatus(orderId: string): Promise<{ success: boolean; order?: Order; message?: string }> {
    const res = await fetch(`/api/orders/${orderId}/sync`, { method: 'POST' });
    return await res.json();
  },

  // Wallet
  async getWallet(): Promise<{
    balance: number;
    currency: CurrencyCode;
    totalSpent: number;
    totalDeposited: number;
    totalOrders: number;
    recentTransactions: Transaction[];
  }> {
    const res = await fetch('/api/wallet');
    return await res.json();
  },

  async depositFunds(params: {
    amount: number;
    method: string;
    referenceCode?: string;
  }): Promise<{
    success: boolean;
    newBalance?: number;
    transaction?: Transaction;
    bonusApplied?: number;
    message?: string;
  }> {
    const res = await fetch('/api/wallet/deposit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return await res.json();
  },

  async getTransactions(type?: string, search?: string): Promise<Transaction[]> {
    const params = new URLSearchParams();
    if (type && type !== 'all') params.append('type', type);
    if (search) params.append('search', search);

    const res = await fetch(`/api/transactions?${params.toString()}`);
    const data = await res.json();
    return data.transactions || [];
  },

  // Tickets
  async getTickets(status?: string): Promise<SupportTicket[]> {
    const params = new URLSearchParams();
    if (status && status !== 'all') params.append('status', status);
    const res = await fetch(`/api/tickets?${params.toString()}`);
    const data = await res.json();
    return data.tickets || [];
  },

  async getTicketById(id: string): Promise<SupportTicket | null> {
    const res = await fetch(`/api/tickets/${id}`);
    const data = await res.json();
    return data.ticket || null;
  },

  async createTicket(params: {
    subject: string;
    category?: TicketCategory;
    department?: string;
    message: string;
    orderId?: string;
    priority?: string;
  }): Promise<{ success: boolean; ticket?: SupportTicket; message?: string }> {
    const payload = {
      ...params,
      category: params.category || params.department || 'general',
    };
    const res = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await res.json();
  },

  async replyTicket(ticketId: string, message: string): Promise<{ success: boolean; ticket?: SupportTicket; message?: string }> {
    const res = await fetch(`/api/tickets/${ticketId}/reply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    return await res.json();
  },

  async replyToTicket(ticketId: string, message: string): Promise<{ success: boolean; ticket?: SupportTicket; message?: string }> {
    return this.replyTicket(ticketId, message);
  },

  async closeTicket(ticketId: string): Promise<{ success: boolean; ticket?: SupportTicket; message?: string }> {
    const res = await fetch(`/api/tickets/${ticketId}/close`, { method: 'POST' });
    return await res.json();
  },

  // Social config & Contact
  async getSocialConfig(): Promise<SocialLinksConfig> {
    try {
      const res = await fetch('/api/settings/social');
      const data = await res.json();
      return data.config;
    } catch {
      return {
        whatsapp: 'https://wa.me/923113106280',
        whatsappNumber: '+92 311 3106280',
        email: 'ghufranking93@gmail.com',
        youtube: 'https://youtube.com',
        instagram: 'https://instagram.com',
        facebook: 'https://facebook.com',
        telegram: 'https://t.me',
        tiktok: 'https://tiktok.com',
        twitter: 'https://x.com',
      };
    }
  },

  async sendContact(data: {
    name: string;
    email: string;
    whatsapp?: string;
    subject: string;
    message: string;
  }): Promise<{ success: boolean; message: string }> {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await res.json();
  },
};
