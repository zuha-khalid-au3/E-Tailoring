const express = require('express');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
const orders = new Map();

router.post('/', requireAuth, (req, res) => {
  const { garmentType, options = {}, measurements = {}, amount } = req.body;
  if (!garmentType || !amount) return res.status(400).json({ error: 'garmentType and amount are required.' });
  const order = { id: `ord_${Date.now()}`, userId: req.user.sub, garmentType, options, measurements, amount: Number(amount), currency: 'INR', status: 'draft', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  orders.set(order.id, order);
  return res.status(201).json({ order });
});

router.get('/', requireAuth, (req, res) => res.json({ orders: [...orders.values()].filter((order) => order.userId === req.user.sub) }));

module.exports = router;
