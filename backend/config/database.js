const path = require('path');
require('dotenv').config();

// Decide between MySQL (production) and SQLite (local/dev)
const useMySQL = !!(process.env.DATABASE_URL || process.env.USE_MYSQL === 'true');

if (useMySQL) {
  const mysql = require('mysql2/promise');
  const config = {};

  // If DATABASE_URL is provided, use it; otherwise use individual env vars
  if (process.env.DATABASE_URL) {
    config.uri = process.env.DATABASE_URL;
  } else {
    config.host = process.env.DB_HOST;
    config.user = process.env.DB_USER;
    config.password = process.env.DB_PASS;
    config.database = process.env.DB_NAME;
    config.port = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306;
  }

  const pool = mysql.createPool({
    uri: config.uri,
    host: config.host,
    user: config.user,
    password: config.password,
    database: config.database,
    port: config.port,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  console.log('✓ Using MySQL pool for database connections');

  // Export a small wrapper that exposes getConnection() returning a connection
  module.exports = {
    getConnection: async () => {
      const conn = await pool.getConnection();
      return conn;
    },
  };

} else {
  // Fallback: SQLite for local development
  const sqlite3 = require('sqlite3').verbose();
  const dbPath = path.resolve(__dirname, '..', 'grokmemehub.db');

  let db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Error opening database:', err.message);
    } else {
      console.log('✓ Connected to SQLite database');
    }
  });

  // Wrap SQLite to mimic mysql2/promise API used in routes
  const pool = {
    getConnection: async () => {
      return {
        query: (sql, params = []) => {
          return new Promise((resolve, reject) => {
            const normalized = sql.trim().toUpperCase();
            if (normalized.startsWith('SELECT')) {
              db.all(sql, params, (err, rows) => {
                if (err) reject(err);
                else resolve([rows || []]);
              });
            } else {
              db.run(sql, params, function(err) {
                if (err) reject(err);
                else resolve([{ insertId: this.lastID, lastID: this.lastID, changes: this.changes }]);
              });
            }
          });
        },
        release: () => {}
      };
    }
  };

  module.exports = pool;
}
