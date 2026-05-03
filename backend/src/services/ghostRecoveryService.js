const { generateAiResponse } = require('./ollamaService');
const Deal = require('../models/Deal');
const logger = require('../utils/logger');

/**
 * Detects inactive deals and generates personalized re-engagement messages using Local LLaMA 3.
 */
const recoverGhostClients = async (orgId) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const ghostDeals = await Deal.find({
      orgId,
      stage: { $in: ['lead', 'proposal', 'negotiation'] },
      updatedAt: { $lt: sevenDaysAgo }
    }).select('title stage value updatedAt');

    if (ghostDeals.length === 0) return [];

    const recoveryCampaigns = [];

    for (const deal of ghostDeals) {
      const prompt = `
        You are a highly persuasive SaaS sales executive.
        You have a Deal named "${deal.title}" (Value: $${deal.value}, Stage: ${deal.stage}).
        The client has "ghosted" you—they haven't responded in over 7 days.

        Write a short, engaging, and non-pushy re-engagement email to win them back.
        Also suggest a "Subject Line" and an "Alternative Offer" to entice them.

        Format strictly as JSON:
        {
          "subjectLine": "...",
          "emailBody": "...",
          "alternativeOffer": "..."
        }
      `;

      const aiResponse = await generateAiResponse(prompt);
      
      recoveryCampaigns.push({
        dealId: deal._id,
        dealTitle: deal.title,
        daysInactive: Math.floor((new Date() - new Date(deal.updatedAt)) / (1000 * 60 * 60 * 24)),
        recoveryStrategy: {
            subjectLine: aiResponse.subjectLine || "Thinking about our last chat",
            emailBody: aiResponse.emailBody || aiResponse.suggestedMessage || "Hi, I just wanted to circle back...",
            alternativeOffer: aiResponse.alternativeOffer || "Free consultation call"
        }
      });
    }

    return recoveryCampaigns;
  } catch (error) {
    logger.error(`Ollama Ghost Client Recovery Error: ${error.message}`);
    return [];
  }
};

module.exports = { recoverGhostClients };
