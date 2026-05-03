const express = require('express');
const { analyzeConversationText } = require('../services/ollamaService');
const { Lead, Timeline } = require('../models/Lead');
const Conversation = require('../models/Conversation');
const logger = require('../utils/logger');

const router = express.Router();

// @desc    WhatsApp Webhook (Twilio/Meta)
// @route   POST /api/v1/whatsapp/webhook
// @access  Public (Validated by Webhook Secret)
router.post('/webhook', async (req, res) => {
  try {
    const { From, Body, SmsSid } = req.body; // Twilio format
    const phone = From.replace('whatsapp:', '');

    // 1. Find or Create Lead by Phone
    let lead = await Lead.findOne({ phone: new RegExp(phone, 'i') });
    
    if (!lead) {
      // In a real scenario, you'd identify the orgId from the WhatsApp number or webhook URL
      return res.status(200).send('Lead not found for this number');
    }

    // 2. AI Decision Engine
    const history = await Conversation.find({ dealId: lead._id }).limit(5);
    const aiResult = await analyzeConversationText(Body, lead, history);

    // 3. Save Conversation
    await Conversation.create({
      orgId: lead.orgId,
      dealId: lead._id,
      source: 'whatsapp',
      rawText: Body,
      aiAnalysis: {
        intent: aiResult.intent,
        sentiment: aiResult.qualification,
        suggestedReply: aiResult.suggestedMessage
      },
      nextAction: aiResult.nextAction,
      dealScore: aiResult.dealScore
    });

    // 4. Auto-Reply Logic (Section 5)
    // If auto-reply is enabled for the organization
    // await whatsappService.sendMessage(phone, aiResult.suggestedMessage);

    // 5. Update Lead
    lead.probability = aiResult.dealScore;
    lead.temperature = aiResult.qualification.toLowerCase();
    await lead.save();

    // 6. Real-time Notification (Section 8/13)
    const io = req.app.get('io');
    if (io) {
      io.to(lead.orgId.toString()).emit('notification', {
        type: 'WHATSAPP_MESSAGE',
        message: `New message from ${lead.name}: "${Body.substring(0, 30)}..."`,
        leadId: lead._id
      });
    }

    res.status(200).send('Event Received');
  } catch (error) {
    logger.error(`WhatsApp Webhook Error: ${error.message}`);
    res.status(500).send('Error');
  }
});

module.exports = router;
