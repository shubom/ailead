const axios = require('axios');
const logger = require('../utils/logger');

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434/api/generate";
const DEFAULT_MODEL = process.env.OLLAMA_MODEL || "smollm";

/**
 * Generic AI Generation function using local Ollama
 */
const generateAiResponse = async (prompt, retries = 3) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await axios.post(OLLAMA_URL, {
        model: DEFAULT_MODEL,
        prompt: prompt,
        stream: false,
        format: "json"
      }, { 
        timeout: 45000, 
        validateStatus: (status) => status === 200
      });

      if (!response.data || !response.data.response) {
        throw new Error("Empty response from Ollama");
      }

      const aiResult = JSON.parse(response.data.response);
      logger.info(`Ollama generation complete (Attempt ${attempt})`);
      
      return aiResult;

    } catch (error) {
      const isLastAttempt = attempt === retries;
      let errorMsg = `Ollama AI Error (Attempt ${attempt}/${retries}): ${error.message}`;
      
      if (error.code === 'ECONNREFUSED') {
        errorMsg = `Ollama server unreachable at ${OLLAMA_URL}`;
      } else if (error.response && error.response.status === 404) {
        errorMsg = `Model '${DEFAULT_MODEL}' not found. Run 'ollama pull ${DEFAULT_MODEL}'`;
      }

      logger.warn(errorMsg);

      if (isLastAttempt) {
        throw error;
      }

      await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
};

/**
 * Specialized Analysis for Sales Conversations
 */
const analyzeConversationText = async (text, leadContext = {}, memoryContext = "") => {
  try {
    const prompt = `
      You are an Elite AI Sales Strategist. Analyze this interaction for revenue potential:
      
      CONTEXT:
      Name: ${leadContext?.title || leadContext?.name || 'Unknown'}
      Stage: ${leadContext?.stage || 'lead'}
      Memory: ${memoryContext}

      INTERACTION:
      "${text}"

      CRITICAL: You must return ONLY a JSON object.
      
      OUTPUT JSON FORMAT:
      {
        "intent": "high", 
        "dealScore": 85,
        "conversionProbability": 0.72,
        "qualification": "hot", 
        "nextBestAction": "call_immediately",
        "actionReason": "Customer mentioned budget approval and urgent timeline.",
        "suggestedMessage": "I've reviewed your requirements. Since you mentioned an urgent timeline, I can fast-track your setup...",
        "objections": ["pricing concerns"],
        "segment": "high_intent_buyer"
      }

      Note: nextBestAction must be one of: "call_immediately", "send_offer", "wait", "ignore", "follow_up".
      Note: segment must be one of: "high_intent_buyer", "price_sensitive", "researching", "inactive".
    `;

    const result = await generateAiResponse(prompt);
    
    // Simple sanitization for common AI hallucinations
    if (typeof result.qualification === 'string') {
      const q = result.qualification.toLowerCase();
      if (q.includes('hot')) result.qualification = 'hot';
      else if (q.includes('warm')) result.qualification = 'warm';
      else if (q.includes('cold')) result.qualification = 'cold';
      else result.qualification = 'warm'; // default
    }

    return result;
  } catch (error) {
    logger.error(`Conversation Analysis Failed: ${error.message}`);
    return {
      intent: "medium",
      dealScore: 50,
      qualification: "warm",
      nextAction: "follow_up",
      suggestedMessage: "Thank you for reaching out! I'm reviewing your request and will get back to you shortly.",
      objections: []
    };
  }
};

/**
 * Generates 3 strategic reply options based on the conversation context
 */
const generateStrategicReplies = async (conversationHistory) => {
  try {
    const prompt = `
      As a world-class sales strategist, analyze this conversation history and generate 3 distinct response options:
      1. PROFESSIONAL: Focus on facts, value proposition, and next steps.
      2. EMPATHETIC: Focus on building trust, addressing pain points, and relationship.
      3. URGENT/CLOSING: Focus on scarcity, immediate action, and ROI.

      Conversation History:
      ${conversationHistory}

      Return ONLY a JSON object with keys: "professional", "empathetic", "urgent". 
      Each should be a concise 2-3 sentence message.
    `;

    return await generateAiResponse(prompt);
  } catch (error) {
    logger.error(`Strategic Reply Generation Failed: ${error.message}`);
    return {
      professional: "I've reviewed your requirements and would like to schedule a call to discuss how our solution aligns with your goals.",
      empathetic: "I understand the challenges you're facing with your current setup. We've helped many teams in similar situations.",
      urgent: "We have a limited implementation slot available next week. Should we secure this for your team to ensure immediate ROI?"
    };
  }
};

module.exports = { generateAiResponse, analyzeConversationText, generateStrategicReplies };

