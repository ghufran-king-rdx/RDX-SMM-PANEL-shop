export type Platform =
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'facebook'
  | 'telegram'
  | 'twitter'
  | 'spotify'
  | 'threads'
  | 'other';

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'completed'
  | 'partial'
  | 'cancelled'
  | 'refunded'
  | 'failed';

export type TicketStatus =
  | 'open'
  | 'pending'
  | 'resolved'
  | 'closed'
  | 'answered'
  | 'customer_reply';

export type TicketPriority = 'normal' | 'low' | 'medium' | 'high' | 'urgent';

export type TicketCategory =
  | 'order_issue'
  | 'payment_deposit'
  | 'refill_request'
  | 'service_inquiry'
  | 'bug_report'
  | 'other'
  | 'Order Inquiry & Refill'
  | 'Payment & Deposit'
  | 'API & Reseller Integration'
  | 'General Support'
  | 'Order & Refill Support'
  | 'Billing & Deposit Issue'
  | 'Bulk Order & Reseller API'
  | 'General Inquiry'
  | string;

export type TransactionType =
  | 'deposit'
  | 'order_charge'
  | 'refund'
  | 'bonus'
  | 'adjustment';

export type CurrencyCode = 'USD' | 'PKR' | 'EUR' | 'INR' | 'GBP' | 'AED';
export type Currency = CurrencyCode;

export interface User {
  id: string;
  name: string;
  username?: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  balance: number;
  currency: CurrencyCode;
  apiKey: string;
  tier?: string;
  twoFactorEnabled?: boolean;
  notifications?: {
    orderUpdates: boolean;
    depositUpdates: boolean;
    ticketReplies: boolean;
    newsletter: boolean;
  };
  totalSpent?: number;
  totalOrders?: number;
  createdAt?: string;
}

export interface SmmService {
  id: number;
  name: string;
  platform: Platform;
  category: string;
  rate: number; // Price per 1000 in USD
  min: number;
  max: number;
  description: string;
  avgTime: string;
  refill: boolean;
  refillDays?: number;
  cancelable: boolean;
  status: 'active' | 'maintenance' | 'disabled';
  speed: string;
  guaranteed: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  platform: Platform;
  iconName: string;
  serviceCount: number;
}

export interface Order {
  id: string;
  userId: string;
  serviceId: number;
  serviceName: string;
  platform: Platform;
  category: string;
  link: string;
  quantity: number;
  charge: number; // in USD
  status: OrderStatus;
  startCount: number;
  remains: number;
  runs: number;
  comments?: string;
  refillRequested?: boolean;
  refillStatus?: 'eligible' | 'requested' | 'refilling' | 'not_eligible';
  createdAt: string;
  updatedAt: string;
  providerId?: string;
  isDemo: boolean;
  history?: Array<{
    status: OrderStatus;
    timestamp: string;
    note?: string;
  }>;
}

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number; // in USD (+ or -)
  balanceBefore: number;
  balanceAfter: number;
  description: string;
  referenceId?: string;
  paymentMethod?: string;
  status: 'completed' | 'pending' | 'failed';
  createdAt: string;
}

export interface TicketMessage {
  id: string;
  sender?: 'user' | 'support';
  senderRole?: 'user' | 'staff';
  senderName: string;
  message: string;
  attachments?: string[];
  createdAt?: string;
  timestamp?: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  subject: string;
  category?: TicketCategory;
  department?: string;
  orderId?: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export interface SocialLinksConfig {
  whatsapp: string;
  whatsappNumber: string;
  email: string;
  youtube: string;
  instagram: string;
  facebook: string;
  telegram: string;
  tiktok: string;
  twitter: string;
}

export interface ProviderStatusInfo {
  connected: boolean;
  mode: 'demo' | 'live';
  name: string;
  balance?: number;
  currency?: string;
  message: string;
}

export interface PaymentGatewayOption {
  id: string;
  name: string;
  category: 'card' | 'crypto' | 'pakistan_local' | 'bank' | 'wallet';
  minAmount: number;
  maxAmount: number;
  feePercent: number;
  bonusPercent: number;
  instructions: string;
  popular?: boolean;
  enabled?: boolean;
  apiKeyConfigured?: boolean;
  fields?: Array<{
    name: string;
    label: string;
    type: 'text' | 'file';
    required: boolean;
    placeholder?: string;
  }>;
}

// ----------------------------------------------------
// ADMIN TYPES
// ----------------------------------------------------

export type AdminRole = 'super_admin' | 'admin' | 'support_agent' | 'manager';

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  email: string;
  role: AdminRole;
  avatar?: string;
  lastLogin?: string;
  createdAt: string;
}

export interface AdminDashboardStats {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  totalOrders: number;
  pendingOrders: number;
  processingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalDeposits: number;
  openTickets: number;
  pendingTickets: number;
  totalRevenueUSD: number;
  isDemoMode: boolean;
  providerConnected: boolean;
  databaseConnected: boolean;
  gatewaysConfigured: number;
}

export type AuditActionType =
  | 'admin_login'
  | 'admin_logout'
  | 'user_suspend'
  | 'user_activate'
  | 'user_create'
  | 'service_create'
  | 'service_edit'
  | 'service_delete'
  | 'service_toggle'
  | 'order_status_change'
  | 'order_sync'
  | 'wallet_adjustment'
  | 'payment_action'
  | 'ticket_reply'
  | 'ticket_status_change'
  | 'settings_change'
  | 'content_update'
  | 'social_links_update'
  | 'provider_test';

export interface AuditLog {
  id: string;
  action: AuditActionType;
  actionTitle: string;
  adminName: string;
  adminEmail: string;
  targetId?: string;
  details: string;
  ipAddress: string;
  createdAt: string;
}

export interface SiteContentConfig {
  siteName: string;
  tagline: string;
  heroHeading: string;
  heroSubheading: string;
  announcementBanner: {
    enabled: boolean;
    text: string;
    type: 'info' | 'success' | 'warning' | 'urgent';
  };
  aboutText: string;
  servicesSubtitle: string;
  contactSubtitle: string;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  termsContent?: string;
  privacyContent?: string;
}

export interface GeneralSettingsConfig {
  siteName: string;
  logoText: string;
  faviconUrl: string;
  defaultCurrency: CurrencyCode;
  timezone: string;
  supportEmail: string;
  supportWhatsApp: string;
  minOrderQuantity: number;
  maxOrderQuantity: number;
  orderAutoRefill: boolean;
  sessionTimeoutMinutes: number;
  loginRateLimiting: boolean;
  maintenanceMode: boolean;
  maintenanceMessage: string;
}

