const express = require('express');
const multer = require('multer');
const path = require('path');
const pool = require('../config/database');
const { verifyToken } = require('../middleware/auth');
const { sanitizeInput } = require('../utils/validators');

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Invalid file type'));
  },
});

// Get all memes with pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;
    const sort = req.query.sort || 'created_at';
    const category = req.query.category;
    const search = req.query.search;

    let query = 'SELECT m.*, u.username, COUNT(r.id) as reaction_count FROM memes m LEFT JOIN users u ON m.uploader_id = u.id LEFT JOIN reactions r ON m.id = r.meme_id';
    const params = [];

    if (category) {
      query += ' WHERE m.category = ?';
      params.push(sanitizeInput(category));
    }

    if (search) {
      const searchTerm = `%${sanitizeInput(search)}%`;
      if (params.length > 0) {
        query += ' AND (m.title LIKE ? OR m.caption LIKE ?)';
      } else {
        query += ' WHERE (m.title LIKE ? OR m.caption LIKE ?)';
      }
      params.push(searchTerm, searchTerm);
    }

    query += ' GROUP BY m.id ORDER BY ';

    if (sort === 'trending') {
      query += 'reaction_count DESC';
    } else {
      query += 'm.created_at DESC';
    }

    query += ` LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const connection = await pool.getConnection();
    const [memes] = await connection.query(query, params);
    connection.release();

    res.json({
      memes,
      page,
      limit,
      total: memes.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get trending memes
router.get('/trending', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const connection = await pool.getConnection();

    const [memes] = await connection.query(
      `SELECT m.*, u.username, COUNT(r.id) as reaction_count 
       FROM memes m 
       LEFT JOIN users u ON m.uploader_id = u.id 
       LEFT JOIN reactions r ON m.id = r.meme_id 
       GROUP BY m.id 
       ORDER BY reaction_count DESC 
       LIMIT ?`,
      [limit]
    );

    connection.release();
    res.json(memes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single meme
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [memes] = await connection.query(
      `SELECT m.*, u.username, COUNT(r.id) as reaction_count 
       FROM memes m 
       LEFT JOIN users u ON m.uploader_id = u.id 
       LEFT JOIN reactions r ON m.id = r.meme_id 
       WHERE m.id = ? 
       GROUP BY m.id`,
      [id]
    );

    connection.release();

    if (memes.length === 0) {
      return res.status(404).json({ message: 'Meme not found' });
    }

    res.json(memes[0]);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new meme (authenticated)
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const { title, caption, category, image_url } = req.body;
    const userId = req.user.id;

    if (!title || !caption || !category) {
      return res.status(400).json({ message: 'Title, caption, and category required' });
    }

    if (caption.length > 140) {
      return res.status(400).json({ message: 'Caption must be 140 characters or less' });
    }

    const connection = await pool.getConnection();
    const sanitizedTitle = sanitizeInput(title);
    const sanitizedCaption = sanitizeInput(caption);
    const sanitizedCategory = sanitizeInput(category);
    const memeImageUrl = image_url || `https://via.placeholder.com/400x300?text=${encodeURIComponent(sanitizedTitle)}`;

    const [result] = await connection.query(
      'INSERT INTO memes (title, caption, image_url, category, uploader_id) VALUES (?, ?, ?, ?, ?)',
      [sanitizedTitle, sanitizedCaption, memeImageUrl, sanitizedCategory, userId]
    );

    connection.release();

    res.status(201).json({
      message: 'Meme created successfully',
      memeId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update meme (authenticated, only owner)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, caption, category } = req.body;
    const userId = req.user.id;

    if (!title || !caption || !category) {
      return res.status(400).json({ message: 'Title, caption, and category required' });
    }

    const connection = await pool.getConnection();

    const [memes] = await connection.query('SELECT uploader_id FROM memes WHERE id = ?', [id]);

    if (memes.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Meme not found' });
    }

    if (memes[0].uploader_id !== userId) {
      connection.release();
      return res.status(403).json({ message: 'Not authorized to update this meme' });
    }

    const sanitizedTitle = sanitizeInput(title);
    const sanitizedCaption = sanitizeInput(caption);
    const sanitizedCategory = sanitizeInput(category);

    await connection.query(
      'UPDATE memes SET title = ?, caption = ?, category = ? WHERE id = ?',
      [sanitizedTitle, sanitizedCaption, sanitizedCategory, id]
    );

    connection.release();

    res.json({ message: 'Meme updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete meme (authenticated, only owner)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const connection = await pool.getConnection();

    const [memes] = await connection.query('SELECT uploader_id FROM memes WHERE id = ?', [id]);

    if (memes.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Meme not found' });
    }

    if (memes[0].uploader_id !== userId) {
      connection.release();
      return res.status(403).json({ message: 'Not authorized to delete this meme' });
    }

    await connection.query('DELETE FROM memes WHERE id = ?', [id]);

    connection.release();

    res.json({ message: 'Meme deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user's memes
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const connection = await pool.getConnection();

    const [memes] = await connection.query(
      'SELECT * FROM memes WHERE uploader_id = ? ORDER BY created_at DESC',
      [userId]
    );

    connection.release();
    res.json(memes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
