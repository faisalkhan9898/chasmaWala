const express = require('express');
const router = express.Router();
const {
  getProductReviews,
  addProductReview,
  deleteReview
} = require('../controllers/reviewController');
const { protect, admin, optionalAuth } = require('../middleware/auth');

router.get('/product/:productId', getProductReviews);
router.post('/product/:productId', optionalAuth, addProductReview);
router.delete('/:id', protect, admin, deleteReview);

module.exports = router;
