const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const StudentSchema = new mongoose.Schema({
  name: String,
  email: String,
  department: String
});

const Student = mongoose.model("Student", StudentSchema);

app.post("/addStudent", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send("Student Added");
});

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});