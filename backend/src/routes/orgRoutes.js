const express = require('express');
const { getMyOrg, updateOrg, getOrgMembers, inviteMember } = require('../controllers/orgController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect); // All routes below require auth

router.route('/me')
  .get(getMyOrg)
  .put(authorizeRoles('org_admin', 'super_admin'), updateOrg);

router.route('/members')
  .get(getOrgMembers);

router.route('/members/invite')
  .post(authorizeRoles('org_admin', 'super_admin'), inviteMember);

module.exports = router;
