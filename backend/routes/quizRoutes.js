const express = require("express");
const Quiz = require("../models/Quiz");
const router = express.Router();

// Get All Quiz Topics
router.get("/", async (req, res) => {
  const quizzes = await Quiz.find({}, "topic");
  res.json(quizzes);
});

// Get Questions by Topic
router.get("/:topic", async (req, res) => {
  const quiz = await Quiz.findOne({ topic: req.params.topic });
  res.json(quiz);
});

module.exports = router;
