const mongoose = require("mongoose");
//const Student = require("../models/student")

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: String, required: true },
  class: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true }
});

module.exports = mongoose.models.Student || mongoose.model("Student", studentSchema);

