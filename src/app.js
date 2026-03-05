require('dotenv').config();

const feathers = require('@feathersjs/feathers');
const express = require('@feathersjs/express');
const compression = require('compression');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const db = require('./db');
const services = require('./services');
const errorHandler = require('./middleware/errorHandler');
const logger = { info: console.log, error: console.error, warn: console.warn };

// ─── App Setup ──────────────────────────────────────────────────
const app = express(feathers());

// ─── Security & Performance Middleware ──────────────────────────
app.use(helmet());
app.use(compression());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// ─── Request Parsing ────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.configure(express.rest());

// ─── Logging ────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('combined', { stream: { write: (msg) => logger.info(msg.trim()) } }));
}

// ─── Database ───────────────────────────────────────────────────
app.set('knexClient', db);

// ─── Health Check ────────────────────────────────────────────────
app.get('/health', async (req, res) => {
  try {
    await db.raw('SELECT 1');
    res.json({ status: 'ok', db: 'connected', timestamp: new Date().toISOString() });
  } catch {
    res.status(503).json({ status: 'error', db: 'disconnected' });
  }
});

// ─── Services ───────────────────────────────────────────────────
app.configure(services);

// ─── 404 Handler ────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ status: 404, message: `Route ${req.method} ${req.url} not found.` });
});

// ─── Error Handler ──────────────────────────────────────────────
app.use(errorHandler);

// ─── Start Server ───────────────────────────────────────────────
const PORT = process.env.PORT || 3030;

if (require.main === module) {
  app.listen(PORT, () => {
    logger.info(`🚀 FeathersJS API running on http://localhost:${PORT}`);
    logger.info(`📋 Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

module.exports = app;
