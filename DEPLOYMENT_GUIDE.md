# GrokMemeHub - Complete Deployment Guide

## Overview
This guide walks you through deploying GrokMemeHub on:
- **Database**: Railway (MySQL)
- **Backend**: Render (Node.js/Express)
- **Frontend**: Vercel (React)

---

## Phase 1: LOCAL DEVELOPMENT

### Step 1.1: Clone and Setup Backend

```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub\backend
npm install
```

### Step 1.2: Setup Local MySQL Database

Open MySQL Command Prompt or MySQL Workbench:

```bash
mysql -u root -p
# Enter your password

# Then run:
source C:/Users/Hp/Documents/2548515/grokmemehub/backend/database.sql;
```

Or in MySQL Workbench:
1. File → Open SQL Script
2. Select `database.sql`
3. Execute

Verify tables created:
```sql
USE grokmemehub_db;
SHOW TABLES;
DESC users;
DESC memes;
DESC reactions;
```

### Step 1.3: Configure Backend Environment

```bash
cd backend
```

Create `.env` file (copy from `.env.example`):
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_local_password
DB_NAME=grokmemehub_db
JWT_SECRET=your_local_secret_key_12345
PORT=5000
NODE_ENV=development
```

### Step 1.4: Start Backend Server

```bash
# In backend directory
npm run dev
```

Expected output:
```
Server is running on http://localhost:5000
Available endpoints:
POST   /api/auth/register
POST   /api/auth/login
...
```

### Step 1.5: Setup and Start Frontend

In a new terminal:
```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub\frontend
npm install
```

Create `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start development server:
```bash
npm start
```

Expected: Browser opens http://localhost:3000

### Step 1.6: Test Application Locally

1. Go to http://localhost:3000
2. Click "Register" and create account
3. Try "Upload Meme" button
4. Test search and filters
5. Test dark mode toggle
6. Test reactions on memes

---

## Phase 2: PREPARE FOR DEPLOYMENT

### Step 2.1: Create Git Repository

```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub

# Initialize git
git init

# Create initial commit
git add .
git commit -m "init: Setup backend structure with Express and MySQL"

# Add second commit
git add .
git commit -m "feat: Implement JWT authentication system"

# Continue with more meaningful commits:
# - feat: Add memes CRUD operations and search
# - feat: Implement reactions management system
# - init: Setup React frontend with Tailwind CSS
# - feat: Build responsive UI components and pages
# - feat: Add geolocation and service worker support
# - docs: Add comprehensive README and API documentation
```

Verify commits:
```bash
git log --oneline
```

You should see 6+ commits.

### Step 2.2: Push to GitHub

1. Go to https://github.com/new
2. Create repository `grokmemehub`
3. Don't initialize with README (you have one)
4. In terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/grokmemehub.git
git branch -M main
git push -u origin main
```

Verify on GitHub that all files are uploaded.

### Step 2.3: Prepare Environment Files

Ensure these files are correct:

**backend/.env.example**
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=grokmemehub_db
JWT_SECRET=your_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

**frontend/.env.example**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 2.4: Update CORS in Backend

Edit `backend/server.js` to allow Vercel domain:

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-vercel-domain.vercel.app']
    : 'http://localhost:3000',
  credentials: true
}));
```

---

## Phase 3: DEPLOY DATABASE TO RAILWAY

### Step 3.1: Create Railway Account

1. Go to https://railway.app
2. Sign up with GitHub (recommended)
3. Grant necessary permissions

### Step 3.2: Create MySQL Database

1. Click "New Project"
2. Select "Provision MySQL"
3. Wait for database to be created

### Step 3.3: Get Database Credentials

Click on the MySQL instance:
- Copy **Host**
- Copy **Port** (usually 3306)
- Copy **Database**
- Copy **User**
- Copy **Password**

Save these - you'll need them soon.

### Step 3.4: Import Database Schema

In Railway MySQL console:

```sql
-- Paste entire contents of database.sql here
-- Or use the SQL file import option
```

Alternative - Use MySQL Client:
```bash
mysql -h [RAILWAY_HOST] -u [USER] -p[PASSWORD] [DATABASE_NAME] < database.sql
```

Verify:
```sql
USE grokmemehub_db;
SHOW TABLES;
SELECT COUNT(*) FROM memes;  -- Should be 8
```

---

## Phase 4: DEPLOY BACKEND TO RENDER

### Step 4.1: Create Render Account

1. Go to https://render.com
2. Sign up with GitHub
3. Grant permissions

### Step 4.2: Create Web Service

1. Dashboard → "New +" → "Web Service"
2. Connect your GitHub repository
3. Select `grokmemehub` repo

### Step 4.3: Configure Build Settings

Set these values:

| Field | Value |
|-------|-------|
| Name | `grokmemehub-api` |
| Environment | Node |
| Build Command | `npm install` |
| Start Command | `node server.js` |
| Root Directory | `backend` |

### Step 4.4: Add Environment Variables

Click "Advanced" → "Add Environment Variable" for each:

```
DB_HOST = [RAILWAY_HOST]
DB_USER = [RAILWAY_USER]
DB_PASSWORD = [RAILWAY_PASSWORD]
DB_NAME = grokmemehub_db
JWT_SECRET = [GENERATE_STRONG_SECRET]
NODE_ENV = production
PORT = 3000
```

**To generate JWT_SECRET**, run in terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 4.5: Deploy

Click "Create Web Service"

Wait for deployment (3-5 minutes). You'll see:
```
Your service is live at: https://your-app.onrender.com
```

**Save this URL** - you need it for frontend.

### Step 4.6: Verify Backend

Test in browser or curl:

```bash
curl https://your-app.onrender.com/api/health
```

Expected response:
```json
{"status":"Backend is running"}
```

---

## Phase 5: DEPLOY FRONTEND TO VERCEL

### Step 5.1: Create Vercel Account

1. Go to https://vercel.com
2. Sign up with GitHub
3. Grant permissions

### Step 5.2: Import Project

1. Dashboard → "Add New..." → "Project"
2. Select `grokmemehub` repository
3. Click "Import"

### Step 5.3: Configure Build Settings

1. **Framework Preset**: Select "Create React App"
2. **Root Directory**: Click "Edit" → Select `frontend`
3. **Build Command**: `npm run build`
4. **Output Directory**: `build`

### Step 5.4: Add Environment Variables

Click "Environment Variables" → "Add"

```
REACT_APP_API_URL = https://your-app.onrender.com/api
```

(Replace with your actual Render URL from Phase 4)

### Step 5.5: Deploy

Click "Deploy"

Wait for deployment (2-3 minutes).

You'll see:
```
Deployment complete!
https://your-project.vercel.app
```

**This is your live frontend URL!**

### Step 5.6: Verify Frontend

1. Open https://your-project.vercel.app
2. Should see GrokMemeHub homepage
3. Try registering a new account
4. Test uploading a meme
5. Test reactions

---

## Phase 6: POST-DEPLOYMENT

### Step 6.1: Configure CORS on Backend

Update `backend/server.js`:

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:3000',  // Local dev
    'https://your-project.vercel.app'  // Production
  ],
  credentials: true
}));
```

Commit and push:
```bash
git add server.js
git commit -m "fix: Update CORS for production domain"
git push origin main
```

Render will auto-redeploy.

### Step 6.2: Update Frontend Environment

If API URL isn't working, update it:

1. In Vercel dashboard
2. Project Settings → Environment Variables
3. Edit `REACT_APP_API_URL`
4. Redeploy with "Redeploy" button

### Step 6.3: Test Full Workflow

On production:
1. Register new user
2. Allow geolocation access
3. Upload a meme with image URL
4. Add reactions
5. Search memes
6. Toggle dark mode
7. Test on mobile

### Step 6.4: Enable Custom Domain (Optional)

**For Vercel:**
1. Domains → Add → Enter your domain
2. Follow DNS instructions
3. Wait for verification (can take 24-48 hours)

**For Render:**
1. Settings → Custom Domain
2. Add your domain
3. Update DNS records

---

## Quick Reference URLs

After successful deployment, you'll have:

- **Frontend**: https://your-project.vercel.app
- **Backend API**: https://your-app.onrender.com/api
- **Database**: Accessible from Render backend only

---

## Troubleshooting Deployment

### Backend won't start on Render

Check logs:
1. Render Dashboard → Service
2. Logs tab
3. Look for error messages

Common issues:
```
Error: Connect to database failed
→ Check DB_HOST, DB_USER, DB_PASSWORD are correct

Error: Port already in use
→ Remove explicit PORT=5000, let Render assign it

Error: Module not found
→ Ensure database.sql was imported
```

### Frontend shows blank page

1. Check browser console (F12)
2. Check if API URL is correct in .env
3. Verify backend is running: curl the API URL
4. Redeploy frontend

### API calls fail with CORS error

1. Update CORS in `backend/server.js`
2. Ensure frontend URL is in allowed origins
3. Commit → Push → Render auto-redeploys

### Memes not loading

1. Check if database tables exist:
   ```sql
   SELECT * FROM memes LIMIT 1;
   ```
2. Verify 8 sample memes were inserted
3. Check API response: `curl https://api-url/api/memes`

---

## Performance Tips

1. **Database**: Add indexes (already done in schema)
2. **Frontend**: Lazy load images
3. **Backend**: Use connection pooling (already configured)
4. **API**: Limit queries to 10 results per page

---

## Monitoring

### Check Render Logs
```bash
# In Render dashboard → Logs tab
# Watch for errors in real-time
```

### Check Vercel Logs
```bash
# In Vercel dashboard → Functions/Analytics
# Monitor API calls
```

### Monitor Database
```bash
# In Railway → MySQL instance
# Check connection count
# Monitor query performance
```

---

## Update Code After Deployment

To make changes:

```bash
# 1. Make changes locally
# 2. Test locally (npm run dev & npm start)
# 3. Commit changes
git add .
git commit -m "fix: describe what you changed"

# 4. Push to GitHub
git push origin main

# 5. Services auto-update
# Render: Watches main branch, auto-deploys
# Vercel: Watches main branch, auto-deploys
```

---

## Scaling Considerations

As user base grows:

1. **Database**: Railway auto-scales, upgrade plan if needed
2. **Backend**: Render auto-scales, monitor CPU/memory
3. **Frontend**: Vercel handles scaling automatically
4. **CDN**: Both services include CDN for fast delivery

---

## Security Checklist

- [ ] JWT_SECRET is strong and unique
- [ ] Passwords hashed with bcrypt
- [ ] CORS configured properly
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (parameterized queries)
- [ ] No sensitive data in logs
- [ ] HTTPS enabled (automatic)
- [ ] Environment variables not in code

---

## Final Verification

After deployment, test these endpoints:

```bash
# Health check
curl https://your-app.onrender.com/api/health

# Get all memes
curl https://your-app.onrender.com/api/memes

# Register (POST)
curl -X POST https://your-app.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username":"testuser",
    "email":"test@example.com",
    "password":"password123",
    "confirmPassword":"password123"
  }'

# Login
curl -X POST https://your-app.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"password123"
  }'
```

---

## Support & Resources

- **Render Docs**: https://render.com/docs
- **Railway Docs**: https://docs.railway.app
- **Vercel Docs**: https://vercel.com/docs
- **Express.js Docs**: https://expressjs.com
- **React Docs**: https://react.dev

---

**Deployment Complete!** 🎉

Your GrokMemeHub is now live and ready for CHRIST University students to share AI memes!
