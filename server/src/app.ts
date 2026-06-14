import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));

import authRoutes from './routes/auth';
app.use('/api/auth', authRoutes);
import inventoryRoutes from './routes/inventory';
import ordersRoutes from './routes/orders';

app.use('/api/inventory', inventoryRoutes);
app.use('/api/orders', ordersRoutes);

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/pizza-app';
mongoose.connect(MONGO).then(() => console.log('MongoDB connected')).catch((err) => console.error(err));

export default app;
