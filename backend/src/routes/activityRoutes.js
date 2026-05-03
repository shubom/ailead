const express = require('express');
const router = express.Router();
const ActivityLog = require('../models/ActivityLog');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

// @desc    Get activity logs for the organization
// @route   GET /api/v1/orgs/activity
// @access  Private (Admin only)
router.get('/activity', protect, authorizeRoles('admin', 'super_admin'), async (req, res) => {
  try {
    const logs = await ActivityLog.find({ orgId: req.user.orgId })
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
