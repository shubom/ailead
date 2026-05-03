const express = require('express');
const { generateProposal, getDealProposals } = require('../controllers/proposalController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/generate', generateProposal);
router.get('/:dealId', getDealProposals);

module.exports = router;
