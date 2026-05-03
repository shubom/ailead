const mongoose = require('mongoose');

const webhookSchema = new mongoose.Schema({
  orgId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true,
    index: true
  },
  name: { type: String, required: true },
  url: { type: String, required: true },
  events: [{
    type: String,
    enum: ['lead.created', 'lead.qualified', 'meeting.booked', 'payment.success'],
  }],
  secret: { type: String, required: true },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('Webhook', webhookSchema);
