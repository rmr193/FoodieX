import express from 'express';
import {
  createOrder,
  getUserOrders,
  getOrder,
  getOrders,
  updateOrderStatus,
  getOrderStats,
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/user', protect, getUserOrders);
router.get('/stats', protect, admin, getOrderStats);
router.get('/:id', protect, getOrder);
router.get('/', protect, admin, getOrders);
router.put('/:id', protect, admin, updateOrderStatus);

export default router;

