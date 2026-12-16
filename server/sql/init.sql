-- ============================================================================
-- Winsteps Academy — MySQL Database Schema & Initial Seed Script
-- An Initiative of RK Infowork Solutions | Learn Today. Lead Tomorrow.
-- ============================================================================

CREATE DATABASE IF NOT EXISTS winsteps_academy
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE winsteps_academy;

-- 1. Users (Admin / future-ready role support)
CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'staff') NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Programmes across 5 core verticals
CREATE TABLE IF NOT EXISTS programmes (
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
) ENGINE=InnoDB;

-- 3. Announcements & Upcoming Batches
CREATE TABLE IF NOT EXISTS announcements (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  badge_text VARCHAR(80) NOT NULL DEFAULT 'Admissions Open',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. Gallery Items (School Drives, Workshops, Counselling, Seminars, Student Activity)
CREATE TABLE IF NOT EXISTS gallery_items (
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
) ENGINE=InnoDB;

-- 5. Enquiries (Parent, Student / Individual Learner, School)
CREATE TABLE IF NOT EXISTS enquiries (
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
) ENGINE=InnoDB;

-- Note: Run `npm run seed` inside `server/` to create the initial admin user
-- (hashed with bcrypt from ADMIN_EMAIL / ADMIN_PASSWORD in .env) and seed all
-- 5 programme verticals, announcements, gallery items, and sample enquiries idempotently.
