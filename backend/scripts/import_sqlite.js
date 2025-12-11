const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

// Use SQLite instead of remote MySQL to avoid network timeout issues
const dbPath = path.resolve(__dirname, '..', 'grokmemehub.db');

// Remove existing DB if it exists
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
  console.log('Cleaned old database file.');
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    process.exit(1);
  }
  console.log('Created SQLite database at:', dbPath);
});

db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      location_lat REAL,
      location_long REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) console.error('Error creating users table:', err.message);
    else console.log('✓ Created users table');
  });

  // Memes table
  db.run(`
    CREATE TABLE IF NOT EXISTS memes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      caption TEXT NOT NULL,
      image_url TEXT NOT NULL,
      category TEXT NOT NULL,
      uploader_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (uploader_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) console.error('Error creating memes table:', err.message);
    else console.log('✓ Created memes table');
  });

  // Reactions table
  db.run(`
    CREATE TABLE IF NOT EXISTS reactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      meme_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      reaction_type TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(meme_id, user_id),
      FOREIGN KEY (meme_id) REFERENCES memes(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) console.error('Error creating reactions table:', err.message);
    else console.log('✓ Created reactions table');
  });

  // Insert sample user
  db.run(`
    INSERT INTO users (username, email, password, location_lat, location_long) VALUES
    (?, ?, ?, ?, ?)
  `, ['grok_admin', 'admin@grokmemehub.com', '$2b$10$dummy_hash_for_demo', 12.9716, 77.5946],
  (err) => {
    if (err) console.error('Error inserting user:', err.message);
    else console.log('✓ Inserted admin user');
  });

  // Insert sample memes
  const memes = [
    ['Grok Solves World Hunger', 'Grok: "I analyzed global supply chains... let me just make one joke instead."', 'https://via.placeholder.com/400x300?text=Grok+Hunger', 'Grok', 1],
    ['AI vs Reality', 'My neural network vs. my ability to remember why I opened a folder', 'https://via.placeholder.com/400x300?text=AI+Reality', 'AI', 1],
    ['Machine Learning Mood', 'When your model has 95% accuracy but still fails on the test set', 'https://via.placeholder.com/400x300?text=ML+Mood', 'AI', 1],
    ['Grok Debugging Code', 'Grok: "Found the bug!" Also Grok: "It was the semicolon"', 'https://via.placeholder.com/400x300?text=Grok+Debug', 'Grok', 1],
    ['xAI Philosophy', 'Ground truth is just a suggestion if you have enough compute', 'https://via.placeholder.com/400x300?text=xAI+Phil', 'xAI', 1],
    ['Futuristic Coding', 'Year 2040: AI codes, humans get coffee. Both feel confused.', 'https://via.placeholder.com/400x300?text=Future+Code', 'Futuristic', 1],
    ['AI Meme Economics', 'Memes: The only asset class that gains value through suffering', 'https://via.placeholder.com/400x300?text=Meme+Economics', 'AI', 1],
    ['Grok Comedy Gold', 'Why did the AI go to comedy school? To increase its training data!', 'https://via.placeholder.com/400x300?text=Grok+Comedy', 'Grok', 1],
  ];

  memes.forEach(meme => {
    db.run(`
      INSERT INTO memes (title, caption, image_url, category, uploader_id) VALUES (?, ?, ?, ?, ?)
    `, meme, (err) => {
      if (err) console.error('Error inserting meme:', err.message);
    });
  });

  console.log('✓ Inserted 8 sample memes');
});

db.serialize(() => {
  // Verify tables
  setTimeout(() => {
    db.all(`SELECT COUNT(*) as count FROM users`, (err, rows) => {
      if (!err) console.log(`Total users: ${rows[0].count}`);
    });
    db.all(`SELECT COUNT(*) as count FROM memes`, (err, rows) => {
      if (!err) console.log(`Total memes: ${rows[0].count}`);
    });
    db.all(`SELECT name FROM sqlite_master WHERE type='table'`, (err, rows) => {
      if (!err && rows.length > 0) {
        console.log('✓ Tables created:', rows.map(r => r.name).join(', '));
        console.log('\n✅ SQLite database import complete!');
        console.log('Database file:', dbPath);
      }
    });
  }, 500);
});

db.close();
