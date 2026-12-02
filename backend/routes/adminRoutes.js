const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getCustomersList,
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.get('/dashboard', protect, admin, getDashboardStats);
router.get('/customers', protect, admin, getCustomersList);

router.get('/banners', getBanners);
router.post('/banners', protect, admin, createBanner);
router.put('/banners/:id', protect, admin, updateBanner);
router.delete('/banners/:id', protect, admin, deleteBanner);

module.exports = router;
