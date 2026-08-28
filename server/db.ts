import { SmmService, ServiceCategory, Order, Transaction, SupportTicket, User, SocialLinksConfig, AdminUser, AuditLog, SiteContentConfig, GeneralSettingsConfig, PaymentGatewayOption } from '../src/types';

export const initialAdminUsers: AdminUser[] = [
  {
    id: 'adm_master_001',
    username: 'admin',
    name: 'Master Operations Admin',
    email: 'admin@rdxsmm.com',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    lastLogin: new Date().toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
  }
];

export const initialSiteContent: SiteContentConfig = {
  siteName: 'RDX SMM PANEL SHOP',
  tagline: '#1 Premier Social Media Marketing Acceleration Cloud',
  heroHeading: 'Supercharge Your Social Presence with Real High-Speed Growth',
  heroSubheading: 'Instant automated delivery for Instagram, TikTok, YouTube, Telegram, Facebook & Spotify. Reseller API rates, instant start, and 24/7 priority support.',
  announcementBanner: {
    enabled: true,
    text: '⚡ SYSTEM NOTICE: Instant refill engine updated. 5% deposit bonus active on all Binance & Crypto deposits.',
    type: 'info'
  },
  aboutText: 'RDX SMM PANEL SHOP is an enterprise-grade automated social growth infrastructure engineered for influencers, agencies, content creators, and resellers worldwide.',
  servicesSubtitle: 'Explore over 300+ tested high-retention services with zero drops, transparent speed metrics, and automated warranty refills.',
  contactSubtitle: 'Need custom API volumes, reseller discounts, or urgent order assistance? Our team is live 24/7.',
  faqs: [
    { question: 'How quickly do orders start?', answer: '98% of services start automatically within 0 to 15 minutes of payment confirmation.' },
    { question: 'What is the Refill Guarantee?', answer: 'Services marked with refill include automated tracking that restores any algorithmic drop for up to 30 to 365 days.' },
    { question: 'How do I add funds?', answer: 'We support instant Pakistan local methods (JazzCash, EasyPaisa, Bank Transfer) as well as global Crypto (USDT TRC20, Bitcoin) with instant balance allocation.' },
    { question: 'Can I resell via API?', answer: 'Yes! Generate your API key in Settings or Profile and connect any standard SMM panel software using our v2 documentation.' }
  ]
};

export const initialGeneralSettings: GeneralSettingsConfig = {
  siteName: 'RDX SMM PANEL SHOP',
  logoText: 'RDX SMM',
  faviconUrl: '/favicon.ico',
  defaultCurrency: 'USD',
  timezone: 'UTC+5 (Asia/Karachi / PKT)',
  supportEmail: 'ghufranking93@gmail.com',
  supportWhatsApp: '+92 311 3106280',
  minOrderQuantity: 10,
  maxOrderQuantity: 10000000,
  orderAutoRefill: true,
  sessionTimeoutMinutes: 120,
  loginRateLimiting: true,
  maintenanceMode: false,
  maintenanceMessage: 'RDX SMM Panel is temporarily upgrading backend database clusters. We will be back online in a few moments.'
};

export const initialPaymentGateways: PaymentGatewayOption[] = [
  {
    id: 'jazzcash_easypaisa',
    name: 'JazzCash & EasyPaisa (Pakistan Instant)',
    category: 'pakistan_local',
    minAmount: 1,
    maxAmount: 1000,
    feePercent: 0,
    bonusPercent: 0,
    instructions: 'Send exact PKR amount to Account: 0311-3106280 (Title: Ghufran RDX). Enter Transaction ID (TID) below for instant auto-verification.',
    popular: true,
    enabled: true,
    apiKeyConfigured: false
  },
  {
    id: 'crypto_usdt',
    name: 'Binance Pay / Crypto (USDT TRC20 / BEP20)',
    category: 'crypto',
    minAmount: 5,
    maxAmount: 50000,
    feePercent: 0,
    bonusPercent: 5,
    instructions: 'Send USDT (TRC20 / BEP20) to address or Binance Pay ID. +5% bonus credit applied immediately upon blockchain block confirmation.',
    popular: true,
    enabled: true,
    apiKeyConfigured: false
  },
  {
    id: 'stripe_card',
    name: 'Credit / Debit Card (Visa / Mastercard via Stripe)',
    category: 'card',
    minAmount: 5,
    maxAmount: 5000,
    feePercent: 3.5,
    bonusPercent: 0,
    instructions: 'Secure 3D-Secure encrypted card checkout. Instant wallet crediting.',
    enabled: false,
    apiKeyConfigured: false
  },
  {
    id: 'bank_transfer',
    name: 'Manual Bank Wire / IBFT (Meezan / HBL / UBL)',
    category: 'bank',
    minAmount: 20,
    maxAmount: 10000,
    feePercent: 0,
    bonusPercent: 2,
    instructions: 'Direct bank IBFT transfer. Submit screenshot and reference number.',
    enabled: true,
    apiKeyConfigured: true
  }
];


export const initialServices: SmmService[] = [
  // Instagram
  {
    id: 101,
    name: 'Instagram Followers [Real High Quality] [30 Days Auto-Refill] [Instant Start]',
    platform: 'instagram',
    category: 'Instagram Followers',
    rate: 1.45,
    min: 100,
    max: 500000,
    description: 'High quality real-looking Instagram followers. Starts within 0-15 minutes. Speed 20k-50k per day. 30 days guaranteed refill button enabled.',
    avgTime: '12 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '25,000 / Day',
    guaranteed: true,
  },
  {
    id: 102,
    name: 'Instagram Followers [Non-Drop Lifetime Guaranteed] [High Tier Accounts]',
    platform: 'instagram',
    category: 'Instagram Followers',
    rate: 2.80,
    min: 50,
    max: 1000000,
    description: 'Premium organic profile followers with realistic posts and stories. Zero drop rate observed. Lifetime refill warranty.',
    avgTime: '5 minutes',
    refill: true,
    refillDays: 365,
    cancelable: false,
    status: 'active',
    speed: '50,000 / Day',
    guaranteed: true,
  },
  {
    id: 103,
    name: 'Instagram Likes [Ultra Fast] [Real Accounts] [Explore Reach Booster]',
    platform: 'instagram',
    category: 'Instagram Likes',
    rate: 0.35,
    min: 50,
    max: 100000,
    description: 'Instant delivery Instagram likes from active profile accounts. Boosts engagement and explore page impression metrics.',
    avgTime: '2 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '100,000 / Day',
    guaranteed: true,
  },
  {
    id: 104,
    name: 'Instagram Reels Views [Fast Speed + Real Impressions]',
    platform: 'instagram',
    category: 'Instagram Views',
    rate: 0.12,
    min: 500,
    max: 10000000,
    description: 'High retention Reels video views. Starts immediately. Delivers organic algorithmic signal with high watch completion.',
    avgTime: 'Instant',
    refill: false,
    cancelable: false,
    status: 'active',
    speed: '1,000,000 / Day',
    guaranteed: true,
  },
  {
    id: 105,
    name: 'Instagram Custom Comments [Positive English / Worldwide] [Real Users]',
    platform: 'instagram',
    category: 'Instagram Comments',
    rate: 7.50,
    min: 10,
    max: 2000,
    description: 'Post custom comments line-by-line. Verified style profiles, natural emoji inclusion, 100% safe for personal and brand accounts.',
    avgTime: '25 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '1,000 / Day',
    guaranteed: true,
  },

  // TikTok
  {
    id: 201,
    name: 'TikTok Followers [HQ Global] [Instant Start] [Refill 30D]',
    platform: 'tiktok',
    category: 'TikTok Followers',
    rate: 2.10,
    min: 100,
    max: 250000,
    description: 'Genuine-looking TikTok followers with profiles, avatars, and bios. Suitable for hitting 1k LIVE stream unlock requirement.',
    avgTime: '8 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '30,000 / Day',
    guaranteed: true,
  },
  {
    id: 202,
    name: 'TikTok Video Views [For You Page FYP Algorithm Trigger] [Instant]',
    platform: 'tiktok',
    category: 'TikTok Views',
    rate: 0.04,
    min: 1000,
    max: 50000000,
    description: 'Super fast TikTok views. Triggers algorithm recommendation parameters. 100% safe for creators and brand sponsorships.',
    avgTime: 'Instant',
    refill: false,
    cancelable: false,
    status: 'active',
    speed: '5,000,000 / Day',
    guaranteed: true,
  },
  {
    id: 203,
    name: 'TikTok Likes [Real Active Users] [High Retention]',
    platform: 'tiktok',
    category: 'TikTok Likes',
    rate: 0.85,
    min: 100,
    max: 500000,
    description: 'Real looking TikTok hearts/likes. Fast start, steady delivery curve preventing sudden spikes.',
    avgTime: '10 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '20,000 / Day',
    guaranteed: true,
  },
  {
    id: 204,
    name: 'TikTok Shares & Saves / Bookmarks [Viral Metric Booster]',
    platform: 'tiktok',
    category: 'TikTok Engagement',
    rate: 0.40,
    min: 100,
    max: 1000000,
    description: 'Boost viral algorithm ranking by sending real video shares and bookmark saves directly to your TikTok clip.',
    avgTime: '5 minutes',
    refill: false,
    cancelable: true,
    status: 'active',
    speed: '50,000 / Day',
    guaranteed: true,
  },

  // YouTube
  {
    id: 301,
    name: 'YouTube Subscribers [Non-Drop] [Monetization Approved] [30 Days Refill]',
    platform: 'youtube',
    category: 'YouTube Subscribers',
    rate: 14.50,
    min: 50,
    max: 50000,
    description: 'Real channel subscribers safe for YouTube Partner Program (YPP) monetization. Stable retention rate, zero ban risk.',
    avgTime: '1 hour',
    refill: true,
    refillDays: 30,
    cancelable: false,
    status: 'active',
    speed: '1,000 - 3,000 / Day',
    guaranteed: true,
  },
  {
    id: 302,
    name: 'YouTube Views [Suggested Videos & External] [High Retention 3-5 Mins]',
    platform: 'youtube',
    category: 'YouTube Views',
    rate: 1.85,
    min: 500,
    max: 10000000,
    description: 'High watch-time retention views from worldwide audiences. Safe for monetized videos, counts towards analytics and public ranking.',
    avgTime: '30 minutes',
    refill: true,
    refillDays: 60,
    cancelable: false,
    status: 'active',
    speed: '100,000 / Day',
    guaranteed: true,
  },
  {
    id: 303,
    name: 'YouTube 4000 Hours Watch Time Package [Monetization Enabler]',
    platform: 'youtube',
    category: 'YouTube Watch Time',
    rate: 22.00,
    min: 500,
    max: 10000,
    description: 'Delivers full high-retention video watch hours for 60+ minute videos. Meets YouTube monetization criteria with 100% guarantee.',
    avgTime: '2 hours',
    refill: true,
    refillDays: 90,
    cancelable: false,
    status: 'active',
    speed: '500 - 1,000 Hours / Day',
    guaranteed: true,
  },
  {
    id: 304,
    name: 'YouTube Likes [Real Global Profiles] [Instant Start]',
    platform: 'youtube',
    category: 'YouTube Likes',
    rate: 0.95,
    min: 100,
    max: 200000,
    description: 'Genuine likes for YouTube videos and Shorts. Improves like-to-view ratio metrics.',
    avgTime: '15 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '10,000 / Day',
    guaranteed: true,
  },

  // Facebook
  {
    id: 401,
    name: 'Facebook Page Likes + Followers [Global HQ] [30 Days Refill]',
    platform: 'facebook',
    category: 'Facebook Pages',
    rate: 3.20,
    min: 100,
    max: 200000,
    description: 'Combined Page Likes + Page Followers. Increases public credibility of your Facebook business or creator page.',
    avgTime: '45 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '5,000 / Day',
    guaranteed: true,
  },
  {
    id: 402,
    name: 'Facebook Post / Photo Likes [Emoji Reactions Love/Care/Wow Available]',
    platform: 'facebook',
    category: 'Facebook Post Likes',
    rate: 0.60,
    min: 50,
    max: 100000,
    description: 'Boost Facebook posts, photos, and status updates with real accounts.',
    avgTime: '10 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '20,000 / Day',
    guaranteed: true,
  },
  {
    id: 403,
    name: 'Facebook Video & Reel Views [Fast Algorithm Push]',
    platform: 'facebook',
    category: 'Facebook Views',
    rate: 0.18,
    min: 1000,
    max: 5000000,
    description: 'High speed views for Facebook watch videos, live replays, and reels.',
    avgTime: 'Instant',
    refill: false,
    cancelable: false,
    status: 'active',
    speed: '500,000 / Day',
    guaranteed: true,
  },

  // Telegram
  {
    id: 501,
    name: 'Telegram Channel / Group Members [Zero Drop 0% Drop] [30D Refill]',
    platform: 'telegram',
    category: 'Telegram Members',
    rate: 1.60,
    min: 100,
    max: 200000,
    description: 'Stable global Telegram subscribers with complete profile pictures and usernames. Works for public and private invite links.',
    avgTime: '15 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '20,000 / Day',
    guaranteed: true,
  },
  {
    id: 502,
    name: 'Telegram Post Views [Last 10 - 20 Posts Auto-View]',
    platform: 'telegram',
    category: 'Telegram Views',
    rate: 0.08,
    min: 500,
    max: 5000000,
    description: 'Eye icon post views for Telegram channels. Instant delivery across multiple recent posts.',
    avgTime: 'Instant',
    refill: false,
    cancelable: false,
    status: 'active',
    speed: '1,000,000 / Day',
    guaranteed: true,
  },
  {
    id: 503,
    name: 'Telegram Premium Star Reactions [Positive Emojis]',
    platform: 'telegram',
    category: 'Telegram Reactions',
    rate: 0.90,
    min: 50,
    max: 50000,
    description: 'Deliver authentic post emoji reactions (Thumbs Up, Fire, Heart, Clap, Star) on Telegram posts.',
    avgTime: '5 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '50,000 / Day',
    guaranteed: true,
  },

  // X / Twitter
  {
    id: 601,
    name: 'X (Twitter) Followers [Real Global Accounts] [30 Days Refill]',
    platform: 'twitter',
    category: 'X / Twitter Followers',
    rate: 4.50,
    min: 100,
    max: 100000,
    description: 'High quality X platform followers with realistic bio, tweets, and followers. Fast ramp-up.',
    avgTime: '30 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '5,000 / Day',
    guaranteed: true,
  },
  {
    id: 602,
    name: 'X (Twitter) Retweets & Likes Combo [Algorithm Booster]',
    platform: 'twitter',
    category: 'X / Twitter Engagement',
    rate: 1.75,
    min: 50,
    max: 50000,
    description: 'Delivers balanced likes and retweets to your tweet for maximum organic reach.',
    avgTime: '15 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '10,000 / Day',
    guaranteed: true,
  },

  // Spotify & Other Social Platforms
  {
    id: 701,
    name: 'Spotify Track Plays [USA / Europe Premium Royalty Eligible]',
    platform: 'spotify',
    category: 'Spotify Streams',
    rate: 1.20,
    min: 1000,
    max: 5000000,
    description: 'Royalty-safe Spotify track streams with high retention (90s+). Counted in Spotify for Artists dashboard.',
    avgTime: '1 hour',
    refill: true,
    refillDays: 60,
    cancelable: false,
    status: 'active',
    speed: '20,000 / Day',
    guaranteed: true,
  },
  {
    id: 702,
    name: 'Spotify Artist / Playlist Followers [Organic Growth]',
    platform: 'spotify',
    category: 'Spotify Followers',
    rate: 1.80,
    min: 250,
    max: 100000,
    description: 'Gain real artist and curator playlist followers for enhanced algorithmic discovery on Release Radar.',
    avgTime: '45 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '5,000 / Day',
    guaranteed: true,
  },
  {
    id: 801,
    name: 'Threads Followers [Meta Threads HQ] [Instant Delivery]',
    platform: 'threads',
    category: 'Threads Services',
    rate: 2.40,
    min: 100,
    max: 50000,
    description: 'Meta Threads profile followers to jumpstart your new profile presence.',
    avgTime: '20 minutes',
    refill: true,
    refillDays: 30,
    cancelable: true,
    status: 'active',
    speed: '10,000 / Day',
    guaranteed: true,
  },
  {
    id: 901,
    name: 'Website Traffic [Targeted USA Organic SEO Search Keyword Referrers]',
    platform: 'other',
    category: 'Web Traffic & SEO',
    rate: 0.45,
    min: 1000,
    max: 10000000,
    description: 'Organic Google Search keyword referrer traffic with 60-120 seconds average duration and low bounce rate.',
    avgTime: '30 minutes',
    refill: false,
    cancelable: true,
    status: 'active',
    speed: '50,000 / Day',
    guaranteed: true,
  }
];

export const initialCategories: ServiceCategory[] = [
  { id: 'cat_ig_followers', name: 'Instagram Followers', platform: 'instagram', iconName: 'Instagram', serviceCount: 2 },
  { id: 'cat_ig_likes', name: 'Instagram Likes', platform: 'instagram', iconName: 'Heart', serviceCount: 1 },
  { id: 'cat_ig_views', name: 'Instagram Views', platform: 'instagram', iconName: 'Play', serviceCount: 1 },
  { id: 'cat_ig_comments', name: 'Instagram Comments', platform: 'instagram', iconName: 'MessageSquare', serviceCount: 1 },
  { id: 'cat_tt_followers', name: 'TikTok Followers', platform: 'tiktok', iconName: 'Video', serviceCount: 1 },
  { id: 'cat_tt_views', name: 'TikTok Views', platform: 'tiktok', iconName: 'Eye', serviceCount: 1 },
  { id: 'cat_tt_likes', name: 'TikTok Likes', platform: 'tiktok', iconName: 'ThumbsUp', serviceCount: 1 },
  { id: 'cat_tt_engagement', name: 'TikTok Engagement', platform: 'tiktok', iconName: 'Share2', serviceCount: 1 },
  { id: 'cat_yt_subscribers', name: 'YouTube Subscribers', platform: 'youtube', iconName: 'Youtube', serviceCount: 1 },
  { id: 'cat_yt_views', name: 'YouTube Views', platform: 'youtube', iconName: 'TrendingUp', serviceCount: 1 },
  { id: 'cat_yt_watchtime', name: 'YouTube Watch Time', platform: 'youtube', iconName: 'Clock', serviceCount: 1 },
  { id: 'cat_yt_likes', name: 'YouTube Likes', platform: 'youtube', iconName: 'ThumbsUp', serviceCount: 1 },
  { id: 'cat_fb_pages', name: 'Facebook Pages', platform: 'facebook', iconName: 'Facebook', serviceCount: 1 },
  { id: 'cat_fb_likes', name: 'Facebook Post Likes', platform: 'facebook', iconName: 'ThumbsUp', serviceCount: 1 },
  { id: 'cat_fb_views', name: 'Facebook Views', platform: 'facebook', iconName: 'Film', serviceCount: 1 },
  { id: 'cat_tg_members', name: 'Telegram Members', platform: 'telegram', iconName: 'Send', serviceCount: 1 },
  { id: 'cat_tg_views', name: 'Telegram Views', platform: 'telegram', iconName: 'Eye', serviceCount: 1 },
  { id: 'cat_tg_reactions', name: 'Telegram Reactions', platform: 'telegram', iconName: 'Sparkles', serviceCount: 1 },
  { id: 'cat_tw_followers', name: 'X / Twitter Followers', platform: 'twitter', iconName: 'Twitter', serviceCount: 1 },
  { id: 'cat_tw_engagement', name: 'X / Twitter Engagement', platform: 'twitter', iconName: 'Repeat', serviceCount: 1 },
  { id: 'cat_spotify', name: 'Spotify Streams & Followers', platform: 'spotify', iconName: 'Music', serviceCount: 2 },
  { id: 'cat_threads', name: 'Threads Services', platform: 'threads', iconName: 'AtSign', serviceCount: 1 },
  { id: 'cat_traffic', name: 'Web Traffic & SEO', platform: 'other', iconName: 'Globe', serviceCount: 1 }
];

export const initialSocialConfig: SocialLinksConfig = {
  whatsapp: 'https://wa.me/923113106280',
  whatsappNumber: '+92 311 3106280',
  email: 'ghufranking93@gmail.com',
  youtube: 'https://youtube.com',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  telegram: 'https://t.me',
  tiktok: 'https://tiktok.com',
  twitter: 'https://x.com'
};

// In-Memory Database Store for demo customer application
class DatabaseStore {
  private users: Map<string, User> = new Map();
  private adminUsers: Map<string, AdminUser> = new Map();
  private services: SmmService[] = [...initialServices];
  private categories: ServiceCategory[] = [...initialCategories];
  private orders: Map<string, Order> = new Map();
  private transactions: Map<string, Transaction> = new Map();
  private tickets: Map<string, SupportTicket> = new Map();
  private auditLogs: AuditLog[] = [];
  private siteContent: SiteContentConfig = { ...initialSiteContent };
  private generalSettings: GeneralSettingsConfig = { ...initialGeneralSettings };
  private paymentGateways: PaymentGatewayOption[] = [...initialPaymentGateways];
  private socialConfig: SocialLinksConfig = { ...initialSocialConfig };

  constructor() {
    this.seedDefaultData();
  }

  private seedDefaultData() {
    // Seed default admin account
    initialAdminUsers.forEach((admin) => {
      this.adminUsers.set(admin.id, admin);
      this.adminUsers.set(admin.username.toLowerCase(), admin);
      this.adminUsers.set(admin.email.toLowerCase(), admin);
    });

    // Seed initial audit log
    this.auditLogs.push({
      id: 'AUD-001',
      action: 'admin_login',
      actionTitle: 'Admin Session Initialized',
      adminName: 'Master Operations Admin',
      adminEmail: 'admin@rdxsmm.com',
      details: 'Automated administrative system boot & security monitoring enabled.',
      ipAddress: '127.0.0.1 (Secure Loopback)',
      createdAt: new Date().toISOString()
    });

    // Seed additional sample customer accounts for admin visualization
    const customer2: User = {
      id: 'usr_sarah_99',
      name: 'Sarah Jenkins',
      username: 'sarah_growth',
      email: 'sarah.j@agencyboost.io',
      phone: '+1 415 890 2311',
      whatsapp: '+1 415 890 2311',
      balance: 142.50,
      currency: 'USD',
      apiKey: 'rdx_live_sec_sarah9912093847',
      tier: 'VIP Reseller',
      twoFactorEnabled: true,
      totalSpent: 530.00,
      totalOrders: 38,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString()
    };
    this.users.set(customer2.id, customer2);
    this.users.set(customer2.email, customer2);

    const customer3: User = {
      id: 'usr_tariq_pk',
      name: 'Muhammad Tariq',
      username: 'tariq_digital',
      email: 'tariq.smm@gmail.com',
      phone: '+92 300 1234567',
      whatsapp: '+92 300 1234567',
      balance: 0.00,
      currency: 'PKR',
      apiKey: 'rdx_live_sec_tariq901238471',
      tier: 'Standard',
      twoFactorEnabled: false,
      totalSpent: 12.00,
      totalOrders: 2,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString()
    };
    this.users.set(customer3.id, customer3);
    this.users.set(customer3.email, customer3);

    // Seed default customer account
    const defaultUser: User = {
      id: 'usr_rdx_demo',
      name: 'Ghufran King',
      email: 'ghufranking93@gmail.com',
      whatsapp: '+92 311 3106280',
      balance: 35.50,
      currency: 'USD',
      apiKey: 'rdx_live_sec_8a92f019c4b78912e604',
      twoFactorEnabled: false,
      notifications: {
        orderUpdates: true,
        depositUpdates: true,
        ticketReplies: true,
        newsletter: false
      },
      totalSpent: 42.80,
      totalOrders: 4,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
    };
    this.users.set(defaultUser.id, defaultUser);
    this.users.set(defaultUser.email, defaultUser);

    // Seed sample historical orders
    const sampleOrders: Order[] = [
      {
        id: 'ORD-98421',
        userId: defaultUser.id,
        serviceId: 101,
        serviceName: 'Instagram Followers [Real High Quality] [30 Days Auto-Refill] [Instant Start]',
        platform: 'instagram',
        category: 'Instagram Followers',
        link: 'https://instagram.com/rdx_official',
        quantity: 2000,
        charge: 2.90,
        status: 'completed',
        startCount: 4200,
        remains: 0,
        runs: 1,
        refillStatus: 'eligible',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        providerId: 'DEMO-PRV-98421',
        isDemo: true,
        history: [
          { status: 'pending', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(), note: 'Order placed by user' },
          { status: 'processing', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 27).toISOString(), note: 'Provider dispatch started' },
          { status: 'completed', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), note: 'All 2,000 followers delivered' }
        ]
      },
      {
        id: 'ORD-98422',
        userId: defaultUser.id,
        serviceId: 202,
        serviceName: 'TikTok Video Views [For You Page FYP Algorithm Trigger] [Instant]',
        platform: 'tiktok',
        category: 'TikTok Views',
        link: 'https://tiktok.com/@creator/video/73921098231',
        quantity: 25000,
        charge: 1.00,
        status: 'processing',
        startCount: 850,
        remains: 6500,
        runs: 1,
        refillStatus: 'not_eligible',
        createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        updatedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
        providerId: 'DEMO-PRV-98422',
        isDemo: true,
        history: [
          { status: 'pending', timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), note: 'Order placed' },
          { status: 'processing', timestamp: new Date(Date.now() - 1000 * 60 * 40).toISOString(), note: 'Delivery in progress: 18,500/25,000 delivered' }
        ]
      },
      {
        id: 'ORD-98423',
        userId: defaultUser.id,
        serviceId: 301,
        serviceName: 'YouTube Subscribers [Non-Drop] [Monetization Approved] [30 Days Refill]',
        platform: 'youtube',
        category: 'YouTube Subscribers',
        link: 'https://youtube.com/@techpulsehub',
        quantity: 500,
        charge: 7.25,
        status: 'pending',
        startCount: 1240,
        remains: 500,
        runs: 1,
        refillStatus: 'eligible',
        createdAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
        updatedAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
        providerId: 'DEMO-PRV-98423',
        isDemo: true,
        history: [
          { status: 'pending', timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString(), note: 'Queued for provider network transmission' }
        ]
      },
      {
        id: 'ORD-98424',
        userId: defaultUser.id,
        serviceId: 501,
        serviceName: 'Telegram Channel / Group Members [Zero Drop 0% Drop] [30D Refill]',
        platform: 'telegram',
        category: 'Telegram Members',
        link: 'https://t.me/cryptoradarsignals',
        quantity: 1000,
        charge: 1.60,
        status: 'completed',
        startCount: 540,
        remains: 0,
        runs: 1,
        refillStatus: 'eligible',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 70).toISOString(),
        providerId: 'DEMO-PRV-98424',
        isDemo: true,
        history: [
          { status: 'pending', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString() },
          { status: 'processing', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 71).toISOString() },
          { status: 'completed', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 70).toISOString() }
        ]
      }
    ];

    sampleOrders.forEach((ord) => this.orders.set(ord.id, ord));

    // Seed sample transactions
    const sampleTransactions: Transaction[] = [
      {
        id: 'TXN-77109',
        userId: defaultUser.id,
        type: 'deposit',
        amount: 50.00,
        balanceBefore: 0.00,
        balanceAfter: 50.00,
        description: 'Funds added via Crypto (USDT TRC20)',
        paymentMethod: 'USDT (TRC20)',
        referenceId: '0x8f2d...c914',
        status: 'completed',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
      },
      {
        id: 'TXN-77110',
        userId: defaultUser.id,
        type: 'bonus',
        amount: 2.50,
        balanceBefore: 50.00,
        balanceAfter: 52.50,
        description: 'Crypto Deposit 5% Instant Bonus',
        status: 'completed',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
      },
      {
        id: 'TXN-77111',
        userId: defaultUser.id,
        type: 'order_charge',
        amount: -2.90,
        balanceBefore: 52.50,
        balanceAfter: 49.60,
        description: 'Charge for Order #ORD-98421 (Instagram Followers)',
        referenceId: 'ORD-98421',
        status: 'completed',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
      },
      {
        id: 'TXN-77112',
        userId: defaultUser.id,
        type: 'order_charge',
        amount: -1.00,
        balanceBefore: 49.60,
        balanceAfter: 48.60,
        description: 'Charge for Order #ORD-98422 (TikTok Views)',
        referenceId: 'ORD-98422',
        status: 'completed',
        createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      },
      {
        id: 'TXN-77113',
        userId: defaultUser.id,
        type: 'order_charge',
        amount: -7.25,
        balanceBefore: 48.60,
        balanceAfter: 41.35,
        description: 'Charge for Order #ORD-98423 (YouTube Subscribers)',
        referenceId: 'ORD-98423',
        status: 'completed',
        createdAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
      },
      {
        id: 'TXN-77114',
        userId: defaultUser.id,
        type: 'deposit',
        amount: 20.00,
        balanceBefore: 41.35,
        balanceAfter: 61.35,
        description: 'Funds added via JazzCash / EasyPaisa (Pakistan)',
        paymentMethod: 'JazzCash / EasyPaisa',
        referenceId: 'PK-JC-992019',
        status: 'completed',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      }
    ];

    sampleTransactions.forEach((txn) => this.transactions.set(txn.id, txn));

    // Seed sample support ticket
    const sampleTicket: SupportTicket = {
      id: 'TCK-5501',
      userId: defaultUser.id,
      userEmail: defaultUser.email,
      userName: defaultUser.name,
      subject: 'Speed check for YouTube Subscribers Order #ORD-98423',
      category: 'order_issue',
      orderId: 'ORD-98423',
      status: 'pending',
      priority: 'high',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
      messages: [
        {
          id: 'MSG-1',
          sender: 'user',
          senderName: defaultUser.name,
          message: 'Hello RDX Support team, I placed order #ORD-98423 for 500 YouTube subscribers. How long does the provider network usually take to ramp up speed?',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
        },
        {
          id: 'MSG-2',
          sender: 'support',
          senderName: 'RDX Customer Care Desk',
          message: 'Hello Ghufran, thank you for reaching out! YouTube subscribers have an initial algorithmic warmup window of 15-45 minutes to protect your channel from spam flags. Your order is queued and will steadily deliver at ~1,000/day. You can monitor the live start count directly in your My Orders panel.',
          createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString()
        }
      ]
    };

    this.tickets.set(sampleTicket.id, sampleTicket);
  }

  // User queries
  getUser(idOrEmail: string): User | undefined {
    return this.users.get(idOrEmail);
  }

  createUser(user: User): User {
    this.users.set(user.id, user);
    this.users.set(user.email, user);
    return user;
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    this.users.set(updated.email, updated);
    return updated;
  }

  // Services
  getServices(): SmmService[] {
    return this.services;
  }

  getServiceById(id: number): SmmService | undefined {
    return this.services.find((s) => s.id === id);
  }

  getCategories(): ServiceCategory[] {
    return this.categories;
  }

  // Orders
  getOrders(userId?: string): Order[] {
    const all = Array.from(this.orders.values());
    if (userId) {
      return all.filter((o) => o.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return all.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getOrderById(id: string): Order | undefined {
    return this.orders.get(id);
  }

  createOrder(order: Order): Order {
    this.orders.set(order.id, order);
    return order;
  }

  updateOrder(id: string, updates: Partial<Order>): Order | undefined {
    const order = this.orders.get(id);
    if (!order) return undefined;
    const updated = { ...order, ...updates, updatedAt: new Date().toISOString() };
    this.orders.set(id, updated);
    return updated;
  }

  // Transactions
  getTransactions(userId?: string): Transaction[] {
    const all = Array.from(this.transactions.values());
    if (userId) {
      return all.filter((t) => t.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return all.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  createTransaction(txn: Transaction): Transaction {
    this.transactions.set(txn.id, txn);
    return txn;
  }

  // Support Tickets
  getTickets(userId?: string): SupportTicket[] {
    const all = Array.from(this.tickets.values());
    if (userId) {
      return all.filter((t) => t.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return all.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getTicketById(id: string): SupportTicket | undefined {
    return this.tickets.get(id);
  }

  createTicket(ticket: SupportTicket): SupportTicket {
    this.tickets.set(ticket.id, ticket);
    return ticket;
  }

  updateTicket(id: string, updates: Partial<SupportTicket>): SupportTicket | undefined {
    const ticket = this.tickets.get(id);
    if (!ticket) return undefined;
    const updated = { ...ticket, ...updates, updatedAt: new Date().toISOString() };
    this.tickets.set(id, updated);
    return updated;
  }

  // Social config
  getSocialConfig(): SocialLinksConfig {
    return this.socialConfig;
  }

  updateSocialConfig(updates: Partial<SocialLinksConfig>): SocialLinksConfig {
    this.socialConfig = { ...this.socialConfig, ...updates };
    return this.socialConfig;
  }

  // ----------------------------------------------------
  // ADMIN QUERIES & MUTATIONS
  // ----------------------------------------------------
  getAdmin(idOrUsernameOrEmail: string): AdminUser | undefined {
    const key = idOrUsernameOrEmail.toLowerCase().trim();
    return this.adminUsers.get(key) || this.adminUsers.get(idOrUsernameOrEmail);
  }

  getAllUsers(): User[] {
    const map = new Map<string, User>();
    this.users.forEach((u) => {
      map.set(u.id, u);
    });
    return Array.from(map.values()).sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  deleteUser(id: string): boolean {
    const user = this.users.get(id);
    if (!user) return false;
    this.users.delete(id);
    this.users.delete(user.email);
    return true;
  }

  // Admin Services management
  addService(service: SmmService): SmmService {
    this.services.push(service);
    return service;
  }

  updateService(id: number, updates: Partial<SmmService>): SmmService | undefined {
    const idx = this.services.findIndex((s) => s.id === id);
    if (idx === -1) return undefined;
    this.services[idx] = { ...this.services[idx], ...updates };
    return this.services[idx];
  }

  deleteService(id: number): boolean {
    const idx = this.services.findIndex((s) => s.id === id);
    if (idx === -1) return false;
    this.services.splice(idx, 1);
    return true;
  }

  // Admin Categories management
  addCategory(category: ServiceCategory): ServiceCategory {
    this.categories.push(category);
    return category;
  }

  updateCategory(id: string, updates: Partial<ServiceCategory>): ServiceCategory | undefined {
    const idx = this.categories.findIndex((c) => c.id === id);
    if (idx === -1) return undefined;
    this.categories[idx] = { ...this.categories[idx], ...updates };
    return this.categories[idx];
  }

  deleteCategory(id: string): boolean {
    const idx = this.categories.findIndex((c) => c.id === id);
    if (idx === -1) return false;
    this.categories.splice(idx, 1);
    return true;
  }

  // Audit Logs
  getAuditLogs(): AuditLog[] {
    return [...this.auditLogs].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  addAuditLog(log: Omit<AuditLog, 'id' | 'createdAt'>): AuditLog {
    const newLog: AuditLog = {
      ...log,
      id: 'AUD-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString(),
    };
    this.auditLogs.unshift(newLog);
    // Keep max 200 logs in memory
    if (this.auditLogs.length > 200) {
      this.auditLogs.pop();
    }
    return newLog;
  }

  // Site Content CMS
  getSiteContent(): SiteContentConfig {
    return this.siteContent;
  }

  updateSiteContent(updates: Partial<SiteContentConfig>): SiteContentConfig {
    this.siteContent = { ...this.siteContent, ...updates };
    return this.siteContent;
  }

  // General Settings
  getGeneralSettings(): GeneralSettingsConfig {
    return this.generalSettings;
  }

  updateGeneralSettings(updates: Partial<GeneralSettingsConfig>): GeneralSettingsConfig {
    this.generalSettings = { ...this.generalSettings, ...updates };
    return this.generalSettings;
  }

  // Payment Gateways
  getPaymentGateways(): PaymentGatewayOption[] {
    return this.paymentGateways;
  }

  updatePaymentGateway(id: string, updates: Partial<PaymentGatewayOption>): PaymentGatewayOption | undefined {
    const idx = this.paymentGateways.findIndex((g) => g.id === id);
    if (idx === -1) return undefined;
    this.paymentGateways[idx] = { ...this.paymentGateways[idx], ...updates };
    return this.paymentGateways[idx];
  }
}


export const db = new DatabaseStore();
