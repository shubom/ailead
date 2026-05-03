const mongoose = require('mongoose');
const User = require('../models/User');
const Organization = require('../models/Organization');
const { Lead, Timeline } = require('../models/Lead');
const Conversation = require('../models/Conversation');
const { Website, Visitor, TrackingEvent } = require('../models/Tracking');
const logger = require('../utils/logger');

const seedDemoData = async (orgId, userId) => {
  try {
    logger.info(`Seeding demo data for Organization: ${orgId}`);

    // 1. Create a Website
    const site = await Website.create({
      orgId,
      name: 'Demo E-commerce Store',
      domain: 'demo-store.com',
      siteId: `SITE_DEMO_${Math.random().toString(36).substring(7).toUpperCase()}`
    });

    // 2. Create Visitors & Events
    const visitorId = 'V_DEMO_USER_1';
    await Visitor.create({
      orgId,
      siteId: site.siteId,
      visitorId,
      device: 'Desktop',
      location: 'New York, US'
    });

    const events = [
      { eventType: 'page_view', url: 'https://demo-store.com/' },
      { eventType: 'page_view', url: 'https://demo-store.com/products/iphone-15' },
      { eventType: 'add_to_cart', url: 'https://demo-store.com/products/iphone-15', metadata: { product: 'iPhone 15', price: 999 } },
      { eventType: 'checkout', url: 'https://demo-store.com/checkout' }
    ];

    for (const e of events) {
      await TrackingEvent.create({ ...e, orgId, siteId: site.siteId, visitorId });
    }

    // 3. Create Leads
    const lead = await Lead.create({
      orgId,
      name: 'John Doe (Demo)',
      email: 'john@example.com',
      phone: '+15551234567',
      source: 'website',
      budget: 1000,
      status: 'qualified',
      temperature: 'hot',
      probability: 85,
      industry: 'ecommerce'
    });

    // 4. Create Conversations
    await Conversation.create({
      orgId,
      dealId: lead._id,
      source: 'chat',
      rawText: 'I am interested in buying the iPhone 15. Do you have any discounts?',
      aiAnalysis: {
        intent: 'Buying',
        sentiment: 'Positive',
        suggestedReply: 'Yes John! We currently have a 5% discount for first-time buyers. Would you like the coupon code?'
      },
      nextAction: 'Send Discount Code',
      dealScore: 85
    });

    // 5. Add Timeline
    await Timeline.create({
      leadId: lead._id,
      orgId,
      action: 'Lead Qualified',
      details: 'AI detected high buying intent from website behavior.'
    });

    logger.info('Demo data seeding completed successfully!');
    return true;
  } catch (error) {
    logger.error(`Seeding Error: ${error.message}`);
    return false;
  }
};

module.exports = { seedDemoData };
