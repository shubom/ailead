const OpenAI = require('openai');
const logger = require('../utils/logger');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Section 4, 8 & Advanced Sales Logic: MASTER SALES ARCHITECT
 * Supports E-commerce, Real Estate, and general SaaS sales expert logic.
 */
const analyzeConversationText = async (text, leadContext = {}, history = []) => {
  try {
    const industry = leadContext.industry || 'agency';
    
    const prompt = `
      You are a world-class AI Sales Automation System. Handle the following scenario like a top sales expert.
      
      LEAD CONTEXT:
      - Name: ${leadContext.name}
      - Industry: ${industry}
      - Source: ${leadContext.source}
      - Current Journey: ${JSON.stringify(leadContext.journey)}
      - History: ${JSON.stringify(history.slice(-5))}

      CURRENT TRANSCRIPT:
      """${text}"""

      SALES LOGIC RULES:
      
      [GENERAL]
      - Detect Intent: Buying, Browsing, Comparing, Not interested.
      - Detect Signals: Budget sensitivity, Urgency, Trust issues, Objections.
      - Communication: Short messages, one question at a time, friendly and persuasive.
      - Push for next action.

      [ECOMMERCE BRANCH]
      - IF product view but no buy: Send reminder, show benefits, offer discount.
      - IF abandoned cart: Send urgency message, offer limited deal.
      - IF purchase: Send thank you, cross-sell, start loyalty.
      - IF repeat: Exclusive offers, trust messaging.

      [REAL ESTATE BRANCH]
      - IF inquiry: Ask budget, location, purpose.
      - IF interested: Share images/details, ask for visit.
      - IF ready: Book site visit, send confirmation.
      - IF hesitation: Handle objections (price, trust, timing).

      OUTPUT FORMAT (Strict JSON):
      {
        "intent": "Detected intent (Buying/Browsing/etc)",
        "signals": ["list", "of", "signals"],
        "dealScore": 0-100,
        "nextAction": "The specific next step to take",
        "suggestedMessage": "The actual message to send to the customer",
        "qualification": "Hot/Warm/Cold",
        "scoreDelta": number (-20 to 20),
        "journeyEvent": "Optional: event to add to journey (e.g. site_visit_booked)"
      }
    `;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are an advanced AI Sales Expert support system.' },
        { role: 'user', content: prompt }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    logger.error(`AI Master Sales Error: ${error.message}`);
    throw new Error(`Sales Analysis Failed: ${error.message}`);
  }
};

/**
 * Section 23: AUTO PROPOSAL GENERATOR
 */
const generateProposalWithAI = async (lead, aiAnalysisHistory) => {
  try {
    const prompt = `
      Draft a professional proposal for ${lead.name}.
      Industry: ${lead.industry}
      Value: $${lead.value || lead.budget}
      History: ${JSON.stringify(aiAnalysisHistory)}

      Output JSON: { "content": { "title", "executiveSummary", "scopeOfWork", "timeline" }, "pricingTable": [{item, description, price}] }
    `;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'system', content: 'Expert Proposal Architect.' }, { role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    logger.error(`Proposal Gen Error: ${error.message}`);
    throw new Error(`AI Proposal Generation Failed: ${error.message}`);
  }
};

module.exports = { analyzeConversationText, generateProposalWithAI };
