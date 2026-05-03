const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const { errorHandler, notFound } = require('./middlewares/errorMiddleware');

// Route Imports
const authRoutes = require('./routes/authRoutes');
const orgRoutes = require('./routes/orgRoutes');
const dealRoutes = require('./routes/dealRoutes');
const conversationRoutes = require('./routes/conversationRoutes');
const proposalRoutes = require('./routes/proposalRoutes');
const followupRoutes = require('./routes/followupRoutes');
const objectionRoutes = require('./routes/objectionRoutes');
const intelligenceRoutes = require('./routes/intelligenceRoutes');
const portalRoutes = require('./routes/portalRoutes');
const crmRoutes = require('./routes/crmRoutes');
const marketingRoutes = require('./routes/marketingRoutes');
const dataRoutes = require('./routes/dataRoutes');
const trackingRoutes = require('./routes/trackingRoutes');
const adminRoutes = require('./routes/adminRoutes');
const whatsappRoutes = require('./routes/whatsappRoutes');
const quotationRoutes = require('./routes/quotationRoutes');
const reportRoutes = require('./routes/reportRoutes');
const webhookRoutes = require('./routes/webhookRoutes');
const activityRoutes = require('./routes/activityRoutes');
const automationRoutes = require('./routes/automationRoutes');

const app = express();

// Performance & Security Middlewares
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5173'
  ],
  credentials: true
}));

// Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // Increased for development agility
  message: 'Too many requests from this IP, please try again after 15 minutes',
});
app.use('/api/', apiLimiter);

// Body Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); // Serve tracker.js

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/orgs', orgRoutes);
app.use('/api/v1/deals', dealRoutes);
app.use('/api/v1/conversations', conversationRoutes);
app.use('/api/v1/proposals', proposalRoutes);
app.use('/api/v1/followups', followupRoutes);
app.use('/api/v1/objections', objectionRoutes);
app.use('/api/v1/intelligence', intelligenceRoutes);
app.use('/api/v1/portal', portalRoutes);
app.use('/api/v1/crm', crmRoutes);
app.use('/api/v1/marketing', marketingRoutes);
app.use('/api/v1/data', dataRoutes);
app.use('/api/v1/track', trackingRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/track-event', trackingRoutes);
app.use('/api/v1/whatsapp', whatsappRoutes);
app.use('/api/v1/quotations', quotationRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/webhooks', webhookRoutes);
app.use('/api/v1/orgs/activity', activityRoutes);
app.use('/api/v1/automations', automationRoutes);

// Health Check
app.get('/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  res.status(200).json({ 
    status: 'OK', 
    message: 'API is running',
    database: dbStatus,
    timestamp: new Date()
  });
});

// AI Health Check Proxy (Public)
app.get('/api/v1/ai-health', async (req, res) => {
  try {
    const axios = require('axios');
    const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434/api/generate";
    const baseUrl = OLLAMA_URL.replace('/api/generate', '');
    await axios.get(`${baseUrl}/api/tags`, { timeout: 2000 });
    res.status(200).json({ status: 'online', model: process.env.OLLAMA_MODEL || 'smollm' });
  } catch (error) {
    res.status(503).json({ status: 'offline', message: 'Ollama is unreachable' });
  }
});

// 404 & Error Handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
