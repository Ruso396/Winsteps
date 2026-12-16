const jwt = require('jsonwebtoken');
const env = require('../config/env');

function drainRequestStream(req) {
  if (req && typeof req.resume === 'function' && !req.readableEnded) {
    req.resume();
  }
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

  if (!token) {
    drainRequestStream(req);
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }

  try {
    const payload = jwt.verify(token, env.jwt.secret);
    req.user = payload;
    return next();
  } catch {
    drainRequestStream(req);
    return res.status(401).json({ error: 'Invalid or expired session. Please sign in again.' });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    drainRequestStream(req);
    return res.status(403).json({ error: 'Administrator access required.' });
  }
  return next();
}

module.exports = {
  authenticateToken,
  requireAdmin,
};
