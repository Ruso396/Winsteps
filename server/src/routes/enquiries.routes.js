const express = require('express');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const {
  ENQUIRY_STATUSES,
  validateEnquiryInput,
} = require('../utils/validators');
const { ENQUIRY_TYPES } = require('../db/seedData');
const { buildEnquiriesCsv } = require('../utils/csv');

function buildEnquiryFilterSql(query) {
  const conditions = [];
  const params = [];

  if (query.status && query.status !== 'All') {
    if (!ENQUIRY_STATUSES.includes(String(query.status))) {
      return { error: 'Invalid enquiry status filter.' };
    }
    conditions.push('status = ?');
    params.push(String(query.status));
  }

  if (query.enquiry_type && query.enquiry_type !== 'All') {
    if (!ENQUIRY_TYPES.includes(String(query.enquiry_type))) {
      return { error: 'Invalid enquiry type filter.' };
    }
    conditions.push('enquiry_type = ?');
    params.push(String(query.enquiry_type));
  }

  if (query.search && String(query.search).trim()) {
    const q = `%${String(query.search).trim()}%`;
    conditions.push(
      '(name LIKE ? OR phone LIKE ? OR email LIKE ? OR city LIKE ? OR school_name LIKE ? OR interested_programme LIKE ?)'
    );
    params.push(q, q, q, q, q, q);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  return { whereClause, params };
}

function createEnquiriesRouter(dbPool) {
  const router = express.Router();

  // Public: Submit an enquiry (Contact form or School Proposal form)
  router.post('/', async (req, res, next) => {
    try {
      const { errors, data } = validateEnquiryInput(req.body || {});
      if (errors.length > 0) {
        return res.status(400).json({ error: errors[0], errors });
      }

      const [result] = await dbPool.query(
        `INSERT INTO enquiries (
          enquiry_type, name, phone, email, city, school_name,
          coordinator_name, interested_programme, preferred_mode, message, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')`,
        [
          data.enquiry_type,
          data.name,
          data.phone,
          data.email,
          data.city,
          data.school_name,
          data.coordinator_name,
          data.interested_programme,
          data.preferred_mode,
          data.message,
        ]
      );

      const [rows] = await dbPool.query('SELECT * FROM enquiries WHERE id = ?', [
        result.insertId,
      ]);

      return res.status(201).json({
        message: 'Thank you! Your enquiry has been received by Winsteps Academy.',
        enquiry: rows[0],
      });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: List enquiries with filtering & search
  router.get('/', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const filter = buildEnquiryFilterSql(req.query || {});
      if (filter.error) {
        return res.status(400).json({ error: filter.error });
      }

      const [rows] = await dbPool.query(
        `SELECT id, enquiry_type, name, phone, email, city, school_name, coordinator_name,
                interested_programme, preferred_mode, message, status, created_at
         FROM enquiries
         ${filter.whereClause}
         ORDER BY created_at DESC, id DESC`,
        filter.params
      );

      return res.json({ enquiries: rows });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Export filtered enquiries as CSV (Excel-ready)
  router.get('/export', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const filter = buildEnquiryFilterSql(req.query || {});
      if (filter.error) {
        return res.status(400).json({ error: filter.error });
      }

      const [rows] = await dbPool.query(
        `SELECT id, enquiry_type, name, phone, email, city, school_name, coordinator_name,
                interested_programme, preferred_mode, message, status, created_at
         FROM enquiries
         ${filter.whereClause}
         ORDER BY created_at DESC, id DESC`,
        filter.params
      );

      const csvContent = buildEnquiriesCsv(rows);
      const dateStr = new Date().toISOString().slice(0, 10);

      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="winsteps-enquiries-${dateStr}.csv"`
      );

      return res.status(200).send(csvContent);
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Update enquiry follow-up status
  router.patch('/:id/status', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid enquiry ID.' });
      }

      const status = String(req.body?.status || '').trim();
      if (!ENQUIRY_STATUSES.includes(status)) {
        return res
          .status(400)
          .json({ error: 'Status must be New, Contacted, or Enrolled.' });
      }

      const [result] = await dbPool.query(
        'UPDATE enquiries SET status = ? WHERE id = ?',
        [status, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Enquiry not found.' });
      }

      const [rows] = await dbPool.query('SELECT * FROM enquiries WHERE id = ?', [id]);
      return res.json({ enquiry: rows[0] });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = createEnquiriesRouter;
