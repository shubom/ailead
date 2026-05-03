const { generatePricingIntelligence } = require('../services/pricingService');
const { recoverGhostClients } = require('../services/ghostRecoveryService');
const logger = require('../utils/logger');

// @desc    Get pricing intelligence for a specific deal
// @route   GET /api/v1/intelligence/pricing/:dealId
// @access  Private
const getPricingIntelligence = async (req, res, next) => {
  try {
    const intelligence = await generatePricingIntelligence(req.params.dealId, req.user.orgId);
    res.status(200).json({ success: true, data: intelligence });
  } catch (error) {
    logger.error(`Error in pricing intelligence: ${error.message}`);
    next(error);
  }
};

// @desc    Run ghost client detection and recovery
// @route   GET /api/v1/intelligence/ghost-recovery
// @access  Private
const runGhostRecovery = async (req, res, next) => {
  try {
    const recoveryData = await recoverGhostClients(req.user.orgId);
    res.status(200).json({ success: true, count: recoveryData.length, data: recoveryData });
  } catch (error) {
    logger.error(`Error in ghost recovery: ${error.message}`);
    next(error);
  }
};

module.exports = { getPricingIntelligence, runGhostRecovery };
