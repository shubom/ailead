const express = require('express');
const { getSalesReport, getEmployeeReport } = require('../controllers/reportController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/sales', getSalesReport);
router.get('/employees', authorizeRoles('admin', 'super_admin'), getEmployeeReport);

module.exports = router;
