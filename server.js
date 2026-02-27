const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [];
let idCounter = 1;

// Login API
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin123") {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// Add Student
app.post("/api/students", (req, res) => {
  const { name, roll, subject } = req.body;

  const newStudent = {
    id: idCounter++,
    name,
    roll,
    subject,
    attendance: 0
  };

  students.push(newStudent);
  res.json(newStudent);
});

// Get Students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// Delete Student
app.delete("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  students = students.filter(s => s.id !== id);
  res.json({ success: true });
});

// Mark Attendance
app.post("/api/attendance/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (student) {
    student.attendance += 1;
    res.json(student);
  } else {
    res.status(404).json({ error: "Student not found" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});