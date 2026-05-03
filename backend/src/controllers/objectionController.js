const Deal = require('../models/Deal');
const { generateObjectionHandlingStrategy } = require('../services/objectionService');
const logger = require('../utils/logger');

// @desc    Handle client objection via AI
// @route   POST /api/v1/objections/handle
// @access  Private
const handleObjection = async (req, res, next) => {
  try {
    const { dealId, objection } = req.body;

    if (!dealId || !objection) {
      return res.status(400).json({ success: false, message: 'Deal ID and objection text are required' });
    }

    const deal = await Deal.findOne({ _id: dealId, orgId: req.user.orgId });
    if (!deal) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }

    const dealContext = {
      title: deal.title,
      value: deal.value,
      stage: deal.stage
    };

    const strategy = await generateObjectionHandlingStrategy(objection, dealContext);

    res.status(200).json({
      success: true,
      data: strategy
    });
  } catch (error) {
    logger.error(`Error handling objection: ${error.message}`);
    next(error);
  }
};

module.exports = { handleObjection };
