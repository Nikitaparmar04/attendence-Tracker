const express = require("express");
const Class = require("../models/class");
const Student = require("../models/student");
const { isAuthenticated, isAdmin } = require("../middlewares/authMiddleware");


const router = express.Router();

// Show class list and add form
router.get("/classes", async (req, res) => {
  const classes = await Class.find();
  res.render("classes", { classes });
});

// Handle add class
router.post("/classes", async (req, res) => {
  const { name, subject } = req.body;
  await Class.create({ name, subject });
  res.redirect("/classes");
});

// Show add student form
router.get("/students", async (req, res) => {
  const classes = await Class.find();
  const students = await Student.find().populate("class");
  res.render("students", { students, classes });
});

// Handle add student
router.post("/students", async (req, res) => {
  const { name, rollNo, classId } = req.body;
  await Student.create({ name, rollNo, class: classId });
  res.redirect("/students");
});

module.exports = router;
