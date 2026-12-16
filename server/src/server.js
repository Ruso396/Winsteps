const env = require('./config/env');
const { checkDatabaseConnection } = require('./config/db');
const { createApp } = require('./app');

const app = createApp();

async function start() {
  try {
    await checkDatabaseConnection();
    console.log(`Connected to MySQL database "${env.db.database}" at ${env.db.host}:${env.db.port}`);
  } catch (err) {
    console.warn(
      `Warning: Could not ping MySQL on startup (${err.message}). API will still start, but database requests will fail until MySQL is running and seeded.`
    );
  }

  app.listen(env.port, () => {
    console.log(`Winsteps Academy API server running at http://localhost:${env.port}`);
  });
}

start();
