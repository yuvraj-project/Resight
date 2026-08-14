/**
 * One-time PostgreSQL schema migration for Resight.
 *
 * Usage:
 *   DATABASE_URL=postgresql://... node lib/db-migrate.js
 *
 * This script creates the bookings and enquiries tables on the
 * target PostgreSQL database if they do not already exist.
 *
 * Run this ONCE against your Neon database before deploying to Vercel.
 * It is NOT executed during Vercel builds.
 */

require('dotenv').config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('❌ DATABASE_URL environment variable is not set.');
  console.error('   Set it in .env or pass it inline:');
  console.error('   DATABASE_URL=postgresql://... node lib/db-migrate.js');
  process.exit(1);
}

const { neon } = require('@neondatabase/serverless');
const sql = neon(DATABASE_URL);

async function migrate() {
  console.log('🔄 Running PostgreSQL schema migration...\n');

  await sql`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `;
  console.log('✅ Table "bookings" ready.');

  await sql`
    CREATE TABLE IF NOT EXISTS enquiries (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      contact TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `;
  console.log('✅ Table "enquiries" ready.');

  console.log('\n🎉 Migration complete. PostgreSQL is ready for production.');
}

migrate().catch((err) => {
  console.error('❌ Migration failed:', err.message);
  process.exit(1);
});
