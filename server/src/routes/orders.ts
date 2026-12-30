import { Router, Request, Response } from 'express';
import { getOrders, getOrderById } from '../services/ordersStore.js';

const router = Router();

// GET all orders / transactions audit trail
router.get('/', (_req: Request, res: Response) => {
  const orders = getOrders();
  res.json({
    orders,
    count: orders.length,
    totalVolume: orders.reduce((sum, o) => sum + o.total, 0),
  });
});

// GET single order receipt by orderId
router.get('/:id', (req: Request, res: Response) => {
  const paramId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const order = getOrderById(paramId);
  if (!order) {
    res.status(404).json({ error: 'Order not found' });
    return;
  }
  res.json({ order });
});

export default router;
