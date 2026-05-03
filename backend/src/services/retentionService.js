const logger = require('../utils/logger');
const { sendEmail } = require('../services/emailService');
const { Lead } = require('../models/Lead');

// This would be triggered when the tracker detects a "purchase" event
const handlePostPurchase = async (orgId, leadId, productDetails) => {
  try {
    const lead = await Lead.findById(leadId);
    if (!lead) return;

    // 1. Mark as customer
    lead.status = 'customer';
    await lead.save();

    // 2. Send Thank You Email
    await sendEmail({
      email: lead.email,
      subject: 'Thank you for your purchase!',
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>Thank you, ${lead.name}!</h2>
          <p>We appreciate your business. Your order for <strong>${productDetails.name}</strong> has been received.</p>
          <p>As a valued customer, you get 10% off your next purchase with code: <strong>LOYALTY10</strong></p>
          <hr />
          <p>You might also like these products based on your interest...</p>
        </div>
      `
    });

    // 3. Log the retention action
    logger.info(`Post-purchase sequence triggered for ${lead.email}`);
  } catch (error) {
    logger.error(`Post-Purchase Error: ${error.message}`);
  }
};

// Handle Revenue Recovery (Cart Abandonment / No Reply)
const handleRecovery = async (orgId, leadId, reason) => {
  try {
    const { Lead } = require('../models/Lead');
    const lead = await Lead.findById(leadId);
    if (!lead) return;

    let subject = '';
    let message = '';

    if (reason === 'abandoned_cart') {
      subject = 'Wait! You left something behind...';
      message = `Hi ${lead.name}, we noticed you were interested in our products but didn't finish your checkout. Use code <strong>URGENT5</strong> for an extra 5% off if you complete it in the next 2 hours!`;
    } else if (reason === 'no_reply') {
      subject = 'Still interested?';
      message = `Hi ${lead.name}, I noticed we haven't heard back from you. Our exclusive offer for your industry is expiring soon. Should we hold your spot?`;
    }

    // 1. Send Recovery Email
    await sendEmail({
      email: lead.email,
      subject,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #3b82f6;">${subject}</h2>
          <p>${message}</p>
          <a href="#" style="display: inline-block; padding: 10px 20px; background: #3b82f6; color: white; border-radius: 5px; text-decoration: none; font-weight: bold;">Return to Deal</a>
        </div>
      `
    });

    // 2. Trigger WhatsApp (Simulation)
    const { sendWhatsAppMessage } = require('./whatsappService');
    await sendWhatsAppMessage(orgId, lead.phone, 'revenue_recovery_urgency', { leadName: lead.name });

    logger.info(`Recovery sequence [${reason}] triggered for ${lead.email}`);
  } catch (error) {
    logger.error(`Recovery Error: ${error.message}`);
  }
};

module.exports = { handlePostPurchase, handleRecovery };
