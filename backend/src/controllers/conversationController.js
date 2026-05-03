const Conversation = require('../models/Conversation');
const Deal = require('../models/Deal');
const ollama = require('../services/ollamaService');
const memory = require('../services/memoryService');
const logger = require('../utils/logger');

// @desc    Analyze using Open-source AI + Memory System
const analyzeConversation = async (req, res, next) => {
  try {
    const { dealId, source, rawText } = req.body;

    // 1. Retrieve the Deal
    const deal = await Deal.findOne({ _id: dealId, orgId: req.user.orgId });
    if (!deal) return res.status(404).json({ success: false, message: 'Deal not found' });

    // 2. Retrieve Long-term Memory (Context)
    const context = await memory.retrieve(req.user.orgId, rawText);

    // 3. Call Local AI Engine
    const aiResult = await ollama.analyzeConversationText(rawText, deal, context);

    // 4. Save Conversation with AI Insights
    const conversation = await Conversation.create({
      orgId: req.user.orgId,
      dealId,
      source: source || 'transcript',
      rawText,
      aiAnalysis: {
        intent: aiResult.intent,
        sentiment: aiResult.qualification, // mapping qualification to sentiment
        suggestedReply: aiResult.suggestedMessage,
        objections: aiResult.objections || []
      },
      nextAction: aiResult.nextAction,
      dealScore: aiResult.dealScore
    });

    // 5. Store in Long-term Memory for Self-Learning
    await memory.store(req.user.orgId, dealId, rawText, { aiResult });

    // 6. Update Deal Probability and Score
    deal.probability = aiResult.dealScore;
    deal.aiScore = aiResult.dealScore;
    deal.status = aiResult.qualification.toLowerCase();
    await deal.save();

    res.status(200).json({ 
      success: true, 
      data: { 
        conversation, 
        updatedDeal: deal,
        nextAction: aiResult.nextAction 
      } 
    });

  } catch (error) {
    logger.error(`Local AI Analysis Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get all conversations for a deal
const getDealConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({ 
      dealId: req.params.dealId,
      orgId: req.user.orgId 
    }).sort({ createdAt: 1 });

    res.status(200).json({ success: true, count: conversations.length, data: conversations });
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzeConversation, getDealConversations };
