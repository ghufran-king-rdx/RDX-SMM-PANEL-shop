import express, { Request, Response } from 'express';
import { db } from '../db';
import { smmProviderService } from '../services/providerService';
import { Order, SupportTicket, Transaction, User } from '../../src/types';
import { adminApiRouter } from './adminApi';

export const apiRouter = express.Router();

// Middleware to parse JSON
apiRouter.use(express.json());

// Mount Admin API sub-router under /api/admin
apiRouter.use('/admin', adminApiRouter);


// Helper to get active user (defaults to seeded demo user for client ease)
function getCurrentUser(req: Request): User {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    const found = db.getUser(token);
    if (found) return found;
  }
  // Default to demo user
  const demoUser = db.getUser('usr_rdx_demo');
  if (demoUser) return demoUser;
  // Fallback
  return {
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
    createdAt: new Date().toISOString()
  };
}

// ----------------------------------------------------
// PROVIDER STATUS
// ----------------------------------------------------
apiRouter.get('/provider/status', (req: Request, res: Response) => {
  const statusInfo = smmProviderService.getStatusInfo();
  res.json(statusInfo);
});

// ----------------------------------------------------
// AUTHENTICATION & PROFILE
// ----------------------------------------------------
apiRouter.get('/auth/me', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  res.json({ success: true, user });
});

apiRouter.post('/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide both email and password.' });
  }

  const user = db.getUser(email) || db.getUser('usr_rdx_demo');
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  }

  res.json({
    success: true,
    token: user.id,
    user,
    message: 'Welcome back to RDX SMM PANEL SHOP!'
  });
});

apiRouter.post('/auth/register', (req: Request, res: Response) => {
  const { name, email, whatsapp, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
  }

  const existing = db.getUser(email);
  if (existing) {
    return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
  }

  const newUser: User = {
    id: 'usr_' + Math.random().toString(36).substring(2, 9),
    name,
    email,
    whatsapp: whatsapp || '',
    balance: 2.00, // Welcome Demo Credit!
    currency: 'USD',
    apiKey: 'rdx_key_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
    twoFactorEnabled: false,
    notifications: {
      orderUpdates: true,
      depositUpdates: true,
      ticketReplies: true,
      newsletter: true
    },
    totalSpent: 0,
    totalOrders: 0,
    createdAt: new Date().toISOString()
  };

  db.createUser(newUser);

  // Add welcome bonus transaction
  db.createTransaction({
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    userId: newUser.id,
    type: 'bonus',
    amount: 2.00,
    balanceBefore: 0.00,
    balanceAfter: 2.00,
    description: 'Welcome Sign-up Bonus Credit ($2.00)',
    status: 'completed',
    createdAt: new Date().toISOString()
  });

  res.json({
    success: true,
    token: newUser.id,
    user: newUser,
    message: 'Registration successful! $2.00 welcome demo balance added.'
  });
});

apiRouter.post('/auth/google', (req: Request, res: Response) => {
  // Google OAuth architecture handler
  const { email, name } = req.body;
  const targetEmail = email || 'ghufranking93@gmail.com';
  let user = db.getUser(targetEmail);

  if (!user) {
    user = {
      id: 'usr_g_' + Math.random().toString(36).substring(2, 9),
      name: name || 'Google Verified User',
      email: targetEmail,
      whatsapp: '+92 311 3106280',
      balance: 10.00,
      currency: 'USD',
      apiKey: 'rdx_key_' + Math.random().toString(36).substring(2, 15),
      twoFactorEnabled: false,
      notifications: {
        orderUpdates: true,
        depositUpdates: true,
        ticketReplies: true,
        newsletter: true
      },
      totalSpent: 0,
      totalOrders: 0,
      createdAt: new Date().toISOString()
    };
    db.createUser(user);
  }

  res.json({
    success: true,
    token: user.id,
    user,
    message: 'Authenticated with Google successfully.'
  });
});

apiRouter.post('/auth/forgot-password', (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email address is required.' });
  }

  // Simulated email dispatch
  res.json({
    success: true,
    message: `Password reset instructions and security PIN have been dispatched to ${email}.`
  });
});

apiRouter.post('/auth/update-profile', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const { name, whatsapp, currency, notifications, twoFactorEnabled } = req.body;

  const updated = db.updateUser(user.id, {
    ...(name ? { name } : {}),
    ...(whatsapp !== undefined ? { whatsapp } : {}),
    ...(currency ? { currency } : {}),
    ...(notifications ? { notifications } : {}),
    ...(twoFactorEnabled !== undefined ? { twoFactorEnabled } : {})
  });

  res.json({ success: true, user: updated, message: 'Profile updated successfully.' });
});

apiRouter.post('/auth/generate-api-key', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const newKey = 'rdx_live_sec_' + Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
  const updated = db.updateUser(user.id, { apiKey: newKey });
  res.json({ success: true, apiKey: newKey, user: updated, message: 'New API Key generated successfully.' });
});

// ----------------------------------------------------
// SERVICES & CATEGORIES
// ----------------------------------------------------
apiRouter.get('/services', (req: Request, res: Response) => {
  const services = db.getServices();
  res.json({ success: true, services });
});

apiRouter.get('/services/:id', (req: Request, res: Response) => {
  const service = db.getServiceById(parseInt(req.params.id));
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found.' });
  }
  res.json({ success: true, service });
});

apiRouter.get('/categories', (req: Request, res: Response) => {
  const categories = db.getCategories();
  res.json({ success: true, categories });
});

// ----------------------------------------------------
// ORDERS
// ----------------------------------------------------
apiRouter.get('/orders', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const { status, search } = req.query;
  let orders = db.getOrders(user.id);

  if (status && status !== 'all') {
    orders = orders.filter((o) => o.status === status);
  }

  if (search) {
    const q = (search as string).toLowerCase();
    orders = orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.serviceName.toLowerCase().includes(q) ||
        o.link.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, orders });
});

apiRouter.get('/orders/:id', (req: Request, res: Response) => {
  const order = db.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }
  res.json({ success: true, order });
});

apiRouter.post('/orders', async (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const { serviceId, link, quantity, comments } = req.body;

  // 1. Validate inputs
  if (!serviceId) {
    return res.status(400).json({ success: false, message: 'Please select a service.' });
  }

  const service = db.getServiceById(Number(serviceId));
  if (!service) {
    return res.status(404).json({ success: false, message: 'Selected service does not exist or is disabled.' });
  }

  if (!link || typeof link !== 'string' || link.trim().length < 4) {
    return res.status(400).json({ success: false, message: 'Please provide a valid URL or username link.' });
  }

  const numQuantity = parseInt(quantity, 10);
  if (isNaN(numQuantity) || numQuantity < service.min || numQuantity > service.max) {
    return res.status(400).json({
      success: false,
      message: `Quantity must be between ${service.min.toLocaleString()} and ${service.max.toLocaleString()}.`
    });
  }

  // 2. Calculate price (rate is per 1000)
  const charge = parseFloat(((service.rate / 1000) * numQuantity).toFixed(4));

  // 3. Balance verification
  if (user.balance < charge) {
    return res.status(400).json({
      success: false,
      insufficientBalance: true,
      required: charge,
      available: user.balance,
      message: `Insufficient wallet balance ($${user.balance.toFixed(2)}). Total cost is $${charge.toFixed(2)}. Please add funds to proceed.`
    });
  }

  // 4. Dispatch to SMM Provider
  const providerResult = await smmProviderService.createOrder({
    serviceId: service.id,
    link: link.trim(),
    quantity: numQuantity,
    comments
  });

  if (!providerResult.success) {
    return res.status(500).json({
      success: false,
      message: providerResult.errorMessage || 'Failed to submit order to provider.'
    });
  }

  // 5. Deduct user balance
  const balanceBefore = user.balance;
  const balanceAfter = parseFloat((user.balance - charge).toFixed(4));
  db.updateUser(user.id, {
    balance: balanceAfter,
    totalSpent: parseFloat((user.totalSpent + charge).toFixed(4)),
    totalOrders: user.totalOrders + 1
  });

  // 6. Create order record
  const orderId = 'ORD-' + Math.floor(10000 + Math.random() * 90000);
  const newOrder: Order = {
    id: orderId,
    userId: user.id,
    serviceId: service.id,
    serviceName: service.name,
    platform: service.platform,
    category: service.category,
    link: link.trim(),
    quantity: numQuantity,
    charge,
    status: providerResult.status,
    startCount: providerResult.startCount,
    remains: numQuantity,
    runs: 1,
    comments: comments || undefined,
    refillStatus: service.refill ? 'eligible' : 'not_eligible',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    providerId: providerResult.providerOrderId,
    isDemo: providerResult.isDemo,
    history: [
      {
        status: providerResult.status,
        timestamp: new Date().toISOString(),
        note: providerResult.isDemo
          ? 'Order created in Demo Mode (Provider simulated).'
          : 'Order successfully sent to live provider network.'
      }
    ]
  };

  db.createOrder(newOrder);

  // 7. Create ledger transaction
  db.createTransaction({
    id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
    userId: user.id,
    type: 'order_charge',
    amount: -charge,
    balanceBefore,
    balanceAfter,
    description: `Charge for Order #${orderId} (${service.category})`,
    referenceId: orderId,
    status: 'completed',
    createdAt: new Date().toISOString()
  });

  res.json({
    success: true,
    order: newOrder,
    remainingBalance: balanceAfter,
    message: `Order #${orderId} placed successfully!`
  });
});

apiRouter.post('/orders/:id/refill', async (req: Request, res: Response) => {
  const order = db.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }

  if (order.refillStatus === 'not_eligible') {
    return res.status(400).json({ success: false, message: 'This service does not support refill warranty.' });
  }

  const result = await smmProviderService.requestRefill(order.providerId || order.id);
  if (result.success) {
    db.updateOrder(order.id, {
      refillRequested: true,
      refillStatus: 'requested'
    });
  }

  res.json(result);
});

apiRouter.post('/orders/:id/cancel', async (req: Request, res: Response) => {
  const order = db.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }

  if (order.status === 'completed') {
    return res.status(400).json({ success: false, message: 'Completed orders cannot be cancelled.' });
  }

  const result = await smmProviderService.requestCancel(order.providerId || order.id);
  if (result.success) {
    // Refund order
    const user = getCurrentUser(req);
    const balanceBefore = user.balance;
    const refundAmount = order.charge;
    const balanceAfter = balanceBefore + refundAmount;

    db.updateUser(user.id, { balance: balanceAfter });
    db.updateOrder(order.id, { status: 'cancelled' });

    db.createTransaction({
      id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
      userId: user.id,
      type: 'refund',
      amount: refundAmount,
      balanceBefore,
      balanceAfter,
      description: `Refund for Cancelled Order #${order.id}`,
      referenceId: order.id,
      status: 'completed',
      createdAt: new Date().toISOString()
    });
  }

  res.json(result);
});

apiRouter.post('/orders/:id/sync', async (req: Request, res: Response) => {
  const order = db.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found.' });
  }

  const syncResult = await smmProviderService.checkOrderStatus(order.providerId || order.id, order);
  const updated = db.updateOrder(order.id, {
    status: syncResult.status,
    startCount: syncResult.startCount,
    remains: syncResult.remains,
    ...(syncResult.refillStatus ? { refillStatus: syncResult.refillStatus } : {})
  });

  res.json({
    success: true,
    order: updated,
    message: `Order status synced: ${syncResult.status.toUpperCase()}`
  });
});

// ----------------------------------------------------
// WALLET & TRANSACTIONS
// ----------------------------------------------------
apiRouter.get('/wallet', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const transactions = db.getTransactions(user.id);
  const totalDeposited = transactions
    .filter((t) => t.type === 'deposit' && t.status === 'completed')
    .reduce((acc, curr) => acc + curr.amount, 0);

  res.json({
    success: true,
    balance: user.balance,
    currency: user.currency,
    totalSpent: user.totalSpent,
    totalDeposited,
    totalOrders: user.totalOrders,
    recentTransactions: transactions.slice(0, 5)
  });
});

apiRouter.post('/wallet/deposit', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const { amount, method, referenceCode } = req.body;

  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount < 1) {
    return res.status(400).json({ success: false, message: 'Minimum deposit amount is $1.00.' });
  }

  // Bonus calculation (e.g. 5% on crypto)
  let bonus = 0;
  if (method && method.toLowerCase().includes('crypto')) {
    bonus = parseFloat((numAmount * 0.05).toFixed(2));
  }

  const totalCredit = numAmount + bonus;
  const balanceBefore = user.balance;
  const balanceAfter = parseFloat((user.balance + totalCredit).toFixed(2));

  // Update user balance
  db.updateUser(user.id, { balance: balanceAfter });

  // Record Deposit Transaction
  const txnId = 'TXN-' + Math.floor(10000 + Math.random() * 90000);
  const txn = db.createTransaction({
    id: txnId,
    userId: user.id,
    type: 'deposit',
    amount: numAmount,
    balanceBefore,
    balanceAfter: balanceBefore + numAmount,
    description: `Deposit via ${method || 'Instant Sandbox Gateway'}`,
    paymentMethod: method || 'Credit Card / Sandbox',
    referenceId: referenceCode || ('PAY-' + Math.floor(100000 + Math.random() * 900000)),
    status: 'completed',
    createdAt: new Date().toISOString()
  });

  if (bonus > 0) {
    db.createTransaction({
      id: 'TXN-' + Math.floor(10000 + Math.random() * 90000),
      userId: user.id,
      type: 'bonus',
      amount: bonus,
      balanceBefore: balanceBefore + numAmount,
      balanceAfter,
      description: `Deposit Bonus (+5% Promotional Credit)`,
      status: 'completed',
      createdAt: new Date().toISOString()
    });
  }

  res.json({
    success: true,
    newBalance: balanceAfter,
    transaction: txn,
    bonusApplied: bonus,
    message: `$${numAmount.toFixed(2)} deposited successfully! New balance: $${balanceAfter.toFixed(2)}`
  });
});

apiRouter.get('/transactions', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const { type, search } = req.query;
  let txns = db.getTransactions(user.id);

  if (type && type !== 'all') {
    txns = txns.filter((t) => t.type === type);
  }

  if (search) {
    const q = (search as string).toLowerCase();
    txns = txns.filter(
      (t) =>
        t.id.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.referenceId && t.referenceId.toLowerCase().includes(q))
    );
  }

  res.json({ success: true, transactions: txns });
});

// ----------------------------------------------------
// SUPPORT TICKETS
// ----------------------------------------------------
apiRouter.get('/tickets', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const { status } = req.query;
  let tickets = db.getTickets(user.id);

  if (status && status !== 'all') {
    tickets = tickets.filter((t) => t.status === status);
  }

  res.json({ success: true, tickets });
});

apiRouter.get('/tickets/:id', (req: Request, res: Response) => {
  const ticket = db.getTicketById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ success: false, message: 'Ticket not found.' });
  }
  res.json({ success: true, ticket });
});

apiRouter.post('/tickets', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const { subject, category, message, orderId, priority } = req.body;

  if (!subject || !message) {
    return res.status(400).json({ success: false, message: 'Subject and message are required.' });
  }

  const ticketId = 'TCK-' + Math.floor(1000 + Math.random() * 9000);
  const newTicket: SupportTicket = {
    id: ticketId,
    userId: user.id,
    userEmail: user.email,
    userName: user.name,
    subject,
    category: category || 'order_issue',
    orderId: orderId || undefined,
    status: 'open',
    priority: priority || 'normal',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: 'MSG-' + Math.floor(100 + Math.random() * 900),
        sender: 'user',
        senderName: user.name,
        message,
        createdAt: new Date().toISOString()
      }
    ]
  };

  db.createTicket(newTicket);

  res.json({
    success: true,
    ticket: newTicket,
    message: `Support ticket #${ticketId} created. Our 24/7 team will respond shortly.`
  });
});

apiRouter.post('/tickets/:id/reply', (req: Request, res: Response) => {
  const user = getCurrentUser(req);
  const ticket = db.getTicketById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ success: false, message: 'Ticket not found.' });
  }

  const { message } = req.body;
  if (!message || message.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Reply message cannot be empty.' });
  }

  const userMsg = {
    id: 'MSG-' + Math.floor(100 + Math.random() * 900),
    sender: 'user' as const,
    senderName: user.name,
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  ticket.messages.push(userMsg);
  ticket.status = 'open';
  ticket.updatedAt = new Date().toISOString();

  // Auto-respond simulation if in demo mode after 2 seconds
  setTimeout(() => {
    ticket.messages.push({
      id: 'MSG-' + Math.floor(100 + Math.random() * 900),
      sender: 'support',
      senderName: 'RDX Dedicated Help Desk',
      message: 'Thank you for your update! We have noted your details and our technical dispatch team is reviewing the server status logs. Please allow a few minutes for verification.',
      createdAt: new Date().toISOString()
    });
    ticket.status = 'pending';
    db.updateTicket(ticket.id, ticket);
  }, 2000);

  db.updateTicket(ticket.id, ticket);

  res.json({ success: true, ticket });
});

apiRouter.post('/tickets/:id/close', (req: Request, res: Response) => {
  const ticket = db.getTicketById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ success: false, message: 'Ticket not found.' });
  }

  const updated = db.updateTicket(ticket.id, { status: 'closed' });
  res.json({ success: true, ticket: updated, message: 'Ticket marked as closed.' });
});

// ----------------------------------------------------
// CONTACT & SOCIAL CONFIG
// ----------------------------------------------------
apiRouter.get('/settings/social', (req: Request, res: Response) => {
  const config = db.getSocialConfig();
  res.json({ success: true, config });
});

apiRouter.post('/contact', (req: Request, res: Response) => {
  const { name, email, subject, message, whatsapp } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
  }

  res.json({
    success: true,
    message: 'Your message has been sent to RDX Customer Support! We will reply via email and WhatsApp promptly.'
  });
});
