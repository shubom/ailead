const { Website, Visitor, TrackingEvent } = require('../models/Tracking');
const { Lead } = require('../models/Lead');
const logger = require('../utils/logger');
const { triggerWebhook } = require('../services/webhookService');

// @desc    Process incoming tracking event
// @route   POST /api/v1/track
// @access  Public (Validated by Site ID)
const trackEvent = async (req, res) => {
  try {
    const { site_id, visitor_id, event, data, url, timestamp } = req.body;

    if (!site_id || !event) {
      return res.status(400).json({ success: false, message: 'Missing required tracking data' });
    }

    // 1. Validate Website
    const website = await Website.findOne({ siteId: site_id, isActive: true });
    if (!website) {
      return res.status(404).json({ success: false, message: 'Invalid or inactive site ID' });
    }

    // 2. Manage Visitor
    let visitor = await Visitor.findOne({ visitorId: visitor_id, orgId: website.orgId });
    if (!visitor) {
      visitor = await Visitor.create({
        orgId: website.orgId,
        siteId: site_id,
        visitorId: visitor_id,
        userAgent: req.headers['user-agent'],
        ip: req.ip
      });
    } else {
      visitor.lastVisit = new Date();
      await visitor.save();
    }

    // 3. Store Event
    const trackingEvent = await TrackingEvent.create({
      orgId: website.orgId,
      siteId: site_id,
      visitorId: visitor_id,
      eventType: event,
      url,
      metadata: data,
      timestamp: timestamp || new Date()
    });

    // 4. Advanced Logic: Trigger Automations (Section 10)
    // Example: IF visitor views product twice, trigger webhook/follow-up
    if (event === 'page_view') {
      const viewCount = await TrackingEvent.countDocuments({ 
        visitorId: visitor_id, 
        eventType: 'page_view',
        url 
      });
      
      if (viewCount >= 2) {
        await triggerWebhook(website.orgId, 'lead.interested', { visitor, url, viewCount });
      }
    }

    // 4. Funnel Automation: Abandoned Cart (Section 5)
    if (event === 'add_to_cart') {
      const { sendWhatsAppMessage } = require('../services/whatsappService');
      
      // Trigger immediate WhatsApp "Don't miss out" message
      if (visitor.ip) { // Assuming we have a way to link to a phone number or just logging for now
        await sendWhatsAppMessage(website.orgId, 'CUSTOMER_PHONE', 'abandoned_cart', {
          product: data?.product || 'Items in your cart',
          link: `${website.domain}/checkout?visitor_id=${visitor_id}`
        });
      }
    }

    // 5. Funnel Automation: Purchase (Section 5 & 10)
    if (event === 'purchase') {
      const { handlePostPurchase } = require('../services/retentionService');
      
      if (visitor.leadId) {
        await handlePostPurchase(website.orgId, visitor.leadId, {
          name: data?.product || 'Product',
          amount: data?.amount
        });
      }

      const { sendWhatsAppMessage } = require('../services/whatsappService');
      await sendWhatsAppMessage(website.orgId, 'CUSTOMER_PHONE', 'thank_you_purchase', {
        amount: data?.amount
      });
    }

    // 6. Funnel Automation: Checkout Assist
    if (event === 'checkout') {
      const io = req.app.get('io');
      if (io) {
        io.to(website.orgId.toString()).emit('notification', {
          type: 'HIGH_INTENT',
          message: `Someone is at checkout on ${website.name}!`,
          visitorId: visitor_id
        });
      }
    }

    res.status(200).json({ success: true, message: 'Event tracked' });
  } catch (error) {
    logger.error(`Tracking Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Internal tracking error' });
  }
};

// @desc    Register a new website for tracking
// @route   POST /api/v1/track/register
// @access  Private
const registerWebsite = async (req, res) => {
  try {
    const { name, domain } = req.body;
    const siteId = `SITE_${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
    
    const website = await Website.create({
      orgId: req.user.orgId,
      name,
      domain,
      siteId
    });

    res.status(201).json({ success: true, data: website });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { trackEvent, registerWebsite };
