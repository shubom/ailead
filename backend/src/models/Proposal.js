const mongoose = require('mongoose');

const proposalSchema = new mongoose.Schema({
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
  content: {
    title: String,
    executiveSummary: String,
    scopeOfWork: [String],
    timeline: String,
  },
  pricingTable: [{
    item: String,
    description: String,
    price: Number
  }],
  totalValue: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['draft', 'sent', 'viewed', 'accepted', 'rejected'],
    default: 'draft'
  },
  s3Url: String, // Future: link to generated PDF
}, {
  timestamps: true
});

module.exports = mongoose.model('Proposal', proposalSchema);
