const express = require('express');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { validateAnnouncementInput } = require('../utils/validators');

function normalizeAnnouncement(row) {
  return {
    ...row,
    is_active: Boolean(row.is_active),
  };
}

function createAnnouncementsRouter(dbPool) {
  const router = express.Router();

  // Public: Active announcements for Home Page banner
  router.get('/', async (_req, res, next) => {
    try {
      const [rows] = await dbPool.query(
        `SELECT id, title, message, badge_text, is_active, updated_at
         FROM announcements
         WHERE is_active = 1
         ORDER BY updated_at DESC, id DESC`
      );
      return res.json({ announcements: rows.map(normalizeAnnouncement) });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: All announcements
  router.get('/admin', authenticateToken, requireAdmin, async (_req, res, next) => {
    try {
      const [rows] = await dbPool.query(
        `SELECT id, title, message, badge_text, is_active, updated_at
         FROM announcements
         ORDER BY updated_at DESC, id DESC`
      );
      return res.json({ announcements: rows.map(normalizeAnnouncement) });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Create announcement
  router.post('/', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const { errors, data } = validateAnnouncementInput(req.body || {});
      if (errors.length > 0) {
        return res.status(400).json({ error: errors[0], errors });
      }

      const [result] = await dbPool.query(
        `INSERT INTO announcements (title, message, badge_text, is_active)
         VALUES (?, ?, ?, ?)`,
        [data.title, data.message, data.badge_text, data.is_active]
      );

      const [rows] = await dbPool.query('SELECT * FROM announcements WHERE id = ?', [
        result.insertId,
      ]);

      return res.status(201).json({ announcement: normalizeAnnouncement(rows[0]) });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Update announcement
  router.put('/:id', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid announcement ID.' });
      }

      const { errors, data } = validateAnnouncementInput(req.body || {});
      if (errors.length > 0) {
        return res.status(400).json({ error: errors[0], errors });
      }

      const [result] = await dbPool.query(
        `UPDATE announcements
         SET title = ?, message = ?, badge_text = ?, is_active = ?
         WHERE id = ?`,
        [data.title, data.message, data.badge_text, data.is_active, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Announcement not found.' });
      }

      const [rows] = await dbPool.query('SELECT * FROM announcements WHERE id = ?', [id]);
      return res.json({ announcement: normalizeAnnouncement(rows[0]) });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Toggle active state
  router.patch('/:id/toggle', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid announcement ID.' });
      }

      const [existing] = await dbPool.query(
        'SELECT id, is_active FROM announcements WHERE id = ?',
        [id]
      );
      if (existing.length === 0) {
        return res.status(404).json({ error: 'Announcement not found.' });
      }

      const nextActive =
        req.body && req.body.is_active !== undefined
          ? req.body.is_active
            ? 1
            : 0
          : existing[0].is_active
            ? 0
            : 1;

      await dbPool.query('UPDATE announcements SET is_active = ? WHERE id = ?', [
        nextActive,
        id,
      ]);

      const [rows] = await dbPool.query('SELECT * FROM announcements WHERE id = ?', [id]);
      return res.json({ announcement: normalizeAnnouncement(rows[0]) });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Delete announcement
  router.delete('/:id', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid announcement ID.' });
      }

      const [result] = await dbPool.query('DELETE FROM announcements WHERE id = ?', [id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Announcement not found.' });
      }

      return res.json({ message: 'Announcement deleted successfully.' });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = createAnnouncementsRouter;
