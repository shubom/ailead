const { generateAiResponse } = require('./ollamaService');
const Deal = require('../models/Deal');
const logger = require('../utils/logger');

/**
 * Generates Pricing Intelligence based on past deals and current market context using Local LLaMA 3.
 */
const generatePricingIntelligence = async (dealId, orgId) => {
  try {
    const currentDeal = await Deal.findOne({ _id: dealId, orgId });
    if (!currentDeal) throw new Error('Deal not found');

    // Fetch past closed won deals to build context
    const pastDeals = await Deal.find({ orgId, stage: 'closed_won' })
                                .sort({ createdAt: -1 })
                                .limit(10)
                                .select('title value createdAt');

    const prompt = `
      You are an expert SaaS Pricing Strategist.
      
      Current Deal Context:
      Title: ${currentDeal.title}
      Initial Estimated Value: $${currentDeal.value}

      Past Successful Deals (Context):
      ${JSON.stringify(pastDeals, null, 2)}

      Analyze this data and provide a highly structured JSON response with a pricing strategy:
      {
        "suggestedRange": { "min": Number, "max": Number },
        "discountStrategy": "Advice on whether to offer a discount, when, and how much.",
        "profitabilityPrediction": "High/Medium/Low with a brief explanation.",
        "upsellOpportunities": ["Feature 1", "Service 2"]
      }
    `;

    const aiResponse = await generateAiResponse(prompt);

    return {
      suggestedRange: aiResponse.suggestedRange || { min: currentDeal.value * 0.9, max: currentDeal.value * 1.1 },
      discountStrategy: aiResponse.discountStrategy || "Offer 5% discount if they sign within 48 hours.",
      profitabilityPrediction: aiResponse.profitabilityPrediction || "Medium",
      upsellOpportunities: aiResponse.upsellOpportunities || ["Priority Support", "Custom Integration"]
    };
  } catch (error) {
    logger.error(`Ollama Pricing Intelligence Error: ${error.message}`);
    return {
        suggestedRange: { min: 0, max: 0 },
        discountStrategy: "Manual review required.",
        profitabilityPrediction: "Unknown",
        upsellOpportunities: []
    };
  }
};

module.exports = { generatePricingIntelligence };
