const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

function createAuthRouter(dbPool) {
  const router = express.Router();

  router.post('/login', async (req, res, next) => {
    try {
      const email = String(req.body?.email || '').trim().toLowerCase();
      const password = String(req.body?.password || '');

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
      }

      const [rows] = await dbPool.query(
        'SELECT id, name, email, password_hash, role FROM users WHERE LOWER(email) = ? LIMIT 1',
        [email]
      );

      const user = rows[0];
      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const isValid = await bcrypt.compare(password, user.password_hash);
      if (!isValid) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const payload = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };

      const token = jwt.sign(payload, env.jwt.secret, {
        expiresIn: env.jwt.expiresIn,
      });

      return res.json({ token, user: payload });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/me', authenticateToken, requireAdmin, (req, res) => {
    return res.json({ user: req.user });
  });

  return router;
}

module.exports = createAuthRouter;
