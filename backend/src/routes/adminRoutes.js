const express = require('express');
const { getAllOrgs, updateOrgPlan, getSystemStats } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// Middleware to only allow Super Admins
const authorizeSuperAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'super_admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Access denied. Super Admin only.' });
  }
};

router.use(protect);
router.use(authorizeSuperAdmin);

router.get('/stats', getSystemStats);
router.get('/orgs', getAllOrgs);
router.put('/orgs/:id', updateOrgPlan);

module.exports = router;
