const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME || 'winsteps_academy',
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 10),
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'winsteps-academy-dev-secret-change-in-prod',
    expiresIn: process.env.JWT_EXPIRES_IN || '12h',
  },
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  adminSeed: {
    name: process.env.ADMIN_NAME || 'Winsteps Administrator',
    email: process.env.ADMIN_EMAIL || 'admin@winstepsacademy.in',
    password: process.env.ADMIN_PASSWORD || 'Winsteps@2026',
  },
};

module.exports = env;
