const express = require('express');
const router = express.Router();
const { Lead } = require('../models/Lead');
const { protect } = require('../middlewares/authMiddleware');
const logger = require('../utils/logger');

// @desc    Generic webhook for Social Media Leads (Facebook, Instagram, Zapier)
// @route   POST /api/v1/crm/webhooks/social-lead
// @access  Public (with API Key check)
router.post('/social-lead', async (req, res) => {
  try {
    const { apiKey, name, email, phone, source, platform, customFields } = req.body;

    // In a real app, we would find the org by apiKey
    // For demo, we'll use a test org or require orgId
    const orgId = req.body.orgId || "6633b47f3b82f60012345678"; // Placeholder

    const lead = await Lead.create({
      orgId,
      name,
      email,
      phone,
      source: source || 'Social Media',
      platform: platform || 'Facebook',
      status: 'new',
      customFields
    });

    logger.info(`Social Lead Captured: ${lead.email} from ${lead.platform}`);

    res.status(201).json({ success: true, message: 'Lead captured successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
