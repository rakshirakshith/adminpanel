const Student = require("../models/student.model");
const Course = require("../models/course.model");
const Payment = require("../models/payment.model");
const Enrollment = require("../models/enrollment.model");
router.get("/stats", async (req, res) => {
  try {
    const students = await Student.countDocuments();
    const courses = await Course.countDocuments();
    const payments = await Payment.countDocuments();
    const enrollments = await Enrollment.countDocuments();

    res.json({
      success: true,
      data: {
        students,
        courses,
        payments,
        enrollments,
      },
    });
  } catch (error) {
    console.error("Stats Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});
router.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json({ success: true, data: students });
});

router.post("/students", async (req, res) => {
  const student = await Student.create(req.body);
  res.json({ success: true, data: student });
});

router.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, data: student });
});

router.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});
router.get("/courses", async (req, res) => {
  const courses = await Course.find();
  res.json({ success: true, data: courses });
});

router.post("/courses", async (req, res) => {
  const course = await Course.create(req.body);
  res.json({ success: true, data: course });
});

router.put("/courses/:id", async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, data: course });
});

router.delete("/courses/:id", async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});
router.get("/enrollments", async (req, res) => {
  const enrollments = await Enrollment.find()
    .populate("student")
    .populate("course");

  res.json({ success: true, data: enrollments });
});

router.post("/enrollments", async (req, res) => {
  const enrollment = await Enrollment.create(req.body);
  res.json({ success: true, data: enrollment });
});

router.put("/enrollments/:id", async (req, res) => {
  const updated = await Enrollment.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ success: true, data: updated });
});

router.delete("/enrollments/:id", async (req, res) => {
  await Enrollment.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});
