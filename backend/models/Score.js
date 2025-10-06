const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema({
  username: String,               // 👈 Save username for leaderboard
  category: String,
  score: Number,
  total: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Score', scoreSchema);
