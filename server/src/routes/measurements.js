const express = require('express');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
const profiles = new Map();
const fields = ['heightCm', 'neckCm', 'shoulderCm', 'chestCm', 'waistCm', 'hipCm', 'sleeveCm', 'inseamCm'];

function normalize(body) {
  const measurements = {};
  for (const field of fields) {
    if (body[field] !== undefined && body[field] !== null && body[field] !== '') {
      const value = Number(body[field]);
      if (!Number.isFinite(value) || value <= 0) throw new Error(`${field} must be a positive number.`);
      measurements[field] = value;
    }
  }
  if (!measurements.heightCm) throw new Error('heightCm is required.');
  return measurements;
}

router.post('/', requireAuth, (req, res) => {
  try {
    const measurements = normalize(req.body);
    const profile = {
      id: `fit_${Date.now()}`,
      userId: req.user.sub,
      source: req.body.source || 'manual',
      confidence: req.body.confidence ?? null,
      measurements,
      updatedAt: new Date().toISOString(),
    };
    profiles.set(req.user.sub, profile);
    return res.status(201).json({ profile });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

router.get('/me', requireAuth, (req, res) => {
  const profile = profiles.get(req.user.sub);
  return res.json({ profile: profile || null });
});

module.exports = router;
