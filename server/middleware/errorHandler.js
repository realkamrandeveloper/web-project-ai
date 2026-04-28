export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const status = error.name === "JsonWebTokenError" ? 401 : error.statusCode || 500;
  res.status(status).json({
    message: status === 500 ? "Server error" : error.message,
    ...(process.env.NODE_ENV !== "production" ? { stack: error.stack } : {}),
  });
}