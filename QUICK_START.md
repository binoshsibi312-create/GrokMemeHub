# GrokMemeHub - Quick Start Guide

Get GrokMemeHub running locally in 10 minutes!

## Prerequisites

- Node.js installed (https://nodejs.org/)
- MySQL Server running (https://www.mysql.com/downloads/)
- Git installed

## 5-Minute Setup

### 1. Setup Database (2 minutes)

Open MySQL:
```bash
mysql -u root -p
```

Paste this:
```sql
CREATE DATABASE IF NOT EXISTS grokmemehub_db;
USE grokmemehub_db;

CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  location_lat DECIMAL(10, 8) DEFAULT NULL,
  location_long DECIMAL(11, 8) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_email (email)
);

CREATE TABLE IF NOT EXISTS memes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  caption VARCHAR(140) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  category VARCHAR(50) NOT NULL,
  uploader_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploader_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_title (title),
  INDEX idx_category (category),
  INDEX idx_uploader_id (uploader_id),
  INDEX idx_created_at (created_at)
);

CREATE TABLE IF NOT EXISTS reactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  meme_id INT NOT NULL,
  user_id INT NOT NULL,
  reaction_type VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (meme_id) REFERENCES memes(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_reaction (meme_id, user_id),
  INDEX idx_meme_id (meme_id),
  INDEX idx_user_id (user_id)
);

INSERT INTO users (username, email, password, location_lat, location_long) VALUES
('grok_admin', 'admin@grokmemehub.com', '$2b$10$dummy_hash_for_demo', 12.9716, 77.5946);

INSERT INTO memes (title, caption, image_url, category, uploader_id) VALUES
('Grok Solves World Hunger', 'Grok: "I analyzed global supply chains... let me just make one joke instead."', 'https://via.placeholder.com/400x300?text=Grok+Hunger', 'Grok', 1),
('AI vs Reality', 'My neural network vs. my ability to remember why I opened a folder', 'https://via.placeholder.com/400x300?text=AI+Reality', 'AI', 1),
('Machine Learning Mood', 'When your model has 95% accuracy but still fails on the test set', 'https://via.placeholder.com/400x300?text=ML+Mood', 'AI', 1),
('Grok Debugging Code', 'Grok: "Found the bug!" Also Grok: "It was the semicolon"', 'https://via.placeholder.com/400x300?text=Grok+Debug', 'Grok', 1),
('xAI Philosophy', 'Ground truth is just a suggestion if you have enough compute', 'https://via.placeholder.com/400x300?text=xAI+Phil', 'xAI', 1),
('Futuristic Coding', 'Year 2040: AI codes, humans get coffee. Both feel confused.', 'https://via.placeholder.com/400x300?text=Future+Code', 'Futuristic', 1),
('AI Meme Economics', 'Memes: The only asset class that gains value through suffering', 'https://via.placeholder.com/400x300?text=Meme+Economics', 'AI', 1),
('Grok Comedy Gold', 'Why did the AI go to comedy school? To increase its training data!', 'https://via.placeholder.com/400x300?text=Grok+Comedy', 'Grok', 1);
```

Exit MySQL:
```bash
exit
```

### 2. Start Backend (2 minutes)

```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub\backend

# Create .env file
echo DB_HOST=localhost > .env
echo DB_USER=root >> .env
echo DB_PASSWORD=your_password >> .env
echo DB_NAME=grokmemehub_db >> .env
echo JWT_SECRET=super_secret_key_12345 >> .env
echo PORT=5000 >> .env
echo NODE_ENV=development >> .env

# Install and run
npm install
npm run dev
```

You should see:
```
Server is running on http://localhost:5000
```

### 3. Start Frontend (1 minute)

Open new terminal:
```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub\frontend

# Create .env
echo REACT_APP_API_URL=http://localhost:5000/api > .env

# Install and run
npm install
npm start
```

Browser opens automatically to http://localhost:3000

## You're Done! 🎉

### What to try:

1. **Register**: Click "Register" button
2. **Create Account**: Fill form and submit
3. **Login**: Use credentials to login
4. **Upload Meme**: Click "Upload Your Meme"
5. **Browse**: See sample memes on home
6. **React**: Click emoji reactions
7. **Search**: Use search page to find memes
8. **Dark Mode**: Toggle moon icon
9. **Mobile**: Resize browser to test responsive design

## Common Issues

### "Cannot connect to MySQL"
```bash
# Check MySQL is running
mysql -u root -p
# If this fails, start MySQL server
```

### "PORT 5000 already in use"
```bash
# Kill process on port 5000 or use different port
# Edit backend/.env and change PORT=5001
```

### "Cannot find module"
```bash
# In backend folder
rm -rf node_modules
npm install

# In frontend folder
rm -rf node_modules
npm install
```

### "Blank frontend page"
1. Check browser console (F12)
2. Make sure backend is running
3. Check REACT_APP_API_URL in frontend/.env

## File Locations

- **Backend**: `c:\Users\Hp\Documents\2548515\grokmemehub\backend`
- **Frontend**: `c:\Users\Hp\Documents\2548515\grokmemehub\frontend`
- **Database SQL**: `backend\database.sql`
- **Docs**: `README.md` and `DEPLOYMENT_GUIDE.md`

## Useful Commands

```bash
# Stop server: Press Ctrl+C in terminal

# Fresh start (clear everything):
# 1. Stop both servers
# 2. Delete node_modules in both folders
# 3. npm install in both
# 4. Restart servers

# Reset database:
mysql -u root -p grokmemehub_db < backend/database.sql
```

## Next Steps

1. **For deployment**: Read `DEPLOYMENT_GUIDE.md`
2. **For API details**: Read `README.md`
3. **For code changes**: Edit files and refresh browser
4. **For git commits**: See commit instructions in `DEPLOYMENT_GUIDE.md`

---

**Ready to start meme-sharing?** 😂🤖

Open http://localhost:3000 and create your first meme!
