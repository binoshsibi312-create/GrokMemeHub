const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

async function run() {
  const sqlFile = path.resolve(__dirname, '..', 'database.sql');
  if (!fs.existsSync(sqlFile)) {
    console.error('SQL file not found:', sqlFile);
    process.exit(1);
  }

  const sql = fs.readFileSync(sqlFile, 'utf8');

  // Split statements by semicolon followed by newline to avoid accidental splits
  const statements = sql
    .split(/;\s*\n/)
    .map(s => s.trim())
    .filter(s => s.length > 0);

  const connectionConfig = {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true,
    connectTimeout: 30000,
    enableKeepAlive: true,
  };

  console.log('Connecting to:', connectionConfig.host + (connectionConfig.port ? ':' + connectionConfig.port : ''));

  let connection;
  try {
    connection = await mysql.createConnection(connectionConfig);
    console.log('Connected. Running SQL statements...');

    for (const stmt of statements) {
      try {
        await connection.query(stmt);
      } catch (err) {
        console.error('Statement failed:', stmt.slice(0, 120).replace(/\n/g, ' '), '\nError:', err.message);
        // continue on errors to allow CREATE IF NOT EXISTS semantics
      }
    }

    console.log('SQL import complete.');
  } catch (err) {
    console.error('Connection or execution error:', err.message);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

run();
