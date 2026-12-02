const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  addAddress,
  deleteAddress,
  savePrescription,
  deletePrescription,
  toggleWishlist,
  getWishlist
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

router.post('/address', protect, addAddress);
router.delete('/address/:addressId', protect, deleteAddress);

router.post('/prescription', protect, savePrescription);
router.delete('/prescription/:id', protect, deletePrescription);

router.post('/wishlist/:productId', protect, toggleWishlist);
router.get('/wishlist', protect, getWishlist);

module.exports = router;
