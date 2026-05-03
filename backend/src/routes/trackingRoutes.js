const express = require('express');
const { trackEvent, registerWebsite } = require('../controllers/trackingController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// Public Tracking Endpoint
router.post('/', trackEvent);

// Private Registration
router.post('/register', protect, registerWebsite);
router.get('/sites', protect, async (req, res) => {
  const sites = await require('../models/Tracking').Website.find({ orgId: req.user.orgId });
  res.json({ success: true, data: sites });
});

module.exports = router;
