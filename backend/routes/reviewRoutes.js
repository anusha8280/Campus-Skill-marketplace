const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

// Get reviews
router.get("/:skillId", async (req, res) => {
  try {
    const reviews = await Review.findAll({ where: { skillId: req.params.skillId } });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add review
router.post("/", async (req, res) => {
  try {
    const review = await Review.create(req.body);
    res.json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;