require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const config = require('./config/env');
const otpRoutes = require('./routes/otpRoutes');
const { generalLimiter, otpLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ── Security & Parsing ────────────────────────────────────────
app.use(helmet());
app.use(
  cors({
    origin: config.frontendUrl,
    credentials: true,
  })
);
app.use(express.json());

// ── Rate Limiting ─────────────────────────────────────────────
app.use(generalLimiter);
app.use('/api/send-otp', otpLimiter);

// ── Routes ────────────────────────────────────────────────────
app.use('/api', otpRoutes);

// Health-check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running.',
    timestamp: new Date().toISOString(),
  });
});

// ── Error Handling ────────────────────────────────────────────
app.use(errorHandler);

// ── Start Server ──────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`🚀 SmartParent OTP Server running at http://localhost:${config.port}`);
  console.log(`   Environment : ${config.nodeEnv}`);
  console.log(`   Frontend URL: ${config.frontendUrl}`);
});
