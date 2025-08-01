const express = require("express");
const Student = require("../models/student");
const Class = require("../models/class");
const Attendance = require("../models/Attendance");
const { Parser } = require('json2csv')
const router = express.Router();


router.get("/attendance/export", async (req, res) => {
  const records = await Attendance.find().populate("student");

  const data = records.map(record => ({
    Date: record.date.toISOString().split("T")[0],
    Name: record.student.name,
    RollNo: record.student.rollNo,
    Class: record.student.class.name,
    Status: record.status
  }));

  const parser = new Parser();
  const csv = parser.parse(data);

  res.header("Content-Type", "text/csv");
  res.attachment("attendance-records.csv");
  res.send(csv);
});

// Show form to mark attendance
router.get("/attendance", async (req, res) => {
  const classes = await Class.find();
  res.render("attendance", { classes, students: [], selectedClass: null });
});

// Load students for selected class
router.post("/attendance/load", async (req, res) => {
  const classId = req.body.classId;
  const students = await Student.find({ class: classId }).populate("class");
  const classes = await Class.find();
  res.render("attendance", { classes, students, selectedClass: classId });
});

// Save attendance
router.post("/attendance/mark", async (req, res) => {
  const { attendanceDate, studentIds, statuses } = req.body;

  for (let i = 0; i < studentIds.length; i++) {
    await Attendance.create({
      student: studentIds[i],
      date: attendanceDate,
      status: statuses[i]
    });
  }

  res.send("✅ Attendance marked successfully");
});

// View attendance records
router.get("/attendance/records", async (req, res) => {
  const classes = await Class.find();
  const students = await Student.find().populate("class");
  const { date, classId, studentId } = req.query;

  // Query object
  let query = {};
  if (date) query.date = date;
  if (studentId) query.student = studentId;

  if (classId) {
    const studentsInClass = await Student.find({ class: classId }).select("_id");
    query.student = { $in: studentsInClass.map(s => s._id) };
  }

  const records = await Attendance.find(query)
    .populate("student")
    .sort({ date: -1 });

  res.render("attendance-records", { records, classes, students, filters: { date, classId, studentId } });
});

module.exports = router;


// const express = require("express");
// const router = express.Router();
// const Student = require("../models/Student");
// const Class = require("../models/Class");
// const Attendance = require("../models/Attendance");

// // Attendance form display
// router.get("/mark", async (req, res) => {
//   const classes = await Class.find();
//   res.render("attendance/mark", { classes, students: [], selectedClass: null });
// });

// // Show students when class is selected
// router.post("/mark", async (req, res) => {
//   const classId = req.body.classId;
//   const students = await Student.find({ classId });
//   const classes = await Class.find();
//   res.render("attendance/mark", { classes, students, selectedClass: classId });
// });

// // Save attendance
// router.post("/submit", async (req, res) => {
//   const { selectedClass, presentStudents } = req.body;
//   const allStudents = await Student.find({ classId: selectedClass });

//   const today = new Date().toISOString().split("T")[0]; // only date part

//   for (const student of allStudents) {
//     const isPresent = Array.isArray(presentStudents)
//       ? presentStudents.includes(student._id.toString())
//       : presentStudents === student._id.toString();

//     await Attendance.create({
//       studentId: student._id,
//       classId: selectedClass,
//       date: today,
//       status: isPresent ? "Present" : "Absent"
//     });
//   }

//   res.redirect("/attendance/mark");
// });

// module.exports = router;

