# Winsteps Academy — Full-Stack Web Application

**An Initiative of RK Infowork Solutions**  
**Tagline:** *Learn Today. Lead Tomorrow.*  
**Direct Helpline & WhatsApp:** `9952107335`

A clean, modern, dynamic full-stack educational web application built with **React, TypeScript, Tailwind CSS** (`client/`) and **Node.js, Express, MySQL** (`server/`).

---

## Project Structure

```text
winsteps-academy/
├── server/                 # Express REST API, JWT Auth, Multer uploads, MySQL schema & seed
│   ├── sql/init.sql        # MySQL database & tables DDL
│   ├── src/
│   │   ├── app.js          # Express application
│   │   ├── server.js       # Server entrypoint
│   │   ├── config/         # Environment & MySQL connection pool
│   │   ├── db/             # Seed data & idempotent seed script
│   │   ├── middleware/     # Auth, Multer upload, Error handling
│   │   ├── routes/         # Auth, Programmes, Announcements, Gallery, Enquiries (+CSV export)
│   │   └── utils/          # Input validators & RFC-4180 CSV generator
│   ├── tests/api.test.js   # Automated API & validator test suite
│   └── uploads/seed/       # Curated initial gallery SVG illustrations
└── client/                 # React + TypeScript + Vite + Tailwind CSS frontend
    └── src/
        ├── pages/          # 5 Public pages + Admin Login & CMS Dashboard
        ├── components/     # Navbar, Footer, Floating WhatsApp, Admin managers
        ├── services/api.ts # Typed API client
        └── constants/      # Brand palette tokens, verticals, delivery modes
```

---

## Step-by-Step Local Setup

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v24)
- **MySQL** 8.0+ (running locally on `localhost:3306` or accessible via host/port)

### 2. Configure Backend & MySQL (`server/`)
1. Open `server/.env` (or copy `server/.env.example` to `server/.env`) and update your MySQL credentials:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=winsteps_academy
   JWT_SECRET=replace-with-a-strong-random-secret
   CORS_ORIGIN=http://localhost:5173
   ```
2. Install dependencies (if not already installed):
   ```powershell
   cd server
   npm install
   ```
3. **Create the MySQL database, tables & seed all 5 programme verticals:**
   - Option A (Recommended — automated via Node):
     ```powershell
     npm run seed
     ```
     This automatically creates the `winsteps_academy` database if needed, creates all 5 tables (`users`, `programmes`, `announcements`, `gallery_items`, `enquiries`), creates the Admin user, and seeds all 5 verticals, announcements, gallery items, and sample enquiries idempotently.
   - Option B (Manual SQL DDL first, then seed):
     Run `server/sql/init.sql` in MySQL Workbench or `mysql -u root -p < sql/init.sql`, then run `npm run seed` to insert the bcrypt-hashed admin user and seed data.
4. Start the Express backend:
   ```powershell
   npm run dev
   ```
   API runs at `http://localhost:5000` (health check: `GET http://localhost:5000/api/health`).

### 3. Configure & Start Frontend (`client/`)
1. Open a new terminal in `client/` and install dependencies (if not already installed):
   ```powershell
   cd client
   npm install
   ```
2. Start the Vite dev server (proxies `/api` and `/uploads` to `http://localhost:5000`):
   ```powershell
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

---

## Default Admin CMS Credentials

Visit `http://localhost:5173/admin` (or `http://localhost:5173/admin/login`) and sign in with the credentials configured in `server/.env`:
- **Email:** `admin@winstepsacademy.in`
- **Password:** `Winsteps@2026`

*(Update `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `server/.env` and re-run `npm run seed` or change before deploying to production.)*

---

## Verification Commands

- **Backend tests:**
  ```powershell
  cd server
  npm test
  ```
- **Frontend TypeScript check & production build:**
  ```powershell
  cd client
  npm run build
  ```
