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
  addBooking: (data) => {
    const stmt = db.prepare('INSERT INTO bookings (name, phone, date, time) VALUES (?, ?, ?, ?)');
    return stmt.run(data.name, data.phone, data.date, data.time);
  },
  addEnquiry: (data) => {
    const stmt = db.prepare('INSERT INTO enquiries (name, contact, message) VALUES (?, ?, ?)');
    return stmt.run(data.name, data.contact, data.message);
  },
  getBookings: () => {
    return db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all();
  },
  getEnquiries: () => {
    return db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC').all();
  }
};
