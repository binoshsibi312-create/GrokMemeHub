# 🗄️ DATABASE SETUP GUIDE

## Problem You're Facing
Your frontend shows **500 Internal Server Error** when trying to load memes and register users because the database tables don't exist yet.

## Solution: Import Database Schema

### Step 1: Access MySQL Command Line

**Option A: Using MySQL Command Line (Recommended)**

```powershell
# Open Command Prompt or PowerShell and type:
mysql -h shuttle.proxy.rlwy.net -u root -p

# When prompted, enter password:
VvciPhXRuzNxhKtmsgZBDHoGplCoLAcl
```

**Option B: Using MySQL Workbench**
1. Create new connection to `shuttle.proxy.rlwy.net:39489`
2. Username: `root`
3. Password: `VvciPhXRuzNxhKtmsgZBDHoGplCoLAcl`

---

### Step 2: Create Database and Tables

**Copy and paste this entire SQL script:**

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
  reaction_type VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_reaction (meme_id, user_id),
  FOREIGN KEY (meme_id) REFERENCES memes(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_meme_id (meme_id),
  INDEX idx_user_id (user_id),
  INDEX idx_reaction_type (reaction_type)
);

-- Insert sample memes
INSERT INTO users (username, email, password) VALUES 
('admin', 'admin@grokmemehub.com', '$2b$10$dXJ3SW6G7P50eS3xESutCuYDgx5wV0DpprDnztsbWHxTYFA36FOmy');

INSERT INTO memes (title, caption, image_url, category, uploader_id) VALUES
('Grok Thinking', 'When you finally understand the joke', 'https://images.unsplash.com/photo-1579546069798-f0e9d7cf0f6f?w=500', 'Grok', 1),
('AI Brain Power', 'Processing your funny thoughts', 'https://images.unsplash.com/photo-1677442d019cecf4d4716ce387e6b0641?w=500', 'AI', 1),
('The Future', 'Where memes meet intelligence', 'https://images.unsplash.com/photo-1655635643916-f3acdc0df72b?w=500', 'Futuristic', 1),
('XAI Magic', 'Explaining the unexplainable', 'https://images.unsplash.com/photo-1717501218541-f3b92b6cd3af?w=500', 'xAI', 1),
('Code Humor', 'When your code finally works', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500', 'AI', 1),
('Digital Vibes', 'Living in the digital dimension', 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500', 'Futuristic', 1),
('Grok Vibes', 'Understanding the cosmos one meme at a time', 'https://images.unsplash.com/photo-1677442d019cecf4d4716ce387e6b0641?w=500', 'Grok', 1),
('Tech Humor', 'Building the future with laughs', 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?w=500', 'AI', 1);
```

---

### Step 3: Verify Database Created

```sql
-- Run this to check if everything is set up:
USE grokmemehub_db;
SHOW TABLES;
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM memes;
```

You should see:
- ✅ 3 tables: `users`, `memes`, `reactions`
- ✅ 1 user (admin account)
- ✅ 8 sample memes

---

## Your Connection Details (Reference)

```
Host: shuttle.proxy.rlwy.net
Port: 39489
Database: grokmemehub_db
Username: root
Password: VvciPhXRuzNxhKtmsgZBDHoGplCoLAcl
```

---

## After Database Setup

1. **Restart your backend server** (press Ctrl+C and run `npm run dev` again)
2. **Refresh your React frontend** (localhost:3000)
3. Try to:
   - ✅ Register a new account
   - ✅ See the 8 sample memes load
   - ✅ Upload a new meme
   - ✅ Add reactions

---

## Troubleshooting

### Error: "Access denied for user 'root'"
- Wrong password - check Railway credentials again
- Make sure you copied the password exactly (case-sensitive)

### Error: "Can't connect to MySQL server"
- Check you're using correct host: `shuttle.proxy.rlwy.net`
- Check port: `39489`
- Make sure WiFi allows remote database connections

### Still getting 500 error after setup?
1. Check backend console for error message
2. Verify database name is exactly: `grokmemehub_db`
3. Make sure `.env` file has correct DB_NAME

---

## Default Admin Account

After running the SQL script above, you can login with:
- **Email**: `admin@grokmemehub.com`
- **Password**: `admin` (hashed)

**⚠️ Change this in production!**

---

## Next Steps

Once database is setup:
1. ✅ Backend can connect to Railway DB
2. ✅ Frontend can register/login
3. ✅ Memes will load and display
4. ✅ Full app functionality works

**Let me know when you've imported the database!** 🚀
