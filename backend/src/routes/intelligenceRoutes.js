const express = require('express');
const { getPricingIntelligence, runGhostRecovery } = require('../controllers/intelligenceController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/pricing/:dealId', getPricingIntelligence);
router.get('/ghost-recovery', runGhostRecovery);

module.exports = router;
