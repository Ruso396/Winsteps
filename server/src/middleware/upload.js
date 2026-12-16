const fs = require('fs');
const path = require('path');
const multer = require('multer');

const uploadDir = path.resolve(__dirname, '../../uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    try {
      fs.mkdirSync(uploadDir, { recursive: true });
      cb(null, uploadDir);
    } catch (err) {
      cb(err);
    }
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.png';
    const base = path
      .basename(file.originalname || 'gallery-image', ext)
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 48);
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/pjpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg']);

const galleryUpload = multer({
  storage,
  limits: {
    fileSize: 25 * 1024 * 1024, // 25 MB max for high-resolution event photos
    fieldSize: 10 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const isAllowedMime = ALLOWED_MIME_TYPES.has((file.mimetype || '').toLowerCase());
    const isAllowedExt = ALLOWED_EXTENSIONS.has(ext);

    if (!isAllowedMime && !isAllowedExt) {
      const err = new Error('Only JPG, PNG, WebP, GIF, or SVG image files are allowed.');
      err.statusCode = 400;
      return cb(err);
    }
    return cb(null, true);
  },
});

/**
 * Safely runs multer single-file upload and drains unread request stream on failure
 * so reverse proxies (such as Vite http-proxy) do not hit ECONNABORTED.
 */
function handleGalleryImageUpload(req, res, next) {
  try {
    const singleUpload = galleryUpload.single('image');
    singleUpload(req, res, (err) => {
      if (!err) {
        return next();
      }
      if (typeof req.resume === 'function' && !req.readableEnded) {
        req.resume();
      }
      if (err.code === 'LIMIT_FILE_SIZE') {
        err.statusCode = 400;
        err.message = 'Uploaded file exceeds the 25 MB size limit.';
      } else if (!err.statusCode) {
        err.statusCode = 400;
      }
      return next(err);
    });
  } catch (err) {
    if (typeof req.resume === 'function' && !req.readableEnded) {
      req.resume();
    }
    return next(err);
  }
}

module.exports = {
  galleryUpload,
  handleGalleryImageUpload,
  uploadDir,
};
