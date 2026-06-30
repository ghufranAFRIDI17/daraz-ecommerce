const express = require('express');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
  getAdvertisements,
  getRandomProducts,
  searchSuggestions
} = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/search-suggestions', searchSuggestions);
router.get('/categories', getCategories);
router.get('/advertisements', getAdvertisements);
router.get('/random', getRandomProducts);
router.get('/:id', getProduct);

// Protected routes (Admin)
router.post('/', authMiddleware, adminMiddleware, createProduct);
router.put('/:id', authMiddleware, adminMiddleware, updateProduct);
router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;