const express = require('express');
const { createFollowup, getDealFollowups } = require('../controllers/followupController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/', createFollowup);
router.get('/:dealId', getDealFollowups);

module.exports = router;
