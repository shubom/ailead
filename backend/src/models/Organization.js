const mongoose = require('mongoose');

const organizationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  subscriptionPlan: {
    type: String,
    enum: ['free', 'starter', 'pro', 'agency'],
    default: 'free'
  },
  subscriptionStatus: { 
    type: String, 
    enum: ['active', 'past_due', 'canceled', 'incomplete', 'trialing'],
    default: 'trialing' 
  },
  limits: {
    userLimit: { type: Number, default: 2 },
    leadLimit: { type: Number, default: 10 },
    automationAccess: { type: Boolean, default: false },
    modulesEnabled: { 
      type: [String], 
      default: ['crm', 'dashboard'] 
    }
  },
  stripeCustomerId: {
    type: String,
    select: false
  },
  stripeSubscriptionId: { type: String, select: false },
  referralCode: { type: String, unique: true, sparse: true },
  referredBy: { type: String },
  aiUsageLimit: {
    type: Number,
    default: 100 
  },
  currentAiUsage: {
    type: Number,
    default: 0
  },
  branding: {
    logo: String,
    primaryColor: { type: String, default: '#3b82f6' },
    companyWebsite: String
  },
  settings: {
    whatsappEnabled: { type: Boolean, default: false },
    emailEnabled: { type: Boolean, default: true },
    autoReplyEnabled: { type: Boolean, default: true }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Organization', organizationSchema);
