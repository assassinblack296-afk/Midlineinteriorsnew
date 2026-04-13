const express = require('express');
const router = express.Router();

const {
  getProducts,
  getProduct,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleStatus,
  getFeaturedProducts
} = require('../controllers/product.controller');

const { protect, adminOnly, optionalAuth } = require('../middleware/auth');
const { uploadProductImages } = require('../utils/cloudinary');
const {
  createProductValidator,
  updateProductValidator,
  productIdValidator,
  productQueryValidator
} = require('../middleware/validators');

// Public routes with optional auth
router.get('/', optionalAuth, productQueryValidator, getProducts);
router.get('/categories', getCategories);
router.get('/featured', getFeaturedProducts);
router.get('/:id', optionalAuth, productIdValidator, getProduct);

// Protected admin routes
router.post(
  '/',
  protect,
  adminOnly,
  uploadProductImages.array('images', 10),
  createProductValidator,
  createProduct
);

router.put(
  '/:id',
  protect,
  adminOnly,
  uploadProductImages.array('images', 10),
  updateProductValidator,
  updateProduct
);

router.delete('/:id', protect, adminOnly, productIdValidator, deleteProduct);
router.patch('/:id/toggle-status', protect, adminOnly, productIdValidator, toggleStatus);

module.exports = router;
