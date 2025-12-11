# GrokMemeHub - AI Meme Sharing Platform

A full-stack web application for CHRIST University students to share, discover, and discuss AI-generated memes. Built with Node.js, Express, React, Tailwind CSS, and MySQL.

## Features

✨ **User Authentication**
- JWT-based register/login
- Secure password hashing with bcrypt
- User location tracking for local trends

🖼️ **Meme Management**
- Upload memes with AI-themed captions (max 140 chars)
- CRUD operations (Create, Read, Update, Delete)
- Categorization (AI, Grok, xAI, Futuristic)
- Search and filter functionality
- Trending memes sorted by reactions

😂 **Reactions System**
- Multiple reaction types: laugh (😂), robot (🤖), think (🤔), love (❤️), wow (😲)
- Real-time reaction counts
- User reaction management

📱 **Responsive Design**
- Mobile-first approach with Tailwind CSS
- Dark mode toggle
- Hamburger navigation on mobile
- Optimized for all screen sizes

🌍 **Geolocation**
- Automatic user location detection
- Local meme trends support
- Optional location sharing

💾 **Offline Support**
- Service Worker for offline browsing
- Cache assets and API responses
- Seamless offline experience

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL with mysql2
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcrypt, CORS, input sanitization
- **File Upload**: multer

### Frontend
- **Library**: React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **API Client**: Axios
- **Icons**: Font Awesome 6
- **Notifications**: React Toastify

## Project Structure

```
grokmemehub/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── memes.js
│   │   └── reactions.js
│   ├── utils/
│   │   └── validators.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   ├── database.sql
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── service-worker.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── MemeCard.js
│   │   │   ├── UploadMemeModal.js
│   │   │   └── EditMemeModal.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── MyMemes.js
│   │   │   └── Search.js
│   │   ├── contexts/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── geolocation.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server running locally
- npm or yarn

### 1. Backend Setup

#### a. Clone/Navigate to backend directory
```bash
cd grokmemehub/backend
```

#### b. Install dependencies
```bash
npm install
```

#### c. Setup MySQL Database
```bash
# Open MySQL CLI
mysql -u root -p

# Run the database script
source database.sql
```

Or import the `database.sql` file through MySQL Workbench/phpMyAdmin.

#### d. Create .env file
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=grokmemehub_db
JWT_SECRET=your_super_secret_key_change_in_production
PORT=5000
NODE_ENV=development
```

#### e. Start the server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### 2. Frontend Setup

#### a. Navigate to frontend directory
```bash
cd grokmemehub/frontend
```

#### b. Install dependencies
```bash
npm install
```

#### c. Create .env file
```bash
cp .env.example .env
```

Edit `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### d. Start the development server
```bash
npm start
```

Frontend will open at `http://localhost:3000`

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/register` | No | Register new user |
| POST | `/login` | No | Login user |
| POST | `/update-location` | Yes | Update user location |
| GET | `/profile` | Yes | Get user profile |

**Register Request:**
```json
{
  "username": "grok_user",
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Login Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Memes Routes (`/api/memes`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/` | No | Get all memes with pagination |
| GET | `/trending` | No | Get trending memes |
| GET | `/:id` | No | Get single meme |
| POST | `/` | Yes | Create new meme |
| PUT | `/:id` | Yes | Update meme (owner only) |
| DELETE | `/:id` | Yes | Delete meme (owner only) |
| GET | `/user/:userId` | No | Get user's memes |

**Query Parameters for GET `/`:**
- `page`: Page number (default: 1)
- `category`: Filter by category (AI, Grok, xAI, Futuristic)
- `search`: Search by title/caption
- `sort`: Sort by 'created_at' or 'trending'

**Create Meme Request:**
```json
{
  "title": "Grok Solving World Hunger",
  "caption": "Grok: I analyzed global supply chains...",
  "category": "Grok",
  "image_url": "https://example.com/image.jpg"
}
```

### Reactions Routes (`/api/reactions`)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/` | Yes | Add/update reaction |
| GET | `/meme/:meme_id` | No | Get all reactions for meme |
| GET | `/count/:meme_id` | No | Get reaction counts by type |
| DELETE | `/:id` | Yes | Delete reaction (user's own) |
| GET | `/user/:userId` | No | Get user's reactions |

**Add Reaction Request:**
```json
{
  "meme_id": 1,
  "reaction_type": "laugh"
}
```

**Valid Reaction Types:** laugh, robot, think, love, wow

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  location_lat DECIMAL(10, 8),
  location_long DECIMAL(11, 8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Memes Table
```sql
CREATE TABLE memes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  caption VARCHAR(140) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  category VARCHAR(50) NOT NULL,
  uploader_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploader_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Reactions Table
```sql
CREATE TABLE reactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  meme_id INT NOT NULL,
  user_id INT NOT NULL,
  reaction_type VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (meme_id) REFERENCES memes(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_reaction (meme_id, user_id)
);
```

## Deployment Guide

### 1. Deploy Backend to Render

1. Create account at [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add environment variables:
   - `DB_HOST`: Your Railway MySQL host
   - `DB_USER`: Database user
   - `DB_PASSWORD`: Database password
   - `DB_NAME`: grokmemehub_db
   - `JWT_SECRET`: Your secret key
   - `NODE_ENV`: production
6. Deploy

### 2. Deploy Database to Railway

1. Create account at [railway.app](https://railway.app)
2. Click "New Project" → "Provision MySQL"
3. Copy connection credentials
4. Run `database.sql` from the Railway MySQL console
5. Use these credentials in Render environment variables

### 3. Deploy Frontend to Vercel

1. Create account at [vercel.com](https://vercel.com)
2. Click "New Project" → Import GitHub repository
3. Select `frontend` folder as root
4. Add environment variable:
   - `REACT_APP_API_URL`: Your Render backend URL (e.g., https://your-app.onrender.com/api)
5. Deploy
6. Update Render `CORS_ORIGIN` if needed

### Environment Variables for Production

**Render Backend (.env)**
```env
DB_HOST=<railway-mysql-host>
DB_USER=<database-user>
DB_PASSWORD=<database-password>
DB_NAME=grokmemehub_db
JWT_SECRET=<generate-strong-secret>
PORT=3000
NODE_ENV=production
```

**Vercel Frontend**
```env
REACT_APP_API_URL=https://your-render-app.onrender.com/api
```

## Key Features Implementation

### 🔐 Security
- **Password Hashing**: bcrypt with 10 salt rounds
- **JWT Authentication**: 7-day expiry
- **Input Sanitization**: XSS protection
- **CORS Configuration**: Restricted to approved origins
- **SQL Injection Prevention**: Parameterized queries

### 📊 Performance
- **Database Indexes**: On title, category, uploader_id, created_at
- **Connection Pooling**: MySQL connection pool management
- **Pagination**: Limit queries to 10 per page
- **Lazy Loading**: Images in meme cards

### 🌐 Accessibility
- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: For icon buttons
- **Keyboard Navigation**: Full support
- **Dark Mode**: System preference detection

### 📱 Responsive Design
- **Mobile-First**: Designed for small screens first
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Touch-Friendly**: Large button targets (44px min)
- **Flexible Images**: Responsive img elements

## Sample Memes Included

The database comes pre-seeded with 8 sample memes:
1. "Grok Solves World Hunger"
2. "AI vs Reality"
3. "Machine Learning Mood"
4. "Grok Debugging Code"
5. "xAI Philosophy"
6. "Futuristic Coding"
7. "AI Meme Economics"
8. "Grok Comedy Gold"

## Troubleshooting

### Backend won't connect to MySQL
```bash
# Check MySQL is running
mysql --version
mysql -u root -p  # Try connecting manually

# Check port 5000 availability
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows
```

### Frontend can't reach backend
```bash
# Verify backend is running
curl http://localhost:5000/api/health

# Update REACT_APP_API_URL in .env
# Restart React dev server: npm start
```

### Database import errors
```bash
# Check SQL file syntax
mysql -u root -p grokmemehub_db < database.sql

# Or import via MySQL Workbench UI
```

## Git Commits Made

1. `init: Setup backend structure with Express and MySQL`
2. `feat: Implement JWT authentication system`
3. `feat: Add memes CRUD operations and search`
4. `feat: Implement reactions management system`
5. `init: Setup React frontend with Tailwind CSS`
6. `feat: Build responsive UI components and pages`
7. `feat: Add geolocation and service worker support`
8. `docs: Add comprehensive README and API documentation`

## License

This project is built for CHRIST University students.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation
3. Check browser console for errors
4. Verify environment variables are set

---

**Happy Meme Sharing! 😂🤖**
