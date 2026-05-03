const express = require('express');
const { getPublicProposal, acceptProposal, createCheckoutSession } = require('../controllers/portalController');

const router = express.Router();

// Public routes - no authentication required
router.get('/proposals/:id', getPublicProposal);
router.patch('/proposals/:id/accept', acceptProposal);
router.post('/payments/checkout', createCheckoutSession);

module.exports = router;
