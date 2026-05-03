const mongoose = require('mongoose');

const quotationSchema = new mongoose.Schema({
  orgId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
  dealId: { type: mongoose.Schema.Types.ObjectId, ref: 'Deal', required: true },
  quotationNumber: { type: String, unique: true, required: true },
  clientName: { type: String, required: true },
  clientEmail: { type: String },
  items: [{
    description: String,
    quantity: Number,
    price: Number,
    total: Number
  }],
  totalAmount: Number,
  aiDescription: String, // AI Generated Professional Intro
  terms: String,
  status: { type: String, enum: ['draft', 'sent', 'accepted', 'declined'], default: 'draft' },
  branding: {
    logo: String,
    primaryColor: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Quotation', quotationSchema);
