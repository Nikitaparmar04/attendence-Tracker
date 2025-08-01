const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Class = require("../models/class"); // ✅ Class model
const router = express.Router();

// ✅ Middleware to redirect logged-in users from login page
function redirectIfLoggedIn(req, res, next) {
  if (req.session.user) return res.redirect("/dashboard");
  next();
}

// ✅ Middleware to protect routes
function isAuthenticated(req, res, next) {
  if (!req.session.user) return res.redirect("/login");
  next();
}

// ✅ Show Login Page
router.get("/login", redirectIfLoggedIn, (req, res) => {
  res.render("login", { error: null });
});

// ✅ Handle Login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) {
    return res.render("login", { error: "❌ User not found" });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.render("login", { error: "❌ Invalid credentials" });
  }

  // ✅ Store user info in session
  req.session.user = {
    id: user._id,
    username: user.username,
    role: user.role
  };

  res.redirect("/dashboard");
});

// ✅ Show Register Page
router.get("/register", redirectIfLoggedIn, (req, res) => {
  res.render("register", { error: null });
});

// ✅ Handle Registration
router.post("/register", async (req, res) => {
  const { username, password, role } = req.body;

  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.render("register", { error: "❌ Username already taken" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({
    username,
    password: hashedPassword,
    role: role || "user"
  });

  await newUser.save();

  res.redirect("/login");
});

// ✅ Dashboard (Protected Route)
router.get("/dashboard", isAuthenticated, async (req, res) => {
  try {
    const classes = await Class.find();
    res.render("dashboard", { user: req.session.user, classes });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// ✅ Logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

module.exports = router;
