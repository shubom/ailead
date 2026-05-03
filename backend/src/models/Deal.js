const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  orgId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true,
    index: true
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' // Assuming clients are stored as users with 'client' role
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  value: {
    type: Number,
    required: true,
    default: 0
  },
  stage: {
    type: String,
    enum: ['lead', 'proposal', 'negotiation', 'closed_won', 'closed_lost'],
    default: 'lead'
  },
  status: {
    type: String,
    enum: ['hot', 'warm', 'cold'],
    default: 'warm'
  },
  aiScore: {
    type: Number, // 0 to 100
    default: null
  },
  probability: {
    type: Number, // percentage
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Deal', dealSchema);
