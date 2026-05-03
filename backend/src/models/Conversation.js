const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  orgId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true,
    index: true
  },
  dealId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Deal',
    required: true,
    index: true
  },
  source: {
    type: String,
    enum: ['whatsapp', 'email', 'transcript'],
    required: true
  },
  rawText: {
    type: String,
    required: true
  },
  aiAnalysis: {
    intent: String,
    sentiment: String,
    urgency: String,
    budgetHints: String,
    objections: [String],
    suggestedReply: String
  },
  feedback: {
    type: String,
    enum: ['helpful', 'unhelpful', 'none'],
    default: 'none'
  },
  isBestResponse: { type: Boolean, default: false },
  userCorrection: { type: String }
}, {
  timestamps: true
});

module.exports = mongoose.model('Conversation', conversationSchema);
