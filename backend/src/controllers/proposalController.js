const Proposal = require('../models/Proposal');
const Deal = require('../models/Deal');
const Conversation = require('../models/Conversation');
const { analyzeConversationText } = require('../services/ollamaService');
const logger = require('../utils/logger');

// @desc    Generate a new AI Proposal for a deal
// @route   POST /api/v1/proposals/generate
// @access  Private
const generateProposal = async (req, res, next) => {
  try {
    const { dealId } = req.body;

    if (!dealId) {
      return res.status(400).json({ success: false, message: 'Deal ID is required' });
    }

    // 1. Fetch the Deal
    const deal = await Deal.findOne({ _id: dealId, orgId: req.user.orgId });
    if (!deal) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }

    // 2. Fetch past AI context from conversations
    const conversations = await Conversation.find({ dealId, orgId: req.user.orgId });
    const aiContext = conversations.map(c => c.aiAnalysis);

    // 3. Trigger AI Proposal Generation (Ollama)
    const prompt = `Generate a detailed professional sales proposal for this deal: ${JSON.stringify(deal)}. Past Context: ${JSON.stringify(aiContext)}. Output strictly JSON with keys: "content" (markdown), "pricingTable" (array of {item, price}).`;
    const aiProposalData = await analyzeConversationText(prompt, deal);
    
    // Ensure pricingTable exists
    if (!aiProposalData.pricingTable) {
      aiProposalData.pricingTable = [{ item: 'Service Package', price: deal.value }];
    }
    if (!aiProposalData.content) {
      aiProposalData.content = `## Proposal for ${deal.title}\nDetails coming soon...`;
    }

    // Calculate total
    const totalValue = aiProposalData.pricingTable.reduce((acc, item) => acc + item.price, 0);

    // 4. Save to DB
    const proposal = await Proposal.create({
      orgId: req.user.orgId,
      dealId,
      content: aiProposalData.content,
      pricingTable: aiProposalData.pricingTable,
      totalValue,
      status: 'draft'
    });

    // Auto-update deal stage to 'proposal'
    deal.stage = 'proposal';
    await deal.save();

    res.status(201).json({
      success: true,
      data: proposal
    });
  } catch (error) {
    logger.error(`Error generating proposal: ${error.message}`);
    next(error);
  }
};

// @desc    Get all proposals for a deal
// @route   GET /api/v1/proposals/:dealId
// @access  Private
const getDealProposals = async (req, res, next) => {
  try {
    const proposals = await Proposal.find({ dealId: req.params.dealId, orgId: req.user.orgId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: proposals.length, data: proposals });
  } catch (error) {
    logger.error(`Error fetching proposals: ${error.message}`);
    next(error);
  }
};

module.exports = { generateProposal, getDealProposals };
