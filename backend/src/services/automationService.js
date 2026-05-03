const { Lead } = require('../models/Lead');
const { handleRecovery } = require('./retentionService');
const logger = require('../utils/logger');

/**
 * Automation Engine: Periodically runs checks for revenue recovery
 */
const runAutomationCycle = async (orgId) => {
  try {
    logger.info(`Starting Automation Cycle for Org: ${orgId}`);

    // 1. Detect Abandoned Carts (leads with 'add_to_cart' but no 'purchase' in last 24h)
    const abandonmentLeads = await Lead.find({
      orgId,
      'journey.event': 'add_to_cart',
      'journey.event': { $ne: 'purchase' },
      status: { $ne: 'closed' }
    });

    for (const lead of abandonmentLeads) {
      // Logic: If last 'add_to_cart' was > 1 hour ago and no purchase yet
      await handleRecovery(orgId, lead._id, 'abandoned_cart');
    }

    // 2. Detect "No Reply" (qualified leads with no activity in 3 days)
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    const silentLeads = await Lead.find({
      orgId,
      status: 'qualified',
      updatedAt: { $lt: threeDaysAgo }
    });

    for (const lead of silentLeads) {
      await handleRecovery(orgId, lead._id, 'no_reply');
    }

    // 3. Smart Segmentation: Tag high intent buyers
    await Lead.updateMany(
      { orgId, aiScore: { $gt: 80 } },
      { $addToSet: { tags: 'high_intent_priority' } }
    );

    return { success: true, processed: abandonmentLeads.length + silentLeads.length };
  } catch (error) {
    logger.error(`Automation Cycle Error: ${error.message}`);
    throw error;
  }
};

module.exports = { runAutomationCycle };
