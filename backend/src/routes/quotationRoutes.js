const express = require('express');
const { generateAiQuotationInfo, createQuotation } = require('../controllers/quotationController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/generate-ai', generateAiQuotationInfo);
router.post('/', createQuotation);

module.exports = router;
