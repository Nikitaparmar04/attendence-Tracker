const express = require("express");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const bcrypt = require("bcrypt");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const attendanceRoutes = require("./routes/attendance");
const classRoutes = require("./routes/class");







const app = express();
connectDB();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.use(session({
  secret: "attendance_secret",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: "mongodb://127.0.0.1:27017/attendance-tracker" })
}));

// Routes
app.use("/", authRoutes);
app.use("/", adminRoutes);
app.use("/", attendanceRoutes);
app.use("/classes", classRoutes);


// Start
app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
