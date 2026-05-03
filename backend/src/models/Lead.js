const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  orgId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true,
    index: true
  },
  industry: { 
    type: String, 
    enum: ['ecommerce', 'real_estate', 'agency', 'saas', 'other'],
    default: 'agency' 
  },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  source: { 
    type: String, 
    enum: ['ads', 'website', 'organic', 'referral', 'manual', 'social'],
    default: 'manual' 
  },
  budget: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['new', 'contacted', 'qualified', 'booked', 'closed', 'lost'],
    default: 'new'
  },
  temperature: {
    type: String,
    enum: ['hot', 'warm', 'cold'],
    default: 'warm'
  },
  journey: [{
    event: { type: String, enum: ['first_visit', 'product_view', 'add_to_cart', 'purchase', 'repeat_visit', 'property_inquiry', 'site_visit_booked'] },
    details: String,
    timestamp: { type: Date, default: Date.now }
  }],
  probability: { type: Number, default: 20 },
  aiScore: { type: Number, default: 0 },
  tags: [String],
  notes: [{
    content: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  }],
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

const timelineSchema = new mongoose.Schema({
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true, index: true },
  orgId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true },
  action: { type: String, required: true },
  details: { type: String },
  performedBy: { type: String, default: 'System/AI' }
}, {
  timestamps: true
});

const Lead = mongoose.model('Lead', leadSchema);
const Timeline = mongoose.model('Timeline', timelineSchema);

module.exports = { Lead, Timeline };
