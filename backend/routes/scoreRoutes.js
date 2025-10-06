const express = require('express');
const router = express.Router();
const Score = require('../models/Score'); // make sure this path is correct

// Save a new score
router.post('/', async (req, res) => {
  try {
    const { username, category, score, total } = req.body;
    const newScore = new Score({ username, category, score, total });
    await newScore.save();
    res.status(201).json({ message: 'Score saved' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save score' });
  }
});

// ✅ Leaderboard route
router.get('/leaderboard', async (req, res) => {
  try {
    const topScores = await Score.find().sort({ score: -1 }).limit(10); // top 10
    res.json(topScores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

module.exports = router;
