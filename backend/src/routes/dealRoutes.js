const express = require('express');
const { getDeals, getDealById, createDeal, updateDeal, deleteDeal, getDealScore } = require('../controllers/dealController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect); // All routes below require auth

router.route('/')
  .get(getDeals)
  .post(createDeal);

router.route('/:id')
  .get(getDealById)
  .patch(updateDeal)
  .delete(deleteDeal);

router.get('/:id/score', getDealScore);

module.exports = router;
