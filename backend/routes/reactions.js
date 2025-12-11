const express = require('express');
const pool = require('../config/database');
const { verifyToken } = require('../middleware/auth');
const { sanitizeInput } = require('../utils/validators');

const router = express.Router();

const VALID_REACTIONS = ['laugh', 'robot', 'think', 'love', 'wow'];

// Add reaction (authenticated)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { meme_id, reaction_type } = req.body;
    const userId = req.user.id;

    if (!meme_id || !reaction_type) {
      return res.status(400).json({ message: 'Meme ID and reaction type required' });
    }

    if (!VALID_REACTIONS.includes(reaction_type)) {
      return res.status(400).json({ message: 'Invalid reaction type' });
    }

    const connection = await pool.getConnection();

    // Check if meme exists
    const [memes] = await connection.query('SELECT id FROM memes WHERE id = ?', [meme_id]);

    if (memes.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Meme not found' });
    }

    // Try to insert reaction
    try {
      const [result] = await connection.query(
        'INSERT INTO reactions (meme_id, user_id, reaction_type) VALUES (?, ?, ?)',
        [meme_id, userId, reaction_type]
      );

      connection.release();

      res.status(201).json({
        message: 'Reaction added successfully',
        reactionId: result.insertId,
      });
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        // Update existing reaction
        await connection.query(
          'UPDATE reactions SET reaction_type = ? WHERE meme_id = ? AND user_id = ?',
          [reaction_type, meme_id, userId]
        );

        connection.release();

        res.json({ message: 'Reaction updated successfully' });
      } else {
        throw error;
      }
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all reactions for a meme
router.get('/meme/:meme_id', async (req, res) => {
  try {
    const { meme_id } = req.params;
    const connection = await pool.getConnection();

    const [reactions] = await connection.query(
      `SELECT r.*, u.username 
       FROM reactions r 
       LEFT JOIN users u ON r.user_id = u.id 
       WHERE r.meme_id = ?`,
      [meme_id]
    );

    connection.release();
    res.json(reactions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get reaction counts for a meme
router.get('/count/:meme_id', async (req, res) => {
  try {
    const { meme_id } = req.params;
    const connection = await pool.getConnection();

    const [counts] = await connection.query(
      `SELECT reaction_type, COUNT(*) as count 
       FROM reactions 
       WHERE meme_id = ? 
       GROUP BY reaction_type`,
      [meme_id]
    );

    connection.release();

    const reactionCounts = {};
    VALID_REACTIONS.forEach(type => {
      reactionCounts[type] = 0;
    });

    counts.forEach(row => {
      reactionCounts[row.reaction_type] = row.count;
    });

    res.json(reactionCounts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete reaction (authenticated)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const connection = await pool.getConnection();

    const [reactions] = await connection.query('SELECT user_id FROM reactions WHERE id = ?', [id]);

    if (reactions.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Reaction not found' });
    }

    if (reactions[0].user_id !== userId) {
      connection.release();
      return res.status(403).json({ message: 'Not authorized to delete this reaction' });
    }

    await connection.query('DELETE FROM reactions WHERE id = ?', [id]);

    connection.release();

    res.json({ message: 'Reaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user reactions
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const connection = await pool.getConnection();

    const [reactions] = await connection.query(
      'SELECT * FROM reactions WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    connection.release();
    res.json(reactions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
