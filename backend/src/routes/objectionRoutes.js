const express = require('express');
const { handleObjection } = require('../controllers/objectionController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/handle', handleObjection);

module.exports = router;
