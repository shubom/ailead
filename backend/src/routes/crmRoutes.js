const express = require('express');
const { protect } = require('../middlewares/authMiddleware');
const Booking = require('../models/Booking');
const { Lead, Timeline } = require('../models/Lead');
const Webhook = require('../models/Webhook');
const logger = require('../utils/logger');
const crypto = require('crypto');

const router = express.Router();

// @desc    Get all webhooks for the organization
router.get('/webhooks', protect, async (req, res) => {
  try {
    const webhooks = await Webhook.find({ orgId: req.user.orgId });
    res.json({ success: true, data: webhooks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Register a new webhook
router.post('/webhooks', protect, async (req, res) => {
  try {
    const { name, url, events } = req.body;
    const secret = crypto.randomBytes(20).toString('hex');
    
    const webhook = await Webhook.create({
      orgId: req.user.orgId,
      name,
      url,
      events: events || ['lead.created'],
      secret
    });

    res.status(201).json({ success: true, data: webhook });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Delete a webhook
router.delete('/webhooks/:id', protect, async (req, res) => {
  try {
    const webhook = await Webhook.findOneAndDelete({ _id: req.params.id, orgId: req.user.orgId });
    if (!webhook) return res.status(404).json({ success: false, message: 'Webhook not found' });
    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Get Lead Timeline
router.get('/timeline/:leadId', protect, async (req, res) => {
  try {
    const timeline = await Timeline.find({ 
      leadId: req.params.leadId, 
      orgId: req.user.orgId 
    }).sort({ createdAt: -1 });
    res.json({ success: true, data: timeline });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Create Booking
router.post('/bookings', protect, async (req, res) => {
  try {
    const { leadId, startTime, endTime, notes } = req.body;
    
    const booking = await Booking.create({
      orgId: req.user.orgId,
      leadId,
      startTime,
      endTime,
      notes
    });

    // Log to Timeline
    await Timeline.create({
      leadId,
      orgId: req.user.orgId,
      action: 'Meeting Booked',
      details: `Scheduled for ${new Date(startTime).toLocaleString()}`
    });

    // Update Lead Status
    await Lead.findByIdAndUpdate(leadId, { status: 'booked' });

    res.status(201).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Global CRM Search (Leads & Deals)
router.get('/leads/search', protect, async (req, res) => {
  try {
    const { query, status, industry, tag } = req.query;
    let filter = { orgId: req.user.orgId };

    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } }
      ];
    }

    if (status) filter.status = status;
    if (industry) filter.industry = industry;
    if (tag) filter.tags = tag;

    const leads = await Lead.find(filter)
      .limit(50)
      .sort({ aiScore: -1, updatedAt: -1 });

    res.json({ success: true, count: leads.length, data: leads });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
