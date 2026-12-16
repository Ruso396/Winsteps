const express = require('express');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const {
  normalizeProgrammeRow,
  validateProgrammeInput,
} = require('../utils/validators');
const { PROGRAMME_CATEGORIES } = require('../db/seedData');

function createProgrammesRouter(dbPool) {
  const router = express.Router();

  // Public: Published programmes with optional category/search filter
  router.get('/', async (req, res, next) => {
    try {
      const { category, search } = req.query;
      const conditions = ['is_published = 1'];
      const params = [];

      if (category && category !== 'All') {
        if (!PROGRAMME_CATEGORIES.includes(String(category))) {
          return res.status(400).json({ error: 'Invalid programme category filter.' });
        }
        conditions.push('category = ?');
        params.push(String(category));
      }

      if (search && String(search).trim()) {
        const q = `%${String(search).trim()}%`;
        conditions.push('(title LIKE ? OR summary LIKE ? OR target_group LIKE ?)');
        params.push(q, q, q);
      }

      const [rows] = await dbPool.query(
        `SELECT id, title, slug, category, summary, target_group, delivery_mode, highlights, is_published, sort_order, created_at
         FROM programmes
         WHERE ${conditions.join(' AND ')}
         ORDER BY sort_order ASC, id ASC`,
        params
      );

      return res.json({
        programmes: rows.map(normalizeProgrammeRow),
        categories: PROGRAMME_CATEGORIES,
      });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: All programmes (published & drafts)
  router.get('/admin', authenticateToken, requireAdmin, async (_req, res, next) => {
    try {
      const [rows] = await dbPool.query(
        `SELECT id, title, slug, category, summary, target_group, delivery_mode, highlights, is_published, sort_order, created_at
         FROM programmes
         ORDER BY sort_order ASC, id ASC`
      );
      return res.json({
        programmes: rows.map(normalizeProgrammeRow),
        categories: PROGRAMME_CATEGORIES,
      });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Create programme
  router.post('/', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const { errors, data } = validateProgrammeInput(req.body || {});
      if (errors.length > 0) {
        return res.status(400).json({ error: errors[0], errors });
      }

      const [result] = await dbPool.query(
        `INSERT INTO programmes (title, slug, category, summary, target_group, delivery_mode, highlights, is_published, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.title,
          data.slug,
          data.category,
          data.summary,
          data.target_group,
          data.delivery_mode,
          JSON.stringify(data.highlights),
          data.is_published,
          data.sort_order,
        ]
      );

      const [rows] = await dbPool.query('SELECT * FROM programmes WHERE id = ?', [
        result.insertId,
      ]);

      return res.status(201).json({ programme: normalizeProgrammeRow(rows[0]) });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Update programme
  router.put('/:id', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid programme ID.' });
      }

      const { errors, data } = validateProgrammeInput(req.body || {});
      if (errors.length > 0) {
        return res.status(400).json({ error: errors[0], errors });
      }

      const [result] = await dbPool.query(
        `UPDATE programmes
         SET title = ?, slug = ?, category = ?, summary = ?, target_group = ?, delivery_mode = ?, highlights = ?, is_published = ?, sort_order = ?
         WHERE id = ?`,
        [
          data.title,
          data.slug,
          data.category,
          data.summary,
          data.target_group,
          data.delivery_mode,
          JSON.stringify(data.highlights),
          data.is_published,
          data.sort_order,
          id,
        ]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Programme not found.' });
      }

      const [rows] = await dbPool.query('SELECT * FROM programmes WHERE id = ?', [id]);
      return res.json({ programme: normalizeProgrammeRow(rows[0]) });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Toggle publish status
  router.patch('/:id/publish', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid programme ID.' });
      }

      const [existing] = await dbPool.query(
        'SELECT id, is_published FROM programmes WHERE id = ?',
        [id]
      );
      if (existing.length === 0) {
        return res.status(404).json({ error: 'Programme not found.' });
      }

      const nextPublished =
        req.body && req.body.is_published !== undefined
          ? req.body.is_published
            ? 1
            : 0
          : existing[0].is_published
            ? 0
            : 1;

      await dbPool.query('UPDATE programmes SET is_published = ? WHERE id = ?', [
        nextPublished,
        id,
      ]);

      const [rows] = await dbPool.query('SELECT * FROM programmes WHERE id = ?', [id]);
      return res.json({ programme: normalizeProgrammeRow(rows[0]) });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Delete programme
  router.delete('/:id', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid programme ID.' });
      }

      const [result] = await dbPool.query('DELETE FROM programmes WHERE id = ?', [id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Programme not found.' });
      }

      return res.json({ message: 'Programme deleted successfully.' });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = createProgrammesRouter;
