const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const { sanitizeInput, validateEmail, validateUsername } = require('../utils/validators');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Register route
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    // Validation
    if (!validateUsername(username) || !validateEmail(email) || !password) {
      return res.status(400).json({ message: 'Invalid input' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const connection = await pool.getConnection();
    const sanitizedUsername = sanitizeInput(username);
    const sanitizedEmail = sanitizeInput(email);

    // Check if user exists
    const [existingUser] = await connection.query(
      'SELECT id FROM users WHERE username = ? OR email = ?',
      [sanitizedUsername, sanitizedEmail]
    );

    if (existingUser.length > 0) {
      connection.release();
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const [result] = await connection.query(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [sanitizedUsername, sanitizedEmail, hashedPassword]
    );

    connection.release();

    res.status(201).json({
      message: 'User registered successfully',
      userId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Login route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const connection = await pool.getConnection();
    const sanitizedEmail = sanitizeInput(email);

    const [users] = await connection.query(
      'SELECT id, username, password FROM users WHERE email = ?',
      [sanitizedEmail]
    );

    connection.release();

    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = users[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, email: sanitizedEmail },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, username: user.username, email: sanitizedEmail },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update location route
router.post('/update-location', verifyToken, async (req, res) => {
  try {
    const { location_lat, location_long } = req.body;
    const userId = req.user.id;

    if (!location_lat || !location_long) {
      return res.status(400).json({ message: 'Location coordinates required' });
    }

    const connection = await pool.getConnection();
    await connection.query(
      'UPDATE users SET location_lat = ?, location_long = ? WHERE id = ?',
      [location_lat, location_long, userId]
    );

    connection.release();

    res.json({ message: 'Location updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const connection = await pool.getConnection();

    const [users] = await connection.query(
      'SELECT id, username, email, location_lat, location_long FROM users WHERE id = ?',
      [userId]
    );

    connection.release();

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
