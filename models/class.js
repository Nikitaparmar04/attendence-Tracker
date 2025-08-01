const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
});

// ✅ Check if model already exists
module.exports = mongoose.models.Class || mongoose.model("Class", classSchema);
