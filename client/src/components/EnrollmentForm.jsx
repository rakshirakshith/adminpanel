// safe default EnrollmentForm component (replace file content)
import React, { useEffect, useState } from "react";
import { getCourses } from "../services/course.service";
import { addEnrollment, updateEnrollment } from "../services/enrollment.service";

function EnrollmentForm({ enrollment = null, onSuccess }) {
  const [studentId, setStudentId] = useState(enrollment?.studentId || "");
  const [courseId, setCourseId] = useState(enrollment?.courseId || "");
  const [courses, setCourses] = useState([]);

  useEffect(() => { loadCourses(); }, []);

  async function loadCourses() {
    try {
      const data = await getCourses();
      setCourses(Array.isArray(data) ? data : (data?.data || []));
    } catch (err) {
      console.error("Failed to load courses", err);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = { studentId, courseId };
    try {
      if (enrollment && enrollment.id) {
        await updateEnrollment(enrollment.id, payload);
      } else {
        await addEnrollment(payload);
      }
      if (typeof onSuccess === "function") onSuccess();
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save enrollment");
    }
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{enrollment ? "Edit Enrollment" : "Add Enrollment"}</h3>
        <form onSubmit={handleSubmit}>
          <label>Student ID</label>
          <input value={studentId} onChange={(e) => setStudentId(e.target.value)} required />
          <label>Course</label>
          <select value={courseId} onChange={(e) => setCourseId(e.target.value)} required>
            <option value="">Select a course</option>
            {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
          <div style={{marginTop:10}}>
            <button type="submit">Save</button>
            <button type="button" style={{marginLeft:8}} onClick={() => onSuccess && onSuccess(null)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EnrollmentForm;
