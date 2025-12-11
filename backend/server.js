const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const memesRoutes = require('./routes/memes');
const reactionsRoutes = require('./routes/reactions');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/memes', memesRoutes);
app.use('/api/reactions', reactionsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error', error: err.message });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('POST   /api/auth/register');
  console.log('POST   /api/auth/login');
  console.log('POST   /api/auth/update-location');
  console.log('GET    /api/auth/profile');
  console.log('GET    /api/memes');
  console.log('GET    /api/memes/trending');
  console.log('GET    /api/memes/:id');
  console.log('POST   /api/memes');
  console.log('PUT    /api/memes/:id');
  console.log('DELETE /api/memes/:id');
  console.log('GET    /api/memes/user/:userId');
  console.log('POST   /api/reactions');
  console.log('GET    /api/reactions/meme/:meme_id');
  console.log('GET    /api/reactions/count/:meme_id');
  console.log('DELETE /api/reactions/:id');
  console.log('GET    /api/reactions/user/:userId');
});
