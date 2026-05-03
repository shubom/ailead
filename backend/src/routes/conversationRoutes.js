const express = require('express');
const { analyzeConversation, getDealConversations } = require('../controllers/conversationController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/analyze', analyzeConversation);
router.get('/:dealId', getDealConversations);

module.exports = router;
