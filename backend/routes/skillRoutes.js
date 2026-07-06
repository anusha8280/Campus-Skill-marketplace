const express = require("express");
const router = express.Router();
const Skill = require("../models/Skill");

// GET all
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.findAll();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET one
router.get("/:id", async (req, res) => {
  try {
    const skill = await Skill.findByPk(req.params.id);
    if (skill) {
      res.json(skill);
    } else {
      res.status(404).json({ error: "Skill not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADD
router.post("/", async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.json(skill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const [updated] = await Skill.update(req.body, { where: { id: req.params.id } });
    if (updated) {
      const skill = await Skill.findByPk(req.params.id);
      res.json(skill);
    } else {
      res.status(404).json({ error: "Skill not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Skill.destroy({ where: { id: req.params.id } });
    if (deleted) {
      res.json({ message: "Deleted Successfully" });
    } else {
      res.status(404).json({ error: "Skill not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;