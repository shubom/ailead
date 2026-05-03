const mongoose = require('mongoose');

// 1. Registered Websites
const websiteSchema = new mongoose.Schema({
  orgId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
  name: { type: String, required: true },
  domain: { type: String, required: true },
  siteId: { type: String, unique: true, required: true }, // Unique Tracking ID
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// 2. Visitors (Anonymous or Identified)
const visitorSchema = new mongoose.Schema({
  orgId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
  siteId: { type: String, required: true, index: true },
  visitorId: { type: String, required: true, unique: true }, // Cookie-based ID
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' }, // Linked if identified
  device: String,
  location: String,
  ip: String,
  userAgent: String,
  firstVisit: { type: Date, default: Date.now },
  lastVisit: { type: Date, default: Date.now }
}, { timestamps: true });

// 3. Events Tracking
const eventSchema = new mongoose.Schema({
  orgId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
  siteId: { type: String, required: true, index: true },
  visitorId: { type: String, required: true, index: true },
  eventType: { 
    type: String, 
    enum: ['page_view', 'click', 'form_submit', 'add_to_cart', 'purchase', 'scroll', 'time_on_page'],
    required: true 
  },
  url: String,
  metadata: { type: mongoose.Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

const Website = mongoose.model('Website', websiteSchema);
const Visitor = mongoose.model('Visitor', visitorSchema);
const TrackingEvent = mongoose.model('TrackingEvent', eventSchema);

module.exports = { Website, Visitor, TrackingEvent };
