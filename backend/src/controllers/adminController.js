const os = require('os');
const Organization = require('../models/Organization');
const User = require('../models/User');
const logger = require('../utils/logger');

// @desc    Get all organizations
// @route   GET /api/v1/admin/orgs
// @access  Private (Super Admin)
const getAllOrgs = async (req, res) => {
  try {
    const orgs = await Organization.find();
    res.json({ success: true, data: orgs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update organization plan and limits
// @route   PUT /api/v1/admin/orgs/:id
// @access  Private (Super Admin)
const updateOrgPlan = async (req, res) => {
  try {
    const { subscriptionPlan, limits } = req.body;
    
    const org = await Organization.findByIdAndUpdate(
      req.params.id,
      { subscriptionPlan, limits },
      { new: true, runValidators: true }
    );

    if (!org) {
      return res.status(404).json({ success: false, message: 'Organization not found' });
    }

    res.json({ success: true, data: org });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get system stats with OS telemetry
// @route   GET /api/v1/admin/stats
// @access  Private (Super Admin)
const getSystemStats = async (req, res) => {
  try {
    const orgCount = await Organization.countDocuments();
    const userCount = await User.countDocuments();
    const activeSubs = await Organization.countDocuments({ subscriptionStatus: 'active' });
    
    // OS Telemetry
    const freeMem = os.freemem() / (1024 * 1024 * 1024);
    const totalMem = os.totalmem() / (1024 * 1024 * 1024);
    const cpuLoad = os.loadavg()[0] || 0;

    res.json({
      success: true,
      data: {
        business: {
          totalOrgs: orgCount,
          totalUsers: userCount,
          activeSubscriptions: activeSubs
        },
        infrastructure: {
          cpuLoad: cpuLoad.toFixed(2),
          memoryUsage: `${((totalMem - freeMem)).toFixed(2)}GB / ${totalMem.toFixed(2)}GB`,
          uptime: `${(os.uptime() / 3600).toFixed(2)} hours`,
          platform: os.platform(),
          nodeVersion: process.version
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllOrgs, updateOrgPlan, getSystemStats };
