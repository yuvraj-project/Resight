/**
 * Database Abstraction Layer — Environment-Aware Dual Adapter
 *
 * LOCAL DEVELOPMENT (no DATABASE_URL):
 *   → Uses better-sqlite3 with data/resight.db
 *
 * PRODUCTION / VERCEL (DATABASE_URL set):
 *   → Uses @neondatabase/serverless with PostgreSQL
 *
 * IMPORTANT: better-sqlite3 is NEVER imported when DATABASE_URL is present.
 * This prevents ERR_DLOPEN_FAILED / invalid ELF header on Vercel (Linux).
 *
 * Exported interface (unchanged):
 *   addBooking(data)   → Promise<object>
 *   addEnquiry(data)   → Promise<object>
 *   getBookings()      → Promise<Array>
 *   getEnquiries()     → Promise<Array>
 */

if (process.env.DATABASE_URL) {
  // ═══════════════════════════════════════════════════
  // PRODUCTION: PostgreSQL via @neondatabase/serverless
  // ═══════════════════════════════════════════════════

  const { neon } = require('@neondatabase/serverless');
  const sql = neon(process.env.DATABASE_URL);

  module.exports = {
    addBooking: async (data) => {
      const result = await sql`
        INSERT INTO bookings (name, phone, date, time)
        VALUES (${data.name}, ${data.phone}, ${data.date}, ${data.time})
        RETURNING id
      `;
      return { changes: 1, lastInsertRowid: result[0]?.id };
    },

    addEnquiry: async (data) => {
      const result = await sql`
        INSERT INTO enquiries (name, contact, message)
        VALUES (${data.name}, ${data.contact}, ${data.message})
        RETURNING id
      `;
      return { changes: 1, lastInsertRowid: result[0]?.id };
    },

    getBookings: async () => {
      const rows = await sql`SELECT * FROM bookings ORDER BY created_at DESC`;
      return rows;
    },

    getEnquiries: async () => {
      const rows = await sql`SELECT * FROM enquiries ORDER BY created_at DESC`;
      return rows;
    }
  };

  console.log('📦 Database: PostgreSQL (Neon Serverless)');

} else {
  // ═══════════════════════════════════════════════════
  // LOCAL DEVELOPMENT: SQLite via better-sqlite3
  // ═══════════════════════════════════════════════════

  const Database = require('better-sqlite3');
  const path = require('path');
  const fs = require('fs');

  const dataDir = path.join(__dirname, '../data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const db = new Database(path.join(dataDir, 'resight.db'));

  // Initialize tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      contact TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  module.exports = {
    addBooking: async (data) => {
      const stmt = db.prepare('INSERT INTO bookings (name, phone, date, time) VALUES (?, ?, ?, ?)');
      return stmt.run(data.name, data.phone, data.date, data.time);
    },

    addEnquiry: async (data) => {
      const stmt = db.prepare('INSERT INTO enquiries (name, contact, message) VALUES (?, ?, ?)');
      return stmt.run(data.name, data.contact, data.message);
    },

    getBookings: async () => {
      return db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all();
    },

    getEnquiries: async () => {
      return db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC').all();
    }
  };

  console.log('📦 Database: SQLite (local development)');
}
