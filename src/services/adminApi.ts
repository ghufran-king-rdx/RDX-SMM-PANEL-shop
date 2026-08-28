import {
  AdminDashboardStats,
  AdminUser,
  AuditLog,
  GeneralSettingsConfig,
  Order,
  PaymentGatewayOption,
  ServiceCategory,
  SiteContentConfig,
  SmmService,
  SocialLinksConfig,
  SupportTicket,
  Transaction,
  User,
} from '../types';

class AdminApiClient {
  private getHeaders(): HeadersInit {
    const token = localStorage.getItem('rdx_admin_token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }

  // Auth
  async login(username: string, password: string): Promise<{ success: boolean; token?: string; admin?: AdminUser; message?: string }> {
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('rdx_admin_token', data.token);
      }
      return data;
    } catch (err: any) {
      return { success: false, message: err?.message || 'Network error logging into Admin Panel.' };
    }
  }

  async getMe(): Promise<{ success: boolean; admin?: AdminUser }> {
    try {
      const res = await fetch('/api/admin/auth/me', {
        headers: this.getHeaders(),
      });
      if (!res.ok) return { success: false };
      return await res.json();
    } catch {
      return { success: false };
    }
  }

  async logout(): Promise<void> {
    try {
      await fetch('/api/admin/auth/logout', {
        method: 'POST',
        headers: this.getHeaders(),
      });
    } finally {
      localStorage.removeItem('rdx_admin_token');
    }
  }

  // Dashboard Stats
  async getDashboardStats(): Promise<{ success: boolean; stats?: AdminDashboardStats }> {
    const res = await fetch('/api/admin/dashboard/stats', { headers: this.getHeaders() });
    return await res.json();
  }

  // Users
  async getUsers(params?: { search?: string; status?: string }): Promise<{ success: boolean; users: User[] }> {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.status) query.set('status', params.status);
    const res = await fetch(`/api/admin/users?${query.toString()}`, { headers: this.getHeaders() });
    return await res.json();
  }

  async getUserDetails(id: string): Promise<{ success: boolean; user: User; orders: Order[]; transactions: Transaction[]; tickets: SupportTicket[] }> {
    const res = await fetch(`/api/admin/users/${id}`, { headers: this.getHeaders() });
    return await res.json();
  }

  async createUser(user: Partial<User>): Promise<{ success: boolean; user?: User; message?: string }> {
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(user),
    });
    return await res.json();
  }

  async suspendUser(id: string): Promise<{ success: boolean; user?: User; message?: string }> {
    const res = await fetch(`/api/admin/users/${id}/suspend`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return await res.json();
  }

  async activateUser(id: string): Promise<{ success: boolean; user?: User; message?: string }> {
    const res = await fetch(`/api/admin/users/${id}/activate`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return await res.json();
  }

  // Services
  async getServices(): Promise<{ success: boolean; services: SmmService[] }> {
    const res = await fetch('/api/admin/services', { headers: this.getHeaders() });
    return await res.json();
  }

  async createService(service: Partial<SmmService>): Promise<{ success: boolean; service?: SmmService; message?: string }> {
    const res = await fetch('/api/admin/services', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(service),
    });
    return await res.json();
  }

  async updateService(id: number, updates: Partial<SmmService>): Promise<{ success: boolean; service?: SmmService; message?: string }> {
    const res = await fetch(`/api/admin/services/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });
    return await res.json();
  }

  async toggleService(id: number): Promise<{ success: boolean; service?: SmmService; message?: string }> {
    const res = await fetch(`/api/admin/services/${id}/toggle`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return await res.json();
  }

  async deleteService(id: number): Promise<{ success: boolean; message?: string }> {
    const res = await fetch(`/api/admin/services/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return await res.json();
  }

  // Categories
  async getCategories(): Promise<{ success: boolean; categories: ServiceCategory[] }> {
    const res = await fetch('/api/admin/categories', { headers: this.getHeaders() });
    return await res.json();
  }

  async createCategory(cat: Partial<ServiceCategory>): Promise<{ success: boolean; category?: ServiceCategory; message?: string }> {
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(cat),
    });
    return await res.json();
  }

  async updateCategory(id: string, updates: Partial<ServiceCategory>): Promise<{ success: boolean; category?: ServiceCategory; message?: string }> {
    const res = await fetch(`/api/admin/categories/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });
    return await res.json();
  }

  async deleteCategory(id: string): Promise<{ success: boolean; message?: string }> {
    const res = await fetch(`/api/admin/categories/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return await res.json();
  }

  // Orders
  async getOrders(params?: { search?: string; status?: string; platform?: string }): Promise<{ success: boolean; orders: Order[] }> {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.status) query.set('status', params.status);
    if (params?.platform) query.set('platform', params.platform);
    const res = await fetch(`/api/admin/orders?${query.toString()}`, { headers: this.getHeaders() });
    return await res.json();
  }

  async updateOrderStatus(id: string, updates: { status: string; remains?: number; startCount?: number }): Promise<{ success: boolean; order?: Order; message?: string }> {
    const res = await fetch(`/api/admin/orders/${id}/status`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });
    return await res.json();
  }

  async syncOrder(id: string): Promise<{ success: boolean; order?: Order; message?: string }> {
    const res = await fetch(`/api/admin/orders/${id}/sync`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return await res.json();
  }

  // Wallets & Transactions
  async getTransactions(): Promise<{ success: boolean; transactions: Transaction[] }> {
    const res = await fetch('/api/admin/wallets/transactions', { headers: this.getHeaders() });
    return await res.json();
  }

  async adjustWallet(params: { userId: string; amount: number; reason: string }): Promise<{ success: boolean; user?: User; transaction?: Transaction; message?: string }> {
    const res = await fetch('/api/admin/wallets/adjust', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    });
    return await res.json();
  }

  // Provider API
  async getProviderInfo(): Promise<{ success: boolean; provider: any }> {
    const res = await fetch('/api/admin/provider-api', { headers: this.getHeaders() });
    return await res.json();
  }

  async testProvider(): Promise<{ success: boolean; status: any; message: string }> {
    const res = await fetch('/api/admin/provider-api/test', {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return await res.json();
  }

  async syncAllProviderOrders(): Promise<{ success: boolean; syncedCount: number; message: string }> {
    const res = await fetch('/api/admin/provider-api/sync-all', {
      method: 'POST',
      headers: this.getHeaders(),
    });
    return await res.json();
  }

  // Payments
  async getPaymentGateways(): Promise<{ success: boolean; gateways: PaymentGatewayOption[] }> {
    const res = await fetch('/api/admin/payments/gateways', { headers: this.getHeaders() });
    return await res.json();
  }

  async updatePaymentGateway(id: string, updates: Partial<PaymentGatewayOption>): Promise<{ success: boolean; gateway?: PaymentGatewayOption; message?: string }> {
    const res = await fetch(`/api/admin/payments/gateways/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });
    return await res.json();
  }

  // Tickets
  async getTickets(params?: { search?: string; status?: string }): Promise<{ success: boolean; tickets: SupportTicket[] }> {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.status) query.set('status', params.status);
    const res = await fetch(`/api/admin/tickets?${query.toString()}`, { headers: this.getHeaders() });
    return await res.json();
  }

  async replyTicket(id: string, message: string, status?: string): Promise<{ success: boolean; ticket?: SupportTicket; message?: string }> {
    const res = await fetch(`/api/admin/tickets/${id}/reply`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ message, status }),
    });
    return await res.json();
  }

  async updateTicketStatus(id: string, status: string): Promise<{ success: boolean; ticket?: SupportTicket; message?: string }> {
    const res = await fetch(`/api/admin/tickets/${id}/status`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify({ status }),
    });
    return await res.json();
  }

  // Content CMS
  async getContent(): Promise<{ success: boolean; content: SiteContentConfig }> {
    const res = await fetch('/api/admin/content', { headers: this.getHeaders() });
    return await res.json();
  }

  async updateContent(content: Partial<SiteContentConfig>): Promise<{ success: boolean; content?: SiteContentConfig; message?: string }> {
    const res = await fetch('/api/admin/content', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(content),
    });
    return await res.json();
  }

  // Social Links
  async getSocialLinks(): Promise<{ success: boolean; socialConfig: SocialLinksConfig }> {
    const res = await fetch('/api/admin/social-links', { headers: this.getHeaders() });
    return await res.json();
  }

  async updateSocialLinks(links: Partial<SocialLinksConfig>): Promise<{ success: boolean; socialConfig?: SocialLinksConfig; message?: string }> {
    const res = await fetch('/api/admin/social-links', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(links),
    });
    return await res.json();
  }

  // Settings
  async getSettings(): Promise<{ success: boolean; settings: GeneralSettingsConfig }> {
    const res = await fetch('/api/admin/settings', { headers: this.getHeaders() });
    return await res.json();
  }

  async updateSettings(settings: Partial<GeneralSettingsConfig>): Promise<{ success: boolean; settings?: GeneralSettingsConfig; message?: string }> {
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(settings),
    });
    return await res.json();
  }

  // Audit Logs
  async getAuditLogs(params?: { search?: string; action?: string }): Promise<{ success: boolean; auditLogs: AuditLog[] }> {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.action) query.set('action', params.action);
    const res = await fetch(`/api/admin/audit-logs?${query.toString()}`, { headers: this.getHeaders() });
    return await res.json();
  }
}

export const adminApiClient = new AdminApiClient();
