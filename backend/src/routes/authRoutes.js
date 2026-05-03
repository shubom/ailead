const express = require('express');
const { register, login, refreshToken, verifyEmail, getMe } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refreshToken);
router.post('/verify-email', verifyEmail);
router.get('/me', protect, getMe);

module.exports = router;
