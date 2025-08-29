const express = require("express");
const Note = require("../models/Bookhub");

const router = express.Router();

// GET /notes -> list notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: 1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

// POST /notes -> create note
router.post("/", async (req, res) => {
  try {
    if (!req.body.text || !req.body.text.trim()) {
      return res.status(400).json({ error: "text is required" });
    }
    const note = await Note.create({ text: req.body.text.trim() });
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ error: "Failed to create note" });
  }
});

module.exports = router;
