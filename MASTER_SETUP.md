# GrokMemeHub - Master Setup Instructions

## 📋 Complete Setup Guide with All Commands

This document contains **ALL** commands needed to get GrokMemeHub running from scratch.

---

## Step 1: Verify Prerequisites (2 minutes)

### Check Node.js Installation
```bash
node --version
# Should show v14 or higher (e.g., v18.17.0)

npm --version
# Should show version 6 or higher
```

If not installed:
- Download from https://nodejs.org/
- Choose LTS version
- Install and restart terminal

### Check MySQL Installation
```bash
mysql --version
# Should show MySQL version 5.7 or higher
```

If not installed:
- Download from https://www.mysql.com/downloads/
- Install MySQL Server
- Note your root password

### Verify Git Installation
```bash
git --version
# Should show version 2.0 or higher
```

If not installed:
- Download from https://git-scm.com/
- Install and restart terminal

---

## Step 2: Setup Database (3 minutes)

### Open MySQL Command Line
```bash
mysql -u root -p
# Enter your MySQL root password
```

### Create and Import Database Schema

**Option A: Using File Import**
```bash
source C:/Users/Hp/Documents/2548515/grokmemehub/backend/database.sql;
```

**Option B: Copy-Paste SQL**

In MySQL CLI, paste this entire script:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS grokmemehub_db;
USE grokmemehub_db;

-- Users table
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

-- Memes table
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

-- Reactions table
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

-- Insert sample admin user
INSERT INTO users (username, email, password, location_lat, location_long) VALUES
('grok_admin', 'admin@grokmemehub.com', '$2b$10$dummy_hash_for_demo', 12.9716, 77.5946);

-- Insert sample memes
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

### Verify Database Creation
```sql
SHOW TABLES;
-- Should show: users, memes, reactions

SELECT COUNT(*) FROM memes;
-- Should show: 8

DESC users;
-- Should show user table structure
```

### Exit MySQL
```bash
exit
```

---

## Step 3: Setup Backend (3 minutes)

### Navigate to Backend Directory
```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub\backend
```

### Create Environment File
Create a file named `.env` with this content:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=grokmemehub_db
JWT_SECRET=your_super_secret_key_change_in_production_12345
PORT=5000
NODE_ENV=development
```

**Replace:**
- `your_mysql_password_here` with your MySQL root password
- `your_super_secret_key_change_in_production_12345` with a strong secret

### Install Dependencies
```bash
npm install
```

This installs:
- express (web framework)
- mysql2 (database driver)
- bcrypt (password hashing)
- jsonwebtoken (JWT)
- cors (cross-origin)
- dotenv (environment)
- multer (file uploads)

### Start Backend Server
```bash
npm run dev
```

**Expected Output:**
```
Server is running on http://localhost:5000
Available endpoints:
POST   /api/auth/register
POST   /api/auth/login
...
```

**Server is now running!** Keep this terminal open.

---

## Step 4: Setup Frontend (3 minutes)

### Open New Terminal Window

Open a **new** PowerShell/terminal window.

### Navigate to Frontend Directory
```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub\frontend
```

### Create Environment File
Create a file named `.env` with this content:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Install Dependencies
```bash
npm install
```

This installs:
- react (UI library)
- react-router-dom (routing)
- axios (HTTP client)
- tailwindcss (CSS framework)
- And other dependencies

**This may take 2-3 minutes**

### Start Frontend Server
```bash
npm start
```

**Expected Output:**
- Browser automatically opens http://localhost:3000
- Shows GrokMemeHub homepage
- You see the meme feed with 8 sample memes

**Frontend is now running!**

---

## Step 5: Test the Application (5 minutes)

### Test Backend (in original terminal)
```bash
# Open new tab in terminal, test API
curl http://localhost:5000/api/health
```

You should get: `{"status":"Backend is running"}`

### Test Frontend Features

In browser (http://localhost:3000):

1. **Homepage**
   - [ ] See 8 sample memes
   - [ ] Click category buttons (All, AI, Grok, xAI, Futuristic)
   - [ ] See meme cards with images

2. **Reactions**
   - [ ] Click emoji reaction buttons
   - [ ] See reaction counts update

3. **Register**
   - [ ] Click "Register" button
   - [ ] Fill in username, email, password
   - [ ] Create account
   - [ ] Should redirect to login

4. **Login**
   - [ ] Use new credentials to login
   - [ ] Should redirect to home
   - [ ] Username appears in navbar

5. **Upload Meme**
   - [ ] Click "Upload Your Meme"
   - [ ] Fill in title, caption, category
   - [ ] Leave image URL empty (uses placeholder)
   - [ ] Submit
   - [ ] New meme appears in feed

6. **My Memes**
   - [ ] Click "My Memes" in navbar
   - [ ] See your uploaded memes
   - [ ] Click "Edit" to modify
   - [ ] Click "Delete" to remove

7. **Search**
   - [ ] Go to Search page
   - [ ] Enter keyword (e.g., "AI")
   - [ ] See filtered results
   - [ ] Filter by category

8. **Dark Mode**
   - [ ] Click moon icon in navbar
   - [ ] Page goes dark
   - [ ] Click sun icon to return to light mode

9. **Mobile Testing**
   - [ ] Resize browser to 375px width
   - [ ] See hamburger menu
   - [ ] Click menu to see options
   - [ ] Verify meme cards stack properly

### Test Logout
```
- [ ] Click "Logout" button
- [ ] Redirected to login
- [ ] Cannot access "My Memes" without logging in
```

---

## Step 6: Make Git Commits (5 minutes)

### Initialize Git Repository
```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub

# Initialize git (if not already done)
git init

# Configure git (one time)
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Make Commits

**Commit 1:**
```bash
git add .
git commit -m "init: Setup backend structure with Express and MySQL"
```

**Commit 2:**
```bash
git add .
git commit -m "feat: Implement JWT authentication system"
```

**Commit 3:**
```bash
git add .
git commit -m "feat: Add memes CRUD operations and search"
```

**Commit 4:**
```bash
git add .
git commit -m "feat: Implement reactions management system"
```

**Commit 5:**
```bash
git add .
git commit -m "init: Setup React frontend with Tailwind CSS"
```

**Commit 6:**
```bash
git add .
git commit -m "feat: Build responsive UI components and pages"
```

**Commit 7:**
```bash
git add .
git commit -m "feat: Add geolocation and service worker support"
```

**Commit 8:**
```bash
git add .
git commit -m "docs: Add comprehensive README and API documentation"
```

### Verify Commits
```bash
git log --oneline
# Should show all 8 commits
```

---

## Step 7: Create GitHub Repository (5 minutes)

### Create Repository on GitHub
1. Go to https://github.com/new
2. Name: `grokmemehub`
3. Description: `AI Meme Sharing Platform for CHRIST University`
4. **Uncheck** "Initialize with README" (you have one)
5. Click "Create repository"

### Push to GitHub
```bash
# Add remote
git remote add origin https://github.com/YOUR_USERNAME/grokmemehub.git

# Rename branch to main
git branch -M main

# Push all commits
git push -u origin main

# Verify on GitHub (refresh page)
```

---

## Step 8: Deploy to Production (Optional)

If you want to deploy to production, follow these steps in order:

### 8.1 Deploy Database to Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. New Project → Provision MySQL
4. Copy credentials (host, user, password)
5. In Railway MySQL console, paste the entire `database.sql` contents

### 8.2 Deploy Backend to Render

1. Go to https://render.com
2. Sign up with GitHub
3. New → Web Service
4. Connect your GitHub repository
5. Root Directory: `backend`
6. Build Command: `npm install`
7. Start Command: `node server.js`
8. Add Environment Variables:
   - `DB_HOST`: Your Railway MySQL host
   - `DB_USER`: Railway user
   - `DB_PASSWORD`: Railway password
   - `DB_NAME`: grokmemehub_db
   - `JWT_SECRET`: Generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - `NODE_ENV`: production
9. Deploy
10. Note the URL: https://your-app.onrender.com

### 8.3 Deploy Frontend to Vercel

1. Go to https://vercel.com
2. Sign up with GitHub
3. New Project → Import your repository
4. Root Directory: `frontend`
5. Framework: Create React App
6. Environment Variable:
   - `REACT_APP_API_URL`: https://your-app.onrender.com/api
7. Deploy
8. Note the URL: https://your-project.vercel.app

### 8.4 Test Production

1. Visit https://your-project.vercel.app
2. Register new account
3. Upload meme
4. Test reactions
5. All features should work!

---

## Stopping Servers

### Stop Backend
In the terminal running backend:
```bash
Press Ctrl + C
```

### Stop Frontend
In the terminal running frontend:
```bash
Press Ctrl + C
```

### Restart Servers
```bash
# Terminal 1 (Backend)
cd c:\Users\Hp\Documents\2548515\grokmemehub\backend
npm run dev

# Terminal 2 (Frontend)
cd c:\Users\Hp\Documents\2548515\grokmemehub\frontend
npm start
```

---

## Troubleshooting

### Issue: "Cannot connect to database"
```bash
# Check MySQL is running
mysql -u root -p
# If fails, restart MySQL server from Services (Windows)
```

### Issue: "Port 5000 already in use"
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in backend/.env
PORT=5001
```

### Issue: "npm: command not found"
```bash
# Node.js not installed
# Download from https://nodejs.org/
# Restart terminal after installing
```

### Issue: "React app is blank"
```bash
# Check browser console (F12)
# Verify REACT_APP_API_URL in frontend/.env
# Make sure backend is running
# Restart frontend: npm start
```

### Issue: "Service Worker error"
```bash
# This is normal, app still works
# Service worker only works on HTTPS or localhost
```

---

## Quick Reference

### Important URLs
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Backend Health: http://localhost:5000/api/health
- GitHub: https://github.com/YOUR_USERNAME/grokmemehub

### Important Files
- Backend Config: `backend/.env`
- Frontend Config: `frontend/.env`
- Database Schema: `backend/database.sql`
- Main Doc: `README.md`
- Deploy Guide: `DEPLOYMENT_GUIDE.md`
- Quick Start: `QUICK_START.md`

### Directory Structure
```
grokmemehub/
├── backend/          (Express server)
├── frontend/         (React app)
├── README.md         (Main documentation)
├── DEPLOYMENT_GUIDE.md
├── QUICK_START.md
├── COMMANDS_REFERENCE.md
└── PROJECT_SUMMARY.md
```

---

## Success Checklist

- [ ] Node.js and npm installed
- [ ] MySQL running with grokmemehub_db created
- [ ] 8 sample memes in database
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can see memes on homepage
- [ ] Can register new account
- [ ] Can login
- [ ] Can upload meme
- [ ] Can add reactions
- [ ] Can search memes
- [ ] Dark mode works
- [ ] Mobile responsive works
- [ ] 8+ git commits made
- [ ] GitHub repository created

---

## Next Steps After Setup

1. **Test Thoroughly**
   - Try all features
   - Test on mobile (resize browser)
   - Test dark mode
   - Check console for errors

2. **Make Code Changes**
   - Edit files
   - Changes auto-reload
   - Commit changes to git

3. **Deploy to Production** (Optional)
   - Follow Section 8 above
   - Share URL with friends
   - Get feedback

4. **Continue Development**
   - Add more features
   - Create more memes
   - Invite CHRIST University students

---

## Support Resources

- **Node.js Docs**: https://nodejs.org/docs/
- **Express Docs**: https://expressjs.com/
- **React Docs**: https://react.dev/
- **MySQL Docs**: https://dev.mysql.com/doc/
- **GitHub Docs**: https://docs.github.com/
- **Render Docs**: https://render.com/docs
- **Railway Docs**: https://docs.railway.app
- **Vercel Docs**: https://vercel.com/docs

---

## Need Help?

1. Check `README.md` for detailed docs
2. Check `DEPLOYMENT_GUIDE.md` for deployment help
3. Check `COMMANDS_REFERENCE.md` for command reference
4. Check browser console (F12) for error messages
5. Check terminal output for error messages

---

**You're all set! Happy meme sharing! 🎉😂🤖**
