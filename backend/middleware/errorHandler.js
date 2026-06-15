export const notFound = (req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);

  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ message: 'Request body contains invalid JSON.' });
  }

  return res.status(err.status ?? 500).json({
    message: err.message || 'Internal server error.',
  });
};
