const express = require('express');
const { protect } = require('../middlewares/authMiddleware');
const { Lead } = require('../models/Lead');
const { Parser } = require('json2csv');

const router = express.Router();

// @desc    Export Leads to CSV (Section 19)
router.get('/export-leads', protect, async (req, res) => {
  try {
    const leads = await Lead.find({ orgId: req.user.orgId });
    
    if (leads.length === 0) {
      return res.status(404).json({ success: false, message: 'No leads found to export' });
    }

    const fields = ['name', 'email', 'phone', 'source', 'status', 'budget', 'probability', 'temperature', 'createdAt'];
    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(leads);

    res.header('Content-Type', 'text/csv');
    res.attachment(`leads-export-${new Date().toISOString().split('T')[0]}.csv`);
    return res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Collect Feedback for AI Learning (Section 11)
router.post('/feedback', protect, async (req, res) => {
  try {
    const { conversationId, feedback } = req.body;
    // In a real system, you'd update the memory or re-train/fine-tune
    // For now, we log it to improve the 'context' in the next run
    const logger = require('../utils/logger');
    logger.info(`AI Feedback received for Conv ${conversationId}: ${feedback}`);
    
    res.status(200).json({ success: true, message: 'Feedback stored' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
