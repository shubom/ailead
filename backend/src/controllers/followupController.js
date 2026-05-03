const Followup = require('../models/Followup');
const Deal = require('../models/Deal');
const { scheduleFollowupJob } = require('../workers/followupWorker');
const logger = require('../utils/logger');

// @desc    Schedule a new followup
// @route   POST /api/v1/followups
// @access  Private
const createFollowup = async (req, res, next) => {
  try {
    const { dealId, type, scheduledAt, content } = req.body;

    const deal = await Deal.findOne({ _id: dealId, orgId: req.user.orgId });
    if (!deal) return res.status(404).json({ success: false, message: 'Deal not found' });

    const followup = await Followup.create({
      orgId: req.user.orgId,
      dealId,
      type,
      scheduledAt,
      content,
      status: 'pending'
    });

    // Calculate delay in milliseconds
    const delay = new Date(scheduledAt).getTime() - Date.now();
    
    // If it's in the past, send immediately
    const safeDelay = delay > 0 ? delay : 0;

    // Add to Redis Queue
    await scheduleFollowupJob(followup._id, safeDelay);

    res.status(201).json({ success: true, data: followup });
  } catch (error) {
    logger.error(`Error creating followup: ${error.message}`);
    next(error);
  }
};

// @desc    Get followups for a deal
// @route   GET /api/v1/followups/:dealId
// @access  Private
const getDealFollowups = async (req, res, next) => {
  try {
    const followups = await Followup.find({ dealId: req.params.dealId, orgId: req.user.orgId })
                                    .sort({ scheduledAt: 1 });
    res.status(200).json({ success: true, count: followups.length, data: followups });
  } catch (error) {
    logger.error(`Error fetching followups: ${error.message}`);
    next(error);
  }
};

module.exports = { createFollowup, getDealFollowups };
