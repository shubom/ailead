const Deal = require('../models/Deal');
const { Lead } = require('../models/Lead');
const TrackingEvent = require('../models/Tracking');
const logger = require('../utils/logger');

// @desc    Get Sales and Conversion Stats
// @route   GET /api/v1/reports/sales
// @access  Private
const getSalesReport = async (req, res) => {
  try {
    const orgId = req.user.orgId;

    // 1. Total Revenue (Won deals)
    const wonDeals = await Deal.find({ orgId, stage: 'won' });
    const totalRevenue = wonDeals.reduce((sum, deal) => sum + (deal.value || 0), 0);

    // 2. Conversion Rate (Customers / Total Leads)
    const totalLeads = await Lead.countDocuments({ orgId });
    const customers = await Lead.countDocuments({ orgId, status: 'customer' });
    const conversionRate = totalLeads > 0 ? (customers / totalLeads) * 100 : 0;

    // 3. Stage Distribution
    const stages = await Deal.aggregate([
      { $match: { orgId } },
      { $group: { _id: "$stage", count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      data: {
        totalRevenue,
        totalLeads,
        customers,
        conversionRate: conversionRate.toFixed(2),
        stageDistribution: stages
      }
    });
  } catch (error) {
    logger.error(`Sales Report Error: ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get Employee Performance
// @route   GET /api/v1/reports/employees
// @access  Private (Admin only)
const getEmployeeReport = async (req, res) => {
  try {
    const orgId = req.user.orgId;

    const performance = await Deal.aggregate([
      { $match: { orgId } },
      { $group: { 
          _id: "$ownerId", 
          totalDeals: { $sum: 1 }, 
          wonDeals: { $sum: { $cond: [{ $eq: ["$stage", "won"] }, 1, 0] } },
          revenue: { $sum: { $cond: [{ $eq: ["$stage", "won"] }, "$value", 0] } }
        }
      },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $project: { name: '$user.name', totalDeals: 1, wonDeals: 1, revenue: 1 } }
    ]);

    res.json({ success: true, data: performance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getSalesReport, getEmployeeReport };
