const Proposal = require('../models/Proposal');
const Deal = require('../models/Deal');
const logger = require('../utils/logger');
// Mock Stripe for immediate testing if key isn't provided yet
const stripe = process.env.STRIPE_SECRET_KEY ? require('stripe')(process.env.STRIPE_SECRET_KEY) : null;

// @desc    Get a proposal publicly (for clients)
// @route   GET /api/v1/proposals/public/:id
// @access  Public
const getPublicProposal = async (req, res, next) => {
  try {
    const proposal = await Proposal.findById(req.params.id).populate('orgId', 'name');
    if (!proposal) {
      return res.status(404).json({ success: false, message: 'Proposal not found' });
    }

    // Update status to viewed if it's currently sent
    if (proposal.status === 'sent') {
      proposal.status = 'viewed';
      await proposal.save();
    }

    res.status(200).json({ success: true, data: proposal });
  } catch (error) {
    logger.error(`Error fetching public proposal: ${error.message}`);
    next(error);
  }
};

// @desc    Accept a proposal
// @route   PATCH /api/v1/proposals/public/:id/accept
// @access  Public
const acceptProposal = async (req, res, next) => {
  try {
    const proposal = await Proposal.findById(req.params.id);
    if (!proposal) return res.status(404).json({ success: false, message: 'Proposal not found' });

    proposal.status = 'accepted';
    await proposal.save();

    // Auto-update deal stage
    await Deal.findByIdAndUpdate(proposal.dealId, { stage: 'negotiation' });

    res.status(200).json({ success: true, data: proposal });
  } catch (error) {
    logger.error(`Error accepting proposal: ${error.message}`);
    next(error);
  }
};

// @desc    Create Stripe Checkout Session
// @route   POST /api/v1/payments/checkout
// @access  Public
const createCheckoutSession = async (req, res, next) => {
  try {
    const { proposalId } = req.body;
    const proposal = await Proposal.findById(proposalId).populate('orgId', 'name');

    if (!proposal) return res.status(404).json({ success: false, message: 'Proposal not found' });

    if (!stripe) {
      // Simulate successful checkout if Stripe isn't configured
      logger.warn('Stripe key missing. Simulating successful checkout URL.');
      return res.status(200).json({ 
        success: true, 
        url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/payment-success?session_id=mock_session_123&proposal=${proposalId}` 
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Proposal: ${proposal.content.title}`,
              description: `Provided by ${proposal.orgId.name}`,
            },
            unit_amount: Math.round(proposal.totalValue * 100), // Stripe uses cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/payment-success?session_id={CHECKOUT_SESSION_ID}&proposal=${proposal._id}`,
      cancel_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/portal/${proposal._id}`,
    });

    res.status(200).json({ success: true, url: session.url });
  } catch (error) {
    logger.error(`Stripe Checkout Error: ${error.message}`);
    next(error);
  }
};

module.exports = { getPublicProposal, acceptProposal, createCheckoutSession };
