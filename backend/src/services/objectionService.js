const { analyzeConversationText } = require('./ollamaService');
const logger = require('../utils/logger');

/**
 * Generates an AI response and strategy for a specific client objection using Local LLaMA 3.
 */
const generateObjectionHandlingStrategy = async (objection, dealContext) => {
  try {
    const prompt = `
      You are a master SaaS sales negotiator. 
      A client has raised the following objection: "${objection}"
      
      Deal Context (Title/Value/Stage): ${JSON.stringify(dealContext)}

      Provide a structured JSON response containing:
      {
        "aiReply": "A highly persuasive, empathetic email/chat reply to the client overcoming this objection.",
        "negotiationStrategy": "Internal advice for the sales rep on how to navigate this (e.g., fallback offers, logic to use)."
      }
    `;

    const aiResponse = await analyzeConversationText(prompt, dealContext);

    return {
      aiReply: aiResponse.aiReply || aiResponse.suggestedMessage || "Let's discuss this further to address your concerns.",
      negotiationStrategy: aiResponse.negotiationStrategy || aiResponse.nextAction || "Focus on value and empathy."
    };
  } catch (error) {
    logger.error(`Ollama Objection Handling Error: ${error.message}`);
    return {
        aiReply: "I understand your concern. Let's schedule a quick call to find a solution that works for you.",
        negotiationStrategy: "Lead with empathy and suggest a call."
    };
  }
};

module.exports = { generateObjectionHandlingStrategy };
