const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/attendance-tracker").then(async () => {
  const username = "admin";
  const plainPassword = "admin123";

  const hashedPassword = await bcrypt.hash(plainPassword, 10);
  await User.create({
    username,
    password: hashedPassword,
    role: "admin",
  });

  console.log("✅ Admin user created successfully");
  process.exit();
}).catch(err => {
  console.log("❌ Error creating user:", err);
});
