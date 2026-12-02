const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductBySlugOrId,
  getHomeCollections,
  getFilterMeta,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getProducts);
router.get('/collections/home', getHomeCollections);
router.get('/filters/meta', getFilterMeta);
router.get('/:slugOrId', getProductBySlugOrId);

router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;
