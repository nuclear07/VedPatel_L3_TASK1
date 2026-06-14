import { Router } from 'express';
import Order from '../models/Order';
import InventoryItem from '../models/InventoryItem';
import { requireAuth } from '../middleware/auth';
import { deductIngredients } from '../utils/stock';
import Razorpay from 'razorpay';

const router = Router();

const razorpay = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID || '', key_secret: process.env.RAZORPAY_KEY_SECRET || '' });

router.post('/create-payment', requireAuth, async (req: any, res) => {
  const { selection, price } = req.body;
  if (!selection || !price) return res.status(400).json({ message: 'Missing selection or price' });
  const amount = Math.round(price * 100);
  try {
    const rpOrder = await razorpay.orders.create({ amount, currency: 'INR' });
    const order = await Order.create({ user: req.user.id, selection, price, razorpayOrderId: rpOrder.id, status: 'received' });
    return res.json({ orderId: order._id, razorpayOrder: rpOrder });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Payment creation failed' });
  }
});

router.post('/confirm', requireAuth, async (req: any, res) => {
  const { orderId, razorpayPaymentId } = req.body;
  if (!orderId || !razorpayPaymentId) return res.status(400).json({ message: 'Missing fields' });
  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.razorpayPaymentId = razorpayPaymentId;
  order.status = 'received';
  await order.save();

  // Deduct ingredients
  const ingredients: string[] = [];
  if (order.selection.base) ingredients.push(order.selection.base);
  if (order.selection.sauce) ingredients.push(order.selection.sauce);
  if (order.selection.cheese) ingredients.push(order.selection.cheese);
  if (order.selection.veggies) ingredients.push(...order.selection.veggies);
  if (order.selection.meats) ingredients.push(...order.selection.meats);
  await deductIngredients(ingredients);

  // emit socket event
  const io = req.app.get('io');
  if (io) io.emit('order:update', { orderId: order._id, status: order.status });

  return res.json({ message: 'Order confirmed', order });
});

router.get('/', requireAuth, async (req: any, res) => {
  if (req.user.isAdmin) {
    const orders = await Order.find().populate('user');
    return res.json(orders);
  }
  const orders = await Order.find({ user: req.user.id });
  return res.json(orders);
});

router.patch('/:id/status', requireAuth, async (req: any, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: 'Forbidden' });
  const { id } = req.params;
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Not found' });
  const io = req.app.get('io');
  if (io) io.emit('order:update', { orderId: order._id, status: order.status });
  res.json(order);
});

export default router;
