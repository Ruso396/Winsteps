function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(err, _req, res, _next) {
  if (err && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: 'Uploaded file exceeds the 25 MB size limit.' });
  }

  if (err && err.code === 'ER_DATA_TOO_LONG') {
    return res.status(400).json({ error: 'Input value is too long for the database column.' });
  }

  if (err && err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'A record with this unique value already exists.' });
  }

  const status = err.statusCode || err.status || 500;
  const message = status >= 500 ? 'Internal server error.' : err.message;

  if (status >= 500 && process.env.NODE_ENV !== 'test') {
    console.error('[Server Error]', err);
  }

  return res.status(status).json({ error: message });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
