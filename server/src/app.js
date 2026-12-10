const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const { connectDatabase } = require('./config/database');
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/orders');
const measurementRoutes = require('./routes/measurements');

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'e-tailoring-api', storage: process.env.MONGODB_URI ? 'mongodb-configured' : 'memory-development-mode', measurementProvider: process.env.MEASUREMENT_PROVIDER || 'manual' });
});

app.use('/api/auth', authRoutes);
app.use('/api/measurements', measurementRoutes);
app.use('/api/orders', orderRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

if (require.main === module) {
  connectDatabase().then(() => app.listen(port, () => console.log(`E-Tailoring API listening on http://localhost:${port}`)));
}

module.exports = app;
