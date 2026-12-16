const fs = require('fs');
const path = require('path');
const express = require('express');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { handleGalleryImageUpload, uploadDir } = require('../middleware/upload');
const { validateGalleryInput } = require('../utils/validators');
const { GALLERY_CATEGORIES } = require('../db/seedData');

function removeUploadedFileIfCustom(imageUrl) {
  if (!imageUrl || !imageUrl.startsWith('/uploads/') || imageUrl.startsWith('/uploads/seed/')) {
    return;
  }
  const filename = path.basename(imageUrl);
  const filePath = path.join(uploadDir, filename);
  fs.unlink(filePath, () => {});
}

function createGalleryRouter(dbPool) {
  const router = express.Router();

  // Public: Gallery items with optional category filter
  router.get('/', async (req, res, next) => {
    try {
      const { category } = req.query;
      const conditions = [];
      const params = [];

      if (category && category !== 'All') {
        if (!GALLERY_CATEGORIES.includes(String(category))) {
          return res.status(400).json({ error: 'Invalid gallery category filter.' });
        }
        conditions.push('category = ?');
        params.push(String(category));
      }

      const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const [rows] = await dbPool.query(
        `SELECT id, title, category, image_url, caption, created_at
         FROM gallery_items
         ${whereClause}
         ORDER BY created_at DESC, id DESC`,
        params
      );

      return res.json({ items: rows, categories: GALLERY_CATEGORIES });
    } catch (err) {
      return next(err);
    }
  });

  // Admin: Add gallery item (supports multipart file upload OR direct image_url)
  router.post(
    '/',
    authenticateToken,
    requireAdmin,
    handleGalleryImageUpload,
    async (req, res, next) => {
      try {
        const uploadedUrl = req.file ? `/uploads/${req.file.filename}` : null;
        const { errors, data } = validateGalleryInput(req.body || {}, uploadedUrl);

        if (errors.length > 0) {
          if (req.file) {
            fs.unlink(req.file.path, () => {});
          }
          return res.status(400).json({ error: errors[0], errors });
        }

        const [result] = await dbPool.query(
          `INSERT INTO gallery_items (title, category, image_url, caption)
           VALUES (?, ?, ?, ?)`,
          [data.title, data.category, data.image_url, data.caption]
        );

        const [rows] = await dbPool.query('SELECT * FROM gallery_items WHERE id = ?', [
          result.insertId,
        ]);

        return res.status(201).json({ item: rows[0] });
      } catch (err) {
        if (req.file) {
          fs.unlink(req.file.path, () => {});
        }
        return next(err);
      }
    }
  );

  // Shared update handler for PUT and PATCH /api/gallery/:id
  async function handleUpdateGalleryItem(req, res, next) {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        if (req.file) {
          fs.unlink(req.file.path, () => {});
        }
        return res.status(400).json({ error: 'Invalid gallery item ID.' });
      }

      const [existing] = await dbPool.query(
        'SELECT id, image_url FROM gallery_items WHERE id = ?',
        [id]
      );
      if (existing.length === 0) {
        if (req.file) {
          fs.unlink(req.file.path, () => {});
        }
        return res.status(404).json({ error: 'Gallery item not found.' });
      }

      const previousImageUrl = existing[0].image_url || '';
      const uploadedUrl = req.file ? `/uploads/${req.file.filename}` : null;
      const bodyImageUrl =
        req.body && typeof req.body.image_url === 'string' && req.body.image_url.trim()
          ? req.body.image_url.trim()
          : previousImageUrl;

      const { errors, data } = validateGalleryInput(
        req.body || {},
        uploadedUrl || bodyImageUrl
      );

      if (errors.length > 0) {
        if (req.file) {
          fs.unlink(req.file.path, () => {});
        }
        return res.status(400).json({ error: errors[0], errors });
      }

      await dbPool.query(
        `UPDATE gallery_items
         SET title = ?, category = ?, image_url = ?, caption = ?
         WHERE id = ?`,
        [data.title, data.category, data.image_url, data.caption, id]
      );

      if (previousImageUrl && previousImageUrl !== data.image_url) {
        removeUploadedFileIfCustom(previousImageUrl);
      }

      const [rows] = await dbPool.query('SELECT * FROM gallery_items WHERE id = ?', [
        id,
      ]);

      return res.status(200).json({ item: rows[0] });
    } catch (err) {
      if (req.file) {
        fs.unlink(req.file.path, () => {});
      }
      return next(err);
    }
  }

  // Admin: Update gallery item (supports new multipart image upload or keeping/updating image_url)
  router.put(
    '/:id',
    authenticateToken,
    requireAdmin,
    handleGalleryImageUpload,
    handleUpdateGalleryItem
  );

  router.patch(
    '/:id',
    authenticateToken,
    requireAdmin,
    handleGalleryImageUpload,
    handleUpdateGalleryItem
  );

  // Admin: Delete gallery item
  router.delete('/:id', authenticateToken, requireAdmin, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid gallery item ID.' });
      }

      const [existing] = await dbPool.query(
        'SELECT id, image_url FROM gallery_items WHERE id = ?',
        [id]
      );
      if (existing.length === 0) {
        return res.status(404).json({ error: 'Gallery item not found.' });
      }

      await dbPool.query('DELETE FROM gallery_items WHERE id = ?', [id]);
      removeUploadedFileIfCustom(existing[0].image_url || '');

      return res.json({ message: 'Gallery item deleted successfully.' });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = createGalleryRouter;
