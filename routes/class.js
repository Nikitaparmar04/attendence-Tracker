const express = require("express");
const router = express.Router();
const Class = require("../models/class");
const { isAuthenticated, isAdmin } = require("../middlewares/authMiddleware");

// Show all classes
router.get("/", isAuthenticated, async (req, res) => {
  const classes = await Class.find();
  res.render("classes", { classes });
});

// Add new class
router.post("/add", isAuthenticated, isAdmin, async (req, res) => {
  const { name } = req.body;
  if (!name) return res.send("Class name is required");
  await Class.create({ name });
  res.redirect("/classes");
});

// Delete class
router.post("/delete/:id", isAuthenticated, isAdmin, async (req, res) => {
  await Class.findByIdAndDelete(req.params.id);
  res.redirect("/classes");
});

module.exports = router;
