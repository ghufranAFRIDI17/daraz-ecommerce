const express = require('express');
const {
  createOrder,
  getUserOrders,
  getOrder,
  updateOrderStatus,
  getAllOrders
} = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

// All order routes require authentication
router.use(authMiddleware);

router.post('/', createOrder);
router.get('/', getUserOrders);
router.get('/all', adminMiddleware, getAllOrders); // Admin route
router.get('/:id', getOrder);
router.put('/:id/status', adminMiddleware, updateOrderStatus); // Admin route

module.exports = router;