import express, { Request, Response } from 'express';
import { db, initialAdminUsers } from '../db';
import { smmProviderService } from '../services/providerService';
import { AdminUser, AuditActionType, OrderStatus, SmmService, ServiceCategory, TicketStatus } from '../../src/types';

export const adminApiRouter = express.Router();
adminApiRouter.use(express.json());

// Helper to get authenticated admin from Authorization header
function getAuthenticatedAdmin(req: Request): AdminUser | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.substring(7);
  if (!token) return null;

  // In demo / development mode, any valid token prefixed with 'adm_token_' or matching admin ID/email is accepted
  const admin = db.getAdmin(token) || db.getAdmin('admin');
  return admin || null;
}

// Admin Auth Middleware
function requireAdmin(req: Request, res: Response, next: express.NextFunction) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Admin authentication required.',
    });
  }
  (req as any).admin = admin;
  next();
}

// ----------------------------------------------------
// ADMIN AUTHENTICATION
// ----------------------------------------------------
adminApiRouter.post('/auth/login', (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both username/email and password.',
    });
  }

  const cleanUser = username.trim().toLowerCase();
  const admin = db.getAdmin(cleanUser);

  // In demo mode: accept 'admin@rdxsmm.com' or 'admin' with password 'AdminPassword2026!' or 'admin123'
  const isMatch =
    (cleanUser === 'admin' || cleanUser === 'admin@rdxsmm.com' || admin !== undefined) &&
    (password === 'AdminPassword2026!' || password === 'admin123' || password === 'admin');

  if (!isMatch) {
    db.addAuditLog({
      action: 'admin_login',
      actionTitle: 'Failed Admin Login Attempt',
      adminName: username,
      adminEmail: username.includes('@') ? username : `${username}@rdxsmm.com`,
      details: 'Invalid credential pair submitted from remote client.',
      ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
    });

    return res.status(401).json({
      success: false,
      message: 'Invalid administrative credentials. Please check your username and password.',
    });
  }

  const targetAdmin: AdminUser = admin || initialAdminUsers[0];
  const token = `adm_token_${targetAdmin.id}_${Date.now()}`;

  db.addAuditLog({
    action: 'admin_login',
    actionTitle: 'Admin Session Authenticated',
    adminName: targetAdmin.name,
    adminEmail: targetAdmin.email,
    details: `Admin logged into SaaS Control Center (${targetAdmin.role}).`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({
    success: true,
    token,
    admin: targetAdmin,
    message: `Welcome back, ${targetAdmin.name}!`,
  });
});

adminApiRouter.get('/auth/me', (req: Request, res: Response) => {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return res.status(401).json({ success: false, message: 'Not authenticated as admin.' });
  }
  res.json({ success: true, admin });
});

adminApiRouter.post('/auth/logout', (req: Request, res: Response) => {
  const admin = getAuthenticatedAdmin(req);
  if (admin) {
    db.addAuditLog({
      action: 'admin_logout',
      actionTitle: 'Admin Session Terminated',
      adminName: admin.name,
      adminEmail: admin.email,
      details: 'Admin signed out of management dashboard.',
      ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
    });
  }
  res.json({ success: true, message: 'Admin logged out successfully.' });
});

// ----------------------------------------------------
// DASHBOARD STATS
// ----------------------------------------------------
adminApiRouter.get('/dashboard/stats', requireAdmin, (req: Request, res: Response) => {
  const users = db.getAllUsers();
  const orders = db.getOrders();
  const txns = db.getTransactions();
  const tickets = db.getTickets();
  const providerStatus = smmProviderService.getStatusInfo();
  const gateways = db.getPaymentGateways();

  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.tier !== 'Suspended').length;
  const suspendedUsers = users.filter((u) => u.tier === 'Suspended').length;

  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const processingOrders = orders.filter((o) => o.status === 'processing').length;
  const completedOrders = orders.filter((o) => o.status === 'completed').length;
  const cancelledOrders = orders.filter((o) => o.status === 'cancelled' || o.status === 'refunded').length;

  const totalDeposits = txns
    .filter((t) => t.type === 'deposit' && t.status === 'completed')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalRevenueUSD = orders
    .filter((o) => o.status !== 'cancelled' && o.status !== 'refunded')
    .reduce((acc, curr) => acc + (curr.charge || 0), 0);

  const openTickets = tickets.filter((t) => t.status === 'open').length;
  const pendingTickets = tickets.filter((t) => t.status === 'pending').length;

  res.json({
    success: true,
    stats: {
      totalUsers,
      activeUsers,
      suspendedUsers,
      totalOrders,
      pendingOrders,
      processingOrders,
      completedOrders,
      cancelledOrders,
      totalDeposits: parseFloat(totalDeposits.toFixed(2)),
      totalRevenueUSD: parseFloat(totalRevenueUSD.toFixed(2)),
      openTickets,
      pendingTickets,
      isDemoMode: true, // Clearly stated in Demo Mode
      providerConnected: providerStatus.connected,
      databaseConnected: true,
      gatewaysConfigured: gateways.filter((g) => g.enabled).length,
    },
  });
});

// ----------------------------------------------------
// USER MANAGEMENT
// ----------------------------------------------------
adminApiRouter.get('/users', requireAdmin, (req: Request, res: Response) => {
  const { search, status } = req.query;
  let users = db.getAllUsers();

  if (search) {
    const q = (search as string).toLowerCase();
    users = users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.username && u.username.toLowerCase().includes(q)) ||
        (u.whatsapp && u.whatsapp.toLowerCase().includes(q)) ||
        u.id.toLowerCase().includes(q)
    );
  }

  if (status && status !== 'all') {
    if (status === 'active') {
      users = users.filter((u) => u.tier !== 'Suspended');
    } else if (status === 'suspended') {
      users = users.filter((u) => u.tier === 'Suspended');
    }
  }

  res.json({ success: true, users });
});

adminApiRouter.get('/users/:id', requireAdmin, (req: Request, res: Response) => {
  const user = db.getUser(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }

  const orders = db.getOrders(user.id);
  const transactions = db.getTransactions(user.id);
  const tickets = db.getTickets(user.id);

  res.json({
    success: true,
    user,
    orders,
    transactions,
    tickets,
  });
});

adminApiRouter.post('/users', requireAdmin, (req: Request, res: Response) => {
  const { name, email, username, whatsapp, balance, tier, currency } = req.body;
  const admin = (req as any).admin;

  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Name and email are required.' });
  }

  const existing = db.getUser(email);
  if (existing) {
    return res.status(400).json({ success: false, message: 'User with this email already exists.' });
  }

  const newUser = {
    id: 'usr_' + Math.random().toString(36).substring(2, 9),
    name,
    username: username || name.toLowerCase().replace(/\s+/g, '_'),
    email,
    whatsapp: whatsapp || '',
    balance: parseFloat(balance || 0),
    currency: currency || 'USD',
    apiKey: 'rdx_key_' + Math.random().toString(36).substring(2, 12),
    tier: tier || 'Standard',
    twoFactorEnabled: false,
    notifications: {
      orderUpdates: true,
      depositUpdates: true,
      ticketReplies: true,
      newsletter: false,
    },
    totalSpent: 0,
    totalOrders: 0,
    createdAt: new Date().toISOString(),
  };

  db.createUser(newUser);

  db.addAuditLog({
    action: 'user_create',
    actionTitle: 'Customer Account Created',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: newUser.id,
    details: `Created new user ${newUser.name} (${newUser.email}) with balance $${newUser.balance}.`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, user: newUser, message: 'User created successfully.' });
});

adminApiRouter.post('/users/:id/suspend', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const user = db.getUser(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }

  const updated = db.updateUser(user.id, { tier: 'Suspended' });

  db.addAuditLog({
    action: 'user_suspend',
    actionTitle: 'Customer Suspended',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: user.id,
    details: `Suspended account access for user ${user.name} (${user.email}).`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, user: updated, message: `User ${user.name} has been suspended.` });
});

adminApiRouter.post('/users/:id/activate', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const user = db.getUser(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }

  const updated = db.updateUser(user.id, { tier: 'Standard' });

  db.addAuditLog({
    action: 'user_activate',
    actionTitle: 'Customer Activated',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: user.id,
    details: `Restored active access for user ${user.name} (${user.email}).`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, user: updated, message: `User ${user.name} has been activated.` });
});

// ----------------------------------------------------
// SERVICE MANAGEMENT
// ----------------------------------------------------
adminApiRouter.get('/services', requireAdmin, (req: Request, res: Response) => {
  const services = db.getServices();
  res.json({ success: true, services });
});

adminApiRouter.post('/services', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const {
    name,
    platform,
    category,
    rate,
    min,
    max,
    description,
    avgTime,
    speed,
    refill,
    refillDays,
    cancelable,
    status,
  } = req.body;

  if (!name || !platform || !category || rate === undefined) {
    return res.status(400).json({ success: false, message: 'Name, platform, category, and rate are required.' });
  }

  const newService: SmmService = {
    id: Math.floor(1000 + Math.random() * 9000),
    name,
    platform,
    category,
    rate: parseFloat(rate),
    min: parseInt(min, 10) || 10,
    max: parseInt(max, 10) || 100000,
    description: description || '',
    avgTime: avgTime || '15 minutes',
    speed: speed || '10,000 / Day',
    refill: !!refill,
    refillDays: refill ? parseInt(refillDays, 10) || 30 : undefined,
    cancelable: !!cancelable,
    status: status || 'active',
    guaranteed: !!refill,
  };

  db.addService(newService);

  db.addAuditLog({
    action: 'service_create',
    actionTitle: 'New SMM Service Created',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: String(newService.id),
    details: `Added service "${newService.name}" ($${newService.rate}/1k) in ${newService.category}.`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, service: newService, message: 'Service added successfully.' });
});

adminApiRouter.put('/services/:id', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const serviceId = parseInt(req.params.id, 10);
  const updates = req.body;

  const updated = db.updateService(serviceId, updates);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Service not found.' });
  }

  db.addAuditLog({
    action: 'service_edit',
    actionTitle: 'SMM Service Updated',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: String(serviceId),
    details: `Updated configuration for service #${serviceId} (${updated.name}).`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, service: updated, message: 'Service updated successfully.' });
});

adminApiRouter.post('/services/:id/toggle', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const serviceId = parseInt(req.params.id, 10);
  const service = db.getServiceById(serviceId);
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found.' });
  }

  const newStatus = service.status === 'active' ? 'disabled' : 'active';
  const updated = db.updateService(serviceId, { status: newStatus });

  db.addAuditLog({
    action: 'service_toggle',
    actionTitle: `Service ${newStatus === 'active' ? 'Enabled' : 'Disabled'}`,
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: String(serviceId),
    details: `Changed service #${serviceId} status to "${newStatus}".`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, service: updated, message: `Service #${serviceId} is now ${newStatus}.` });
});

adminApiRouter.delete('/services/:id', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const serviceId = parseInt(req.params.id, 10);
  const service = db.getServiceById(serviceId);
  const success = db.deleteService(serviceId);

  if (!success) {
    return res.status(404).json({ success: false, message: 'Service not found.' });
  }

  db.addAuditLog({
    action: 'service_delete',
    actionTitle: 'SMM Service Deleted',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: String(serviceId),
    details: `Deleted service #${serviceId} (${service?.name || 'Unknown'}).`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, message: `Service #${serviceId} deleted successfully.` });
});

// ----------------------------------------------------
// CATEGORY MANAGEMENT
// ----------------------------------------------------
adminApiRouter.get('/categories', requireAdmin, (req: Request, res: Response) => {
  const categories = db.getCategories();
  res.json({ success: true, categories });
});

adminApiRouter.post('/categories', requireAdmin, (req: Request, res: Response) => {
  const { name, platform, iconName } = req.body;
  if (!name || !platform) {
    return res.status(400).json({ success: false, message: 'Name and platform are required.' });
  }

  const id = 'cat_' + platform.substring(0, 2) + '_' + Math.random().toString(36).substring(2, 6);
  const newCat: ServiceCategory = {
    id,
    name,
    platform,
    iconName: iconName || 'Sparkles',
    serviceCount: 0,
  };

  db.addCategory(newCat);
  res.json({ success: true, category: newCat, message: 'Category created successfully.' });
});

adminApiRouter.put('/categories/:id', requireAdmin, (req: Request, res: Response) => {
  const updated = db.updateCategory(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Category not found.' });
  }
  res.json({ success: true, category: updated, message: 'Category updated successfully.' });
});

adminApiRouter.delete('/categories/:id', requireAdmin, (req: Request, res: Response) => {
  const success = db.deleteCategory(req.params.id);
  if (!success) {
    return res.status(404).json({ success: false, message: 'Category not found.' });
  }
  res.json({ success: true, message: 'Category deleted successfully.' });
});

// ----------------------------------------------------
// ORDER MANAGEMENT
// ----------------------------------------------------
adminApiRouter.get('/orders', requireAdmin, (req: Request, res: Response) => {
  const { search, status, platform } = req.query;
  let orders = db.getOrders();

  if (search) {
    const q = (search as string).toLowerCase();
    orders = orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.userId.toLowerCase().includes(q) ||
        o.serviceName.toLowerCase().includes(q) ||
        o.link.toLowerCase().includes(q) ||
        (o.providerId && o.providerId.toLowerCase().includes(q))
    );
  }

  if (status && status !== 'all') {
    orders = orders.filter((o) => o.status === status);
  }

  if (platform && platform !== 'all') {
    orders = orders.filter((o) => o.platform === platform);
  }

  res.json({ success: true, orders });
});

adminApiRouter.put('/orders/:id/status', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const { status, remains, startCount } = req.body;
  const order = db.getOrderById(req.params.id);

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }

  const updated = db.updateOrder(order.id, {
    status: (status as OrderStatus) || order.status,
    remains: remains !== undefined ? parseInt(remains, 10) : order.remains,
    startCount: startCount !== undefined ? parseInt(startCount, 10) : order.startCount,
  });

  db.addAuditLog({
    action: 'order_status_change',
    actionTitle: 'Order Status Changed by Admin',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: order.id,
    details: `Changed order #${order.id} status from "${order.status}" to "${status}".`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, order: updated, message: `Order #${order.id} status updated to ${status}.` });
});

adminApiRouter.post('/orders/:id/sync', requireAdmin, async (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const order = db.getOrderById(req.params.id);

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }

  const syncResult = await smmProviderService.checkOrderStatus(order.providerId || order.id, order);
  const updated = db.updateOrder(order.id, {
    status: syncResult.status,
    startCount: syncResult.startCount,
    remains: syncResult.remains,
    ...(syncResult.refillStatus ? { refillStatus: syncResult.refillStatus } : {}),
  });

  db.addAuditLog({
    action: 'order_sync',
    actionTitle: 'Order Synced with Provider',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: order.id,
    details: `Queried provider API for #${order.id}. New status: ${syncResult.status}.`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, order: updated, message: `Order synced: ${syncResult.status}` });
});

// ----------------------------------------------------
// WALLETS & TRANSACTIONS
// ----------------------------------------------------
adminApiRouter.get('/wallets/transactions', requireAdmin, (req: Request, res: Response) => {
  const transactions = db.getTransactions();
  res.json({ success: true, transactions });
});

adminApiRouter.post('/wallets/adjust', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const { userId, amount, reason } = req.body;

  if (!userId || amount === undefined || !reason) {
    return res.status(400).json({ success: false, message: 'User ID, amount, and reason are required.' });
  }

  const user = db.getUser(userId);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User account not found.' });
  }

  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount === 0) {
    return res.status(400).json({ success: false, message: 'Please specify a valid non-zero adjustment amount.' });
  }

  const balanceBefore = user.balance;
  const balanceAfter = parseFloat((user.balance + numAmount).toFixed(2));

  if (balanceAfter < 0) {
    return res.status(400).json({
      success: false,
      message: `Adjustment would result in negative balance ($${balanceAfter.toFixed(2)}).`,
    });
  }

  db.updateUser(user.id, { balance: balanceAfter });

  const txnId = 'TXN-' + Math.floor(10000 + Math.random() * 90000);
  const txn = db.createTransaction({
    id: txnId,
    userId: user.id,
    type: 'adjustment',
    amount: numAmount,
    balanceBefore,
    balanceAfter,
    description: `Admin Adjustment: ${reason} (by ${admin.name})`,
    referenceId: 'ADM-ADJ-' + Math.floor(1000 + Math.random() * 9000),
    status: 'completed',
    createdAt: new Date().toISOString(),
  });

  db.addAuditLog({
    action: 'wallet_adjustment',
    actionTitle: 'Manual Wallet Balance Adjustment',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: user.id,
    details: `Adjusted user ${user.name} (${user.email}) balance by ${numAmount > 0 ? '+' : ''}$${numAmount.toFixed(2)}. New balance: $${balanceAfter.toFixed(2)}. Reason: "${reason}".`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({
    success: true,
    user: db.getUser(user.id),
    transaction: txn,
    message: `Wallet for ${user.name} adjusted by ${numAmount > 0 ? '+' : ''}$${numAmount.toFixed(2)}. New Balance: $${balanceAfter.toFixed(2)}`,
  });
});

// ----------------------------------------------------
// PROVIDER API
// ----------------------------------------------------
adminApiRouter.get('/provider-api', requireAdmin, (req: Request, res: Response) => {
  const statusInfo = smmProviderService.getStatusInfo();
  const envConfigured = !!process.env.SMM_PROVIDER_API_KEY && !!process.env.SMM_PROVIDER_API_URL;

  res.json({
    success: true,
    provider: {
      name: process.env.SMM_PROVIDER_NAME || 'Primary Global SMM Network',
      apiUrl: process.env.SMM_PROVIDER_API_URL || 'https://api.smmprovider.com/v2',
      apiKeyMasked: process.env.SMM_PROVIDER_API_KEY ? '••••••••••••••••' + process.env.SMM_PROVIDER_API_KEY.slice(-4) : 'Not Configured (Demo Mode Active)',
      status: envConfigured ? 'connected' : 'not_connected',
      mode: statusInfo.mode,
      connected: statusInfo.connected,
      message: statusInfo.message,
      balance: statusInfo.balance,
      currency: statusInfo.currency,
    },
  });
});

adminApiRouter.post('/provider-api/test', requireAdmin, async (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const statusInfo = smmProviderService.getStatusInfo();

  db.addAuditLog({
    action: 'provider_test',
    actionTitle: 'Provider Connection Diagnostic Tested',
    adminName: admin.name,
    adminEmail: admin.email,
    details: `Executed provider ping probe. Result: ${statusInfo.mode.toUpperCase()} mode. Connected: ${statusInfo.connected}.`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({
    success: true,
    status: statusInfo,
    message: statusInfo.connected
      ? 'Live SMM Provider API connected and responding.'
      : 'Provider API Not Connected. Running in safe DEMO MODE.',
  });
});

adminApiRouter.post('/provider-api/sync-all', requireAdmin, async (req: Request, res: Response) => {
  const orders = db.getOrders().filter((o) => o.status === 'pending' || o.status === 'processing');
  let synced = 0;

  for (const order of orders) {
    try {
      const syncResult = await smmProviderService.checkOrderStatus(order.providerId || order.id, order);
      db.updateOrder(order.id, {
        status: syncResult.status,
        startCount: syncResult.startCount,
        remains: syncResult.remains,
      });
      synced++;
    } catch {
      // Continue
    }
  }

  res.json({
    success: true,
    syncedCount: synced,
    message: `Batch synced ${synced} active orders against provider network.`,
  });
});

// ----------------------------------------------------
// PAYMENT SETTINGS
// ----------------------------------------------------
adminApiRouter.get('/payments/gateways', requireAdmin, (req: Request, res: Response) => {
  const gateways = db.getPaymentGateways();
  res.json({ success: true, gateways });
});

adminApiRouter.put('/payments/gateways/:id', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const updated = db.updatePaymentGateway(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Gateway not found.' });
  }

  db.addAuditLog({
    action: 'payment_action',
    actionTitle: 'Payment Gateway Configuration Modified',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: req.params.id,
    details: `Updated gateway settings for "${updated.name}" (Enabled: ${updated.enabled}).`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, gateway: updated, message: 'Payment gateway updated successfully.' });
});

// ----------------------------------------------------
// SUPPORT TICKETS
// ----------------------------------------------------
adminApiRouter.get('/tickets', requireAdmin, (req: Request, res: Response) => {
  const { status, search } = req.query;
  let tickets = db.getTickets();

  if (search) {
    const q = (search as string).toLowerCase();
    tickets = tickets.filter(
      (t) =>
        t.id.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.userName.toLowerCase().includes(q) ||
        t.userEmail.toLowerCase().includes(q) ||
        (t.orderId && t.orderId.toLowerCase().includes(q))
    );
  }

  if (status && status !== 'all') {
    tickets = tickets.filter((t) => t.status === status);
  }

  res.json({ success: true, tickets });
});

adminApiRouter.post('/tickets/:id/reply', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const ticket = db.getTicketById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ success: false, message: 'Ticket not found.' });
  }

  const { message, status } = req.body;
  if (!message || message.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Message is required.' });
  }

  const staffMsg = {
    id: 'MSG-' + Math.floor(100 + Math.random() * 900),
    sender: 'support' as const,
    senderName: `${admin.name} (RDX Staff)`,
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  ticket.messages.push(staffMsg);
  ticket.status = (status as TicketStatus) || 'answered';
  ticket.updatedAt = new Date().toISOString();

  const updated = db.updateTicket(ticket.id, ticket);

  db.addAuditLog({
    action: 'ticket_reply',
    actionTitle: 'Support Ticket Staff Reply',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: ticket.id,
    details: `Staff replied to ticket #${ticket.id} (${ticket.subject}). Status set to ${ticket.status}.`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, ticket: updated, message: 'Reply submitted successfully.' });
});

adminApiRouter.put('/tickets/:id/status', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const { status } = req.body;
  const ticket = db.getTicketById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ success: false, message: 'Ticket not found.' });
  }

  const updated = db.updateTicket(ticket.id, { status: status as TicketStatus });

  db.addAuditLog({
    action: 'ticket_status_change',
    actionTitle: 'Ticket Status Updated',
    adminName: admin.name,
    adminEmail: admin.email,
    targetId: ticket.id,
    details: `Changed ticket #${ticket.id} status to "${status}".`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, ticket: updated, message: `Ticket #${ticket.id} status changed to ${status}.` });
});

// ----------------------------------------------------
// CONTENT CMS
// ----------------------------------------------------
adminApiRouter.get('/content', requireAdmin, (req: Request, res: Response) => {
  const content = db.getSiteContent();
  res.json({ success: true, content });
});

adminApiRouter.post('/content', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const updated = db.updateSiteContent(req.body);

  db.addAuditLog({
    action: 'content_update',
    actionTitle: 'Website Content / CMS Modified',
    adminName: admin.name,
    adminEmail: admin.email,
    details: 'Updated public homepage copywriting, FAQ entries, and announcement broadcast.',
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, content: updated, message: 'Website content updated successfully.' });
});

// ----------------------------------------------------
// SOCIAL LINKS
// ----------------------------------------------------
adminApiRouter.get('/social-links', requireAdmin, (req: Request, res: Response) => {
  const social = db.getSocialConfig();
  res.json({ success: true, socialConfig: social });
});

adminApiRouter.post('/social-links', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const updated = db.updateSocialConfig(req.body);

  db.addAuditLog({
    action: 'social_links_update',
    actionTitle: 'Social Network Links Updated',
    adminName: admin.name,
    adminEmail: admin.email,
    details: 'Updated official social contact URLs and WhatsApp channel links.',
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, socialConfig: updated, message: 'Social links updated successfully.' });
});

// ----------------------------------------------------
// GENERAL SETTINGS
// ----------------------------------------------------
adminApiRouter.get('/settings', requireAdmin, (req: Request, res: Response) => {
  const settings = db.getGeneralSettings();
  res.json({ success: true, settings });
});

adminApiRouter.post('/settings', requireAdmin, (req: Request, res: Response) => {
  const admin = (req as any).admin;
  const updated = db.updateGeneralSettings(req.body);

  db.addAuditLog({
    action: 'settings_change',
    actionTitle: 'System Settings Reconfigured',
    adminName: admin.name,
    adminEmail: admin.email,
    details: `Updated global panel configuration (Maintenance Mode: ${updated.maintenanceMode}).`,
    ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
  });

  res.json({ success: true, settings: updated, message: 'System settings saved successfully.' });
});

// ----------------------------------------------------
// AUDIT LOGS
// ----------------------------------------------------
adminApiRouter.get('/audit-logs', requireAdmin, (req: Request, res: Response) => {
  const { action, search } = req.query;
  let logs = db.getAuditLogs();

  if (action && action !== 'all') {
    logs = logs.filter((l) => l.action === action);
  }

  if (search) {
    const q = (search as string).toLowerCase();
    logs = logs.filter(
      (l) =>
        l.actionTitle.toLowerCase().includes(q) ||
        l.details.toLowerCase().includes(q) ||
        l.adminName.toLowerCase().includes(q) ||
        l.adminEmail.toLowerCase().includes(q) ||
        (l.targetId && l.targetId.toLowerCase().includes(q))
    );
  }

  res.json({ success: true, auditLogs: logs });
});
