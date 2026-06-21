const config = require('../config/env');

/**
 * Global Express error-handling middleware.
 * Must have 4 parameters so Express recognises it as an error handler.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, _next) {
  console.error('❌ Unhandled Error:', err);

  const response = {
    success: false,
    message: 'Internal server error.',
  };

  if (config.nodeEnv === 'development') {
    response.error = err.message;
  }

  res.status(500).json(response);
}

module.exports = errorHandler;
