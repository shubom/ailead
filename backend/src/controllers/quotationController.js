const Quotation = require('../models/Quotation');
const Deal = require('../models/Deal');
const { generateAiResponse } = require('../services/ollamaService');
const logger = require('../utils/logger');

// @desc    Generate AI-powered quotation description
// @route   POST /api/v1/quotations/generate-ai
// @access  Private
const generateAiQuotationInfo = async (req, res) => {
  try {
    const { dealId, items } = req.body;
    const deal = await Deal.findById(dealId);
    
    if (!deal) return res.status(404).json({ success: false, message: 'Deal not found' });

    const prompt = `
      You are a Professional Sales Executive. Write a high-end, persuasive introduction for a business quotation.
      Client: ${deal.title}
      Products/Services: ${items.map(i => i.description).join(', ')}
      
      Requirements:
      - Tone: Professional, premium, and reliable.
      - Focus on value delivery.
      - Keep it under 150 words.
      - Format: Return ONLY a JSON object with a field "description".
    `;

    const aiResult = await generateAiResponse(prompt);
    res.json({ success: true, description: aiResult.description });
  } catch (error) {
    logger.error(`AI Quotation Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Failed to generate AI description' });
  }
};

// @desc    Create new quotation
// @route   POST /api/v1/quotations
// @access  Private
const createQuotation = async (req, res) => {
  try {
    const { dealId, clientName, items, aiDescription, terms } = req.body;
    
    const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const quotationNumber = `QT-${Date.now().toString().slice(-6)}`;

    const quotation = await Quotation.create({
      orgId: req.user.orgId,
      dealId,
      quotationNumber,
      clientName,
      items,
      totalAmount,
      aiDescription,
      terms
    });

    res.status(201).json({ success: true, data: quotation });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { generateAiQuotationInfo, createQuotation };
