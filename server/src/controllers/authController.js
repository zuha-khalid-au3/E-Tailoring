const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const users = new Map();
const jwtSecret = process.env.JWT_SECRET || 'dev-only-change-me';

function tokenFor(user) {
  return jwt.sign({ sub: user.id, email: user.email }, jwtSecret, { expiresIn: '7d' });
}

async function register(req, res) {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!email || password.length < 6) return res.status(400).json({ error: 'Email and a password of at least 6 characters are required.' });
  if (users.has(email)) return res.status(409).json({ error: 'An account already exists for this email.' });
  const user = { id: `usr_${Date.now()}`, email, passwordHash: await bcrypt.hash(password, 12), createdAt: new Date().toISOString() };
  users.set(email, user);
  return res.status(201).json({ user: { id: user.id, email: user.email }, token: tokenFor(user) });
}

async function login(req, res) {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const user = users.get(email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ error: 'Invalid email or password.' });
  return res.json({ user: { id: user.id, email: user.email }, token: tokenFor(user) });
}

module.exports = { register, login, jwtSecret };
