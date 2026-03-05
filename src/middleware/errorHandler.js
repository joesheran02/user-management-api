const logger = { error: console.error };

/**
 * Global error handler middleware
 * Formats FeathersJS and generic errors into consistent JSON responses
 */
const errorHandler = (err, req, res, next) => {
  const status = err.code || err.status || 500;
  const message = err.message || 'An unexpected error occurred.';

  logger.error('Request error', {
    method: req.method,
    url: req.url,
    status,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });

  res.status(status).json({
    status,
    message,
    errors: err.errors || undefined,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
