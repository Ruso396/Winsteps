const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const env = require('../config/env');
const {
  programmesSeed,
  announcementsSeed,
  gallerySeed,
  enquiriesSeed,
} = require('./seedData');

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'staff') NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB;`,
  `CREATE TABLE IF NOT EXISTS programmes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(220) NOT NULL UNIQUE,
    category ENUM(
      'Career Guidance & Counselling',
      'Skill Development & Enrichment Programmes',
      'Emerging & In-Demand Skill Programmes',
      'Customised Learning Programmes',
      'School & Institutional Partnerships'
    ) NOT NULL,
    summary TEXT NOT NULL,
    target_group VARCHAR(180) NOT NULL,
    delivery_mode VARCHAR(180) NOT NULL,
    highlights JSON NOT NULL,
    is_published TINYINT(1) NOT NULL DEFAULT 1,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_programmes_category (category),
    INDEX idx_programmes_published_order (is_published, sort_order)
  ) ENGINE=InnoDB;`,
  `CREATE TABLE IF NOT EXISTS announcements (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    badge_text VARCHAR(80) NOT NULL DEFAULT 'Admissions Open',
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB;`,
  `CREATE TABLE IF NOT EXISTS gallery_items (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category ENUM(
      'School Drive',
      'Workshop',
      'Counselling',
      'Seminar',
      'Student Activity'
    ) NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    caption TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_gallery_category (category)
  ) ENGINE=InnoDB;`,
  `CREATE TABLE IF NOT EXISTS enquiries (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    enquiry_type ENUM('Parent', 'Student / Individual Learner', 'School') NOT NULL,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(160) NULL,
    city VARCHAR(120) NULL,
    school_name VARCHAR(200) NULL,
    coordinator_name VARCHAR(150) NULL,
    interested_programme VARCHAR(220) NULL,
    preferred_mode ENUM('Offline', 'Live Online', 'Institutional Partnerships') NOT NULL DEFAULT 'Offline',
    message TEXT NULL,
    status ENUM('New', 'Contacted', 'Enrolled') NOT NULL DEFAULT 'New',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_enquiries_status (status),
    INDEX idx_enquiries_type (enquiry_type),
    INDEX idx_enquiries_created (created_at)
  ) ENGINE=InnoDB;`,
];

async function seedDatabase() {
  const bootstrapConn = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    multipleStatements: false,
  });

  try {
    await bootstrapConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${env.db.database.replace(/`/g, '')}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await bootstrapConn.changeUser({ database: env.db.database });

    for (const ddl of SCHEMA_STATEMENTS) {
      await bootstrapConn.query(ddl);
    }

    // 1. Seed default Admin user
    const passwordHash = await bcrypt.hash(env.adminSeed.password, 10);
    await bootstrapConn.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES (?, ?, ?, 'admin')
       ON DUPLICATE KEY UPDATE name = VALUES(name)`,
      [env.adminSeed.name, env.adminSeed.email, passwordHash]
    );

    // 2. Seed Programmes idempotently by slug
    for (const prog of programmesSeed) {
      await bootstrapConn.query(
        `INSERT INTO programmes (title, slug, category, summary, target_group, delivery_mode, highlights, is_published, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title),
           category = VALUES(category),
           summary = VALUES(summary),
           target_group = VALUES(target_group),
           delivery_mode = VALUES(delivery_mode),
           highlights = VALUES(highlights),
           sort_order = VALUES(sort_order)`,
        [
          prog.title,
          prog.slug,
          prog.category,
          prog.summary,
          prog.target_group,
          prog.delivery_mode,
          JSON.stringify(prog.highlights),
          prog.is_published,
          prog.sort_order,
        ]
      );
    }

    // 3. Seed Announcements if empty
    const [[{ count: announcementCount }]] = await bootstrapConn.query(
      'SELECT COUNT(*) AS count FROM announcements'
    );
    if (announcementCount === 0) {
      for (const item of announcementsSeed) {
        await bootstrapConn.query(
          `INSERT INTO announcements (title, message, badge_text, is_active)
           VALUES (?, ?, ?, ?)`,
          [item.title, item.message, item.badge_text, item.is_active]
        );
      }
    }

    // 4. Seed Gallery Items if empty
    const [[{ count: galleryCount }]] = await bootstrapConn.query(
      'SELECT COUNT(*) AS count FROM gallery_items'
    );
    if (galleryCount === 0) {
      for (const item of gallerySeed) {
        await bootstrapConn.query(
          `INSERT INTO gallery_items (title, category, image_url, caption)
           VALUES (?, ?, ?, ?)`,
          [item.title, item.category, item.image_url, item.caption]
        );
      }
    }

    // 5. Seed Sample Enquiries if empty
    const [[{ count: enquiryCount }]] = await bootstrapConn.query(
      'SELECT COUNT(*) AS count FROM enquiries'
    );
    if (enquiryCount === 0) {
      for (const item of enquiriesSeed) {
        await bootstrapConn.query(
          `INSERT INTO enquiries (
            enquiry_type, name, phone, email, city, school_name,
            coordinator_name, interested_programme, preferred_mode, message, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            item.enquiry_type,
            item.name,
            item.phone,
            item.email,
            item.city,
            item.school_name,
            item.coordinator_name,
            item.interested_programme,
            item.preferred_mode,
            item.message,
            item.status,
          ]
        );
      }
    }

    // Ensure uploads directories exist
    const seedDir = path.resolve(__dirname, '../../uploads/seed');
    fs.mkdirSync(seedDir, { recursive: true });

    console.log('Winsteps Academy MySQL database initialized & seeded successfully.');
    console.log(`Admin login -> Email: ${env.adminSeed.email} | Password: ${env.adminSeed.password}`);
  } finally {
    await bootstrapConn.end();
  }
}

if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Failed to seed Winsteps Academy database:', err.message);
      process.exit(1);
    });
}

module.exports = { seedDatabase };
