import { Router } from 'express';
import InventoryItem from '../models/InventoryItem';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/', async (_req, res) => {
  const items = await InventoryItem.find();
  res.json(items);
});

router.post('/', requireAuth, async (req: any, res) => {
  if (!req.user?.isAdmin) return res.status(403).json({ message: 'Forbidden' });
  const { name, category, stock = 0, threshold = 20 } = req.body;
  const item = await InventoryItem.create({ name, category, stock, threshold });
  res.json(item);
});

router.put('/:id', requireAuth, async (req: any, res) => {
  if (!req.user?.isAdmin) return res.status(403).json({ message: 'Forbidden' });
  const { id } = req.params;
  const updates = req.body;
  const item = await InventoryItem.findByIdAndUpdate(id, updates, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

export default router;
