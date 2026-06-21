/**
 * Express Application Configuration
 * Sets up middleware, routes, Swagger docs, and error handling.
 */

const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const OtpService = require('./services/otpService');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// ─── Security Middleware ──────────────────────────────────────────────────────
app.use(helmet());
app.use(cors());

// ─── Body Parsing ─────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Rate Limiting ────────────────────────────────────────────────────────────
// Global rate limiter
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10000,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
});
app.use(globalLimiter);

// OTP-specific rate limiter: 5 requests per 15 minutes per IP
const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many OTP requests. Please try again after 15 minutes.',
  },
});
app.use('/api/auth/send-otp', otpLimiter);

// ─── Swagger Documentation ───────────────────────────────────────────────────
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Email OTP Authentication API',
      version: '1.0.0',
      description:
        'Production-ready authentication API using Email OTP verification with JWT tokens, built with Node.js, Express, MySQL, and SendGrid.',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
        description: 'Development server',
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Auth API Docs',
}));

// ─── Frontend ─────────────────────────────────────────────────────────────────// Serve Static React Frontend
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// ─── Routes ──────────────────────────────────────────────────────────────────

app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

// Proxy other API routes to the Python backend
app.use('/api/v1', createProxyMiddleware({
  target: 'http://127.0.0.1:8000',
  changeOrigin: true,
  pathRewrite: {
    '^/': '/api/v1/', // add /api/v1 back since express strips it
  },
}));

// ─── OTP Cleanup (runs every 10 minutes) ─────────────────────────────────────
setInterval(async () => {
  try {
    const deleted = await OtpService.cleanupExpiredOtps();
    if (deleted > 0) {
      console.log(`🧹 Cleaned up ${deleted} expired OTP(s)`);
    }
  } catch (error) {
    console.error('OTP Cleanup Error:', error.message);
  }
}, 10 * 60 * 1000);

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
});

// ─── Global Error Handler ────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error.',
  });
});

module.exports = app;
