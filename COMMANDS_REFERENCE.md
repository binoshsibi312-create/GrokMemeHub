# GrokMemeHub - Command Reference Guide

Quick access to all important commands for development and deployment.

## Local Development Commands

### Backend Setup
```bash
# Navigate to backend
cd c:\Users\Hp\Documents\2548515\grokmemehub\backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server (auto-reload)
npm run dev

# Start production server
npm start

# Install specific packages
npm install bcrypt
npm install express
```

### Frontend Setup
```bash
# Navigate to frontend
cd c:\Users\Hp\Documents\2548515\grokmemehub\frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm start

# Build for production
npm run build
```

### Database Setup
```bash
# Connect to MySQL
mysql -u root -p

# Inside MySQL CLI:
# Show all databases
SHOW DATABASES;

# Use database
USE grokmemehub_db;

# Show all tables
SHOW TABLES;

# Check table structure
DESC users;
DESC memes;
DESC reactions;

# View data
SELECT * FROM memes;
SELECT COUNT(*) FROM users;

# Exit MySQL
exit
```

## Database Commands

### Import Database Schema
```bash
# From command line
mysql -u root -p grokmemehub_db < c:\path\to\database.sql

# Or manually in MySQL CLI
source C:/Users/Hp/Documents/2548515/grokmemehub/backend/database.sql;
```

### Backup Database
```bash
# Backup to file
mysqldump -u root -p grokmemehub_db > backup.sql

# Restore from file
mysql -u root -p grokmemehub_db < backup.sql
```

### Reset Database
```bash
# Drop and recreate
mysql -u root -p
DROP DATABASE grokmemehub_db;
# Then re-run database.sql
```

## Git Commands

### Initial Setup
```bash
cd c:\Users\Hp\Documents\2548515\grokmemehub

# Initialize repository
git init

# Configure user (one time)
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Making Commits
```bash
# Check status
git status

# Add specific file
git add backend/server.js

# Add all changes
git add .

# Commit with message
git commit -m "feat: Add user authentication"

# View commit history
git log
git log --oneline

# View changes
git diff
git diff --staged
```

### Push to GitHub
```bash
# Add remote (first time)
git remote add origin https://github.com/USERNAME/grokmemehub.git

# Rename branch (if needed)
git branch -M main

# Push to GitHub
git push -u origin main

# Subsequent pushes
git push

# Pull latest changes
git pull
```

### Commit Message Format
```
type(scope): subject

feat: Add new feature
fix: Fix a bug
docs: Documentation changes
style: Code style changes
refactor: Refactor code
perf: Performance improvements
test: Add tests

Examples:
git commit -m "feat: Implement JWT authentication"
git commit -m "fix: Correct password hashing bug"
git commit -m "docs: Update README with API endpoints"
```

## Testing Commands

### Test Backend Endpoints
```bash
# Health check
curl http://localhost:5000/api/health

# Get all memes
curl http://localhost:5000/api/memes

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"pass123","confirmPassword":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"pass123"}'
```

### Test Frontend
```bash
# Check if frontend is running
curl http://localhost:3000

# View build info
npm run build
```

## Environment Setup

### Backend .env Creation
```bash
# Using echo (Windows)
echo DB_HOST=localhost > .env
echo DB_USER=root >> .env
echo DB_PASSWORD=your_password >> .env
echo DB_NAME=grokmemehub_db >> .env
echo JWT_SECRET=super_secret_key >> .env
echo PORT=5000 >> .env
echo NODE_ENV=development >> .env

# Or create manually in text editor
# Copy .env.example → .env → Edit values
```

### Frontend .env Creation
```bash
# Using echo
echo REACT_APP_API_URL=http://localhost:5000/api > .env

# Or copy and edit
# Copy .env.example → .env
```

## Dependency Management

### Install All Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update all
npm update

# Update specific package
npm install package-name@latest
```

### Remove Dependencies
```bash
# Remove package
npm uninstall package-name

# Or remove from package.json and run
npm install
```

## Debugging Commands

### Check Running Processes
```bash
# Windows - find process on port 5000
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F

# Or change port in .env
```

### View Logs
```bash
# Backend logs (running in npm run dev terminal)
# Frontend logs (running in npm start terminal)

# Browser console logs
# Press F12 → Console tab

# Check backend errors
# Terminal where npm run dev is running
```

### Clear Cache
```bash
# Clear npm cache
npm cache clean --force

# Clear React build cache
cd frontend
rm -rf build node_modules
npm install
npm start

# Clear browser cache
# Press Ctrl+Shift+Delete in browser
```

## Deployment Commands (Render)

### Deploy Backend
```bash
# Ensure backend folder structure is correct:
# backend/
#   ├── server.js
#   ├── package.json
#   ├── routes/
#   ├── config/
#   ├── middleware/
#   └── utils/

# Push to GitHub
git add .
git commit -m "feat: Update API for production"
git push origin main

# Render auto-deploys on push
# Check https://dashboard.render.com for status
```

### Deploy Frontend (Vercel)
```bash
# Ensure frontend is built
cd frontend
npm run build

# Push to GitHub
git add .
git commit -m "feat: Update frontend"
git push origin main

# Vercel auto-deploys on push
# Check https://vercel.com/dashboard for status
```

### Deploy Database (Railway)
```bash
# Connect to Railway MySQL
mysql -h [RAILWAY_HOST] -u [USER] -p[PASSWORD]

# Import database schema
mysql -h [HOST] -u [USER] -p[PASSWORD] [DB] < database.sql

# Or via Railway UI - paste SQL and execute
```

## Production Environment Variables

### Render Backend
```env
DB_HOST=your-railway-host.railwayapp.io
DB_USER=postgres
DB_PASSWORD=your-password
DB_NAME=grokmemehub_db
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
PORT=3000
NODE_ENV=production
```

### Vercel Frontend
```env
REACT_APP_API_URL=https://your-render-app.onrender.com/api
```

## Monitoring Commands

### Check Server Status
```bash
# Local
curl http://localhost:5000/api/health

# Production (Render)
curl https://your-app.onrender.com/api/health

# Frontend health check
curl https://your-project.vercel.app
```

### View Render Logs
```bash
# Via dashboard: https://dashboard.render.com
# Select service → Logs tab
# Stream logs in real-time
```

### Database Connection Test
```bash
# Test MySQL connection
mysql -h your-host -u user -p -e "SELECT 1;"

# Test from backend
node -e "
const mysql = require('mysql2/promise');
mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'grokmemehub_db'
}).then(() => console.log('Connected!')).catch(err => console.error(err));
"
```

## Useful File Commands

### File Management
```bash
# View directory structure
dir /s c:\Users\Hp\Documents\2548515\grokmemehub

# List files in current directory
dir

# Create new file
type nul > filename.txt

# Copy file
copy source.txt destination.txt

# Delete file
del filename.txt

# View file contents
type filename.txt

# Search in files
findstr /r "search_term" *.js
```

### Directory Management
```bash
# Create directory
mkdir new_folder

# Remove empty directory
rmdir folder_name

# Remove directory with files
rmdir /s /q folder_name

# Change directory
cd path\to\folder

# Go back to previous directory
cd ..

# Go to root
cd \

# Current directory path
echo %cd%
```

## Docker Commands (Optional)

```bash
# Create Docker image for backend
docker build -t grokmemehub-api .

# Run Docker container
docker run -p 5000:5000 --env-file .env grokmemehub-api

# View running containers
docker ps

# Stop container
docker stop container_id

# Remove container
docker rm container_id
```

## Package.json Scripts Reference

### Backend Scripts
```json
{
  "start": "node server.js",        // Production
  "dev": "nodemon server.js"         // Development with auto-reload
}
```

### Frontend Scripts
```json
{
  "start": "react-scripts start",    // Development
  "build": "react-scripts build",    // Production build
  "test": "react-scripts test",      // Run tests
  "eject": "react-scripts eject"     // Eject from CRA (irreversible)
}
```

## Frequently Used Shortcuts

```bash
# Quick start local development (from project root)
# Terminal 1:
cd backend && npm run dev

# Terminal 2:
cd frontend && npm start

# Quick database reset
mysql -u root -p grokmemehub_db < backend/database.sql

# Quick git add and commit
git add . && git commit -m "message"

# Quick push to GitHub
git push origin main
```

## Troubleshooting Commands

```bash
# Clear node modules and reinstall
cd backend
rmdir /s /q node_modules
npm install

# Check if ports are available
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Check Node version
node --version

# Check npm version
npm --version

# Check MySQL version
mysql --version

# Update npm
npm install -g npm@latest

# Clear npm cache
npm cache clean --force

# Check installed packages
npm list

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

---

**Save this guide for quick reference during development!**
