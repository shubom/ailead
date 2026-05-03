const express = require('express');
const { protect } = require('../middlewares/authMiddleware');
const Organization = require('../models/Organization');
const crypto = require('crypto');

const router = express.Router();

// @desc    Get/Create Referral Link (Section 22)
router.get('/referral', protect, async (req, res) => {
  try {
    let org = await Organization.findById(req.user.orgId);
    
    if (!org.referralCode) {
      org.referralCode = crypto.randomBytes(4).toString('hex').toUpperCase();
      await org.save();
    }

    const referralLink = `${process.env.FRONTEND_URL}/signup?ref=${org.referralCode}`;
    
    res.json({ 
      success: true, 
      data: {
        code: org.referralCode,
        link: referralLink,
        stats: {
          totalReferrals: 0, // Placeholder for referral tracking logic
          rewardEarned: 0
        }
      } 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
