const Deal = require('../models/Deal');
const Conversation = require('../models/Conversation');
const Proposal = require('../models/Proposal');
const logger = require('../utils/logger');

/**
 * Advanced Scoring Engine that calculates Deal Probability % based on multiple factors.
 * Output: Probability % (0-100) and Suggestions array.
 */
const calculateDealScore = async (dealId, orgId) => {
  try {
    const deal = await Deal.findOne({ _id: dealId, orgId });
    if (!deal) throw new Error('Deal not found');

    const conversations = await Conversation.find({ dealId, orgId });
    const proposals = await Proposal.find({ dealId, orgId });

    let score = 20; // Base score for creating a deal
    const suggestions = [];

    // 1. Stage Analysis
    if (deal.stage === 'proposal') score += 20;
    if (deal.stage === 'negotiation') score += 40;
    if (deal.stage === 'closed_won') return { probability: 100, suggestions: ['Deal Won!'] };
    if (deal.stage === 'closed_lost') return { probability: 0, suggestions: ['Deal Lost'] };

    // 2. Engagement & AI Conversation Analysis
    if (conversations.length === 0) {
      suggestions.push('Low engagement: Try initiating a follow-up conversation.');
    } else {
      score += Math.min(conversations.length * 5, 20); // Up to 20 points for engagement

      let positiveSentiment = 0;
      let negativeSentiment = 0;
      let highUrgency = 0;
      let totalObjections = 0;

      conversations.forEach(c => {
        const ai = c.aiAnalysis || {};
        if (ai.sentiment?.toLowerCase() === 'positive') positiveSentiment++;
        if (ai.sentiment?.toLowerCase() === 'negative') negativeSentiment++;
        if (ai.urgency?.toLowerCase() === 'high') highUrgency++;
        if (ai.objections && ai.objections.length > 0) totalObjections += ai.objections.length;
      });

      if (positiveSentiment > 0) {
        score += 15;
        suggestions.push('Client showing positive sentiment. Capitalize on this momentum.');
      }
      if (negativeSentiment > 0) {
        score -= 10;
        suggestions.push('Client showing hesitation or negative sentiment. Schedule a direct call.');
      }
      if (highUrgency > 0) {
        score += 10;
        suggestions.push('Client has high urgency. Fast-track the proposal.');
      }
      if (totalObjections > 0) {
        score -= (totalObjections * 2);
        suggestions.push(`Detected ${totalObjections} objection(s). Review transcripts and address them directly.`);
      }
    }

    // 3. Proposal Analysis
    if (proposals.length > 0) {
      const activeProposal = proposals[0];
      if (activeProposal.status === 'viewed') {
        score += 10;
        suggestions.push('Proposal was viewed. Prepare for follow-up negotiation.');
      } else if (activeProposal.status === 'rejected') {
        score -= 20;
        suggestions.push('Proposal was rejected. Find out why and offer an alternative.');
      }
    }

    // Clamp score
    const finalProbability = Math.max(0, Math.min(100, score));

    // Determine status based on probability
    let status = 'warm';
    if (finalProbability >= 70) status = 'hot';
    else if (finalProbability < 40) status = 'cold';

    // Update the Deal
    deal.probability = finalProbability;
    deal.aiScore = finalProbability;
    deal.status = status;
    await deal.save();

    return { probability: finalProbability, suggestions, status };

  } catch (error) {
    logger.error(`Scoring Engine Error: ${error.message}`);
    throw error;
  }
};

module.exports = { calculateDealScore };
