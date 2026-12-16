const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./config/env');
const { pool } = require('./config/db');
const { uploadDir } = require('./middleware/upload');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const createAuthRouter = require('./routes/auth.routes');
const createProgrammesRouter = require('./routes/programmes.routes');
const createAnnouncementsRouter = require('./routes/announcements.routes');
const createGalleryRouter = require('./routes/gallery.routes');
const createEnquiriesRouter = require('./routes/enquiries.routes');

function createApp(dbPool = pool) {
  const app = express();

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || env.corsOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS policy'));
      },
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      credentials: true,
    })
  );

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Serve uploaded gallery assets and seeded SVG graphics
  app.use('/uploads', express.static(uploadDir));

  app.get('/api/health', async (_req, res) => {
    try {
      await dbPool.query('SELECT 1 AS ok');
      return res.json({
        status: 'ok',
        service: 'Winsteps Academy API',
        database: 'connected',
      });
    } catch {
      return res.status(503).json({
        status: 'degraded',
        service: 'Winsteps Academy API',
        database: 'disconnected',
      });
    }
  });

  app.use('/api/auth', createAuthRouter(dbPool));
  app.use('/api/programmes', createProgrammesRouter(dbPool));
  app.use('/api/announcements', createAnnouncementsRouter(dbPool));
  app.use('/api/gallery', createGalleryRouter(dbPool));
  app.use('/api/enquiries', createEnquiriesRouter(dbPool));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
