const express = require('express');
const { protect, adminOnly } = require('../middlewares/authMiddleware');
const { runAutomationCycle } = require('../services/automationService');

const router = express.Router();

// @desc    Trigger a manual automation cycle for revenue recovery
// @route   POST /api/v1/automations/run
// @access  Admin
router.post('/run', protect, adminOnly, async (req, res) => {
  try {
    const result = await runAutomationCycle(req.user.orgId);
    res.json({ 
      success: true, 
      message: 'Strategic Automation Cycle Completed',
      processedLeads: result.processed 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
