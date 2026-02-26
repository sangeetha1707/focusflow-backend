const express = require("express");
const router = express.Router();
const Session = require("../models/session");

// Save session
router.post("/", async (req, res) => {
  try {
    const { taskName, duration } = req.body;
    const newSession = new Session({ taskName, duration });
    await newSession.save();
    res.status(201).json(newSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Get all sessions
router.get("/", async (req, res) => {
  try {
    const sessions = await Session.find();
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Get today's sessions
router.get("/today", async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const sessions = await Session.find({
      date: { $gte: start }
    });

    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Weekly stats
router.get("/week", async (req, res) => {
  try {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);

    const sessions = await Session.find({
      date: { $gte: weekStart }
    });

    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;