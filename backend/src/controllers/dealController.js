const Deal = require('../models/Deal');
const logger = require('../utils/logger');
const { calculateDealScore } = require('../services/scoringEngine');

// @desc    Get all deals for the organization
// @route   GET /api/v1/deals
// @access  Private
const getDeals = async (req, res, next) => {
  try {
    const deals = await Deal.find({ orgId: req.user.orgId })
                            .populate('ownerId', 'name email')
                            .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: deals.length,
      data: deals
    });
  } catch (error) {
    logger.error(`Error fetching deals: ${error.message}`);
    next(error);
  }
};

// @desc    Get single deal by ID
// @route   GET /api/v1/deals/:id
// @access  Private
const getDealById = async (req, res, next) => {
  try {
    const deal = await Deal.findOne({ _id: req.params.id, orgId: req.user.orgId })
                           .populate('ownerId', 'name email');
    
    if (!deal) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }

    res.status(200).json({ success: true, data: deal });
  } catch (error) {
    logger.error(`Error fetching deal ${req.params.id}: ${error.message}`);
    next(error);
  }
}

// @desc    Create a new deal
// @route   POST /api/v1/deals
// @access  Private
const createDeal = async (req, res, next) => {
  try {
    req.body.orgId = req.user.orgId;
    
    if (!req.body.ownerId) {
      req.body.ownerId = req.user._id;
    }

    const deal = await Deal.create(req.body);
    
    res.status(201).json({
      success: true,
      data: deal
    });
  } catch (error) {
    logger.error(`Error creating deal: ${error.message}`);
    next(error);
  }
};

// @desc    Update a deal (including stage changes)
// @route   PATCH /api/v1/deals/:id
// @access  Private
const updateDeal = async (req, res, next) => {
  try {
    let deal = await Deal.findOne({ _id: req.params.id, orgId: req.user.orgId });

    if (!deal) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }

    deal = await Deal.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: deal
    });
  } catch (error) {
    logger.error(`Error updating deal: ${error.message}`);
    next(error);
  }
};

// @desc    Delete a deal
// @route   DELETE /api/v1/deals/:id
// @access  Private
const deleteDeal = async (req, res, next) => {
  try {
    const deal = await Deal.findOne({ _id: req.params.id, orgId: req.user.orgId });

    if (!deal) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }

    await deal.deleteOne();

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    logger.error(`Error deleting deal: ${error.message}`);
    next(error);
  }
};

// @desc    Calculate and get deal score with suggestions
// @route   GET /api/v1/deals/:id/score
// @access  Private
const getDealScore = async (req, res, next) => {
  try {
    const result = await calculateDealScore(req.params.id, req.user.orgId);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    logger.error(`Error calculating score for deal ${req.params.id}: ${error.message}`);
    next(error);
  }
};

module.exports = { getDeals, getDealById, createDeal, updateDeal, deleteDeal, getDealScore };
