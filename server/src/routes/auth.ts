import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import User from '../models/User';
import Token from '../models/Token';
import { sendEmail } from '../utils/email';

const router = Router();

function signAccessToken(user: any) {
  return jwt.sign({ sub: user._id, email: user.email, isAdmin: user.isAdmin }, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });
}

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'Email already in use' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });

  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24h
  await Token.create({ user: user._id, token, type: 'verify', expiresAt });

  const verifyUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${token}`;
  await sendEmail(user.email, 'Verify your email', `<p>Please verify your email by clicking <a href="${verifyUrl}">here</a></p>`);

  return res.json({ message: 'Registered. Check your email to verify.' });
});

router.get('/verify', async (req, res) => {
  const { token } = req.query as any;
  if (!token) return res.status(400).json({ message: 'Token missing' });
  const tok = await Token.findOne({ token, type: 'verify' }).populate('user');
  if (!tok) return res.status(400).json({ message: 'Invalid or expired token' });
  const user: any = tok.user;
  user.emailVerified = true;
  await user.save();
  await tok.deleteOne();
  return res.json({ message: 'Email verified' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user: any = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
  if (!user.emailVerified) return res.status(403).json({ message: 'Email not verified' });

  const accessToken = signAccessToken(user);
  const refreshToken = crypto.randomBytes(40).toString('hex');
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30); // 30 days
  await Token.create({ user: user._id, token: refreshToken, type: 'refresh', expiresAt });

  return res.json({ accessToken, refreshToken, user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
});

router.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ message: 'Missing refresh token' });
  const tok = await Token.findOne({ token: refreshToken, type: 'refresh' });
  if (!tok) return res.status(400).json({ message: 'Invalid refresh token' });
  const user: any = await User.findById(tok.user);
  if (!user) return res.status(400).json({ message: 'User not found' });
  const accessToken = signAccessToken(user);
  return res.json({ accessToken });
});

router.post('/forgot', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Missing email' });
  const user: any = await User.findOne({ email });
  if (!user) return res.json({ message: 'If that email exists, we sent a reset link' });
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1h
  await Token.create({ user: user._id, token, type: 'reset', expiresAt });
  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
  await sendEmail(user.email, 'Reset your password', `<p>Reset link: <a href="${resetUrl}">Reset password</a></p>`);
  return res.json({ message: 'If that email exists, we sent a reset link' });
});

router.post('/reset', async (req, res) => {
  const { token, password } = req.body;
  if (!token || !password) return res.status(400).json({ message: 'Missing fields' });
  const tok = await Token.findOne({ token, type: 'reset' });
  if (!tok) return res.status(400).json({ message: 'Invalid or expired token' });
  const user: any = await User.findById(tok.user);
  if (!user) return res.status(400).json({ message: 'User not found' });
  user.passwordHash = await bcrypt.hash(password, 10);
  await user.save();
  await tok.deleteOne();
  return res.json({ message: 'Password reset' });
});

export default router;
