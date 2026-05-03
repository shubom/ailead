const axios = require('axios');
const Webhook = require('../models/Webhook');
const logger = require('../utils/logger');

/**
 * Section 10: AUTOMATION ENGINE (Webhooks)
 * Triggers external workflows in Zapier, Make (Integromat), or custom apps.
 */
const triggerWebhook = async (orgId, event, data) => {
  try {
    const webhooks = await Webhook.find({ orgId, events: event, isActive: true });
    
    const deliveryPromises = webhooks.map(webhook => {
      return axios.post(webhook.url, {
        event,
        timestamp: new Date(),
        data,
        orgId
      }, {
        headers: {
          'X-Webhook-Secret': webhook.secret,
          'Content-Type': 'application/json'
        },
        timeout: 5000
      }).catch(err => {
        logger.error(`Webhook Delivery Failed to ${webhook.url}: ${err.message}`);
      });
    });

    await Promise.all(deliveryPromises);
  } catch (error) {
    logger.error(`Error in triggerWebhook: ${error.message}`);
  }
};

module.exports = { triggerWebhook };
