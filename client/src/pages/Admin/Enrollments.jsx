// client/src/pages/Admin/Enrollments.jsx
import React, { useEffect, useState } from "react";
import {
  getAllEnrollments,
  addEnrollment,
  updateEnrollment,
  deleteEnrollment,
} from "@/services/enrollment.service";

import { getAllStudents } from "@/services/student.service";
import { getAllCourses } from "@/services/course.service";

import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [loading, setLoading] = useState(false);

  // Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    _id: "",
    studentId: "",
    courseId: "",
    status: "",
  });

  // Load all lists
  const loadData = async () => {
    try {
      setLoading(true);
      const [enrollList, studentList, courseList] = await Promise.all([
        getAllEnrollments(),
        getAllStudents(),
        getAllCourses(),
      ]);

      setEnrollments(enrollList);
      setStudents(studentList);
      setCourses(courseList);
    } catch (err) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Open Add modal
  const openAddModal = () => {
    setEditMode(false);
    setFormData({
      _id: "",
      studentId: "",
      courseId: "",
      status: "active",
    });
    setModalOpen(true);
  };

  // Open Edit modal
  const openEditModal = (item) => {
    setEditMode(true);
    setFormData(item);
    setModalOpen(true);
  };

  // Input handler
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Submit Add/Edit
  const handleSubmit = async () => {
    if (!formData.studentId) return toast.error("Select student");
    if (!formData.courseId) return toast.error("Select course");
    if (!formData.status.trim()) return toast.error("Status required");

    try {
      if (editMode) {
        await updateEnrollment(formData._id, formData);
        toast.success("Enrollment updated!");
      } else {
        await addEnrollment(formData);
        toast.success("Enrollment added!");
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      toast.error("Operation failed");
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteEnrollment(id);
      toast.success("Enrollment deleted");
      loadData();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  // Helpers
  const getStudentName = (id) =>
    students.find((s) => s._id === id)?.name || "Unknown";

  const getCourseTitle = (id) =>
    courses.find((c) => c._id === id)?.title || "Unknown";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Enrollments</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          <Plus size={18} /> Add Enrollment
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow p-4 overflow-x-auto">
        {loading ? (
          <p className="text-center p-4">Loading...</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50 text-gray-700">
                <th className="p-3">Student</th>
                <th className="p-3">Course</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((e) => (
                <tr
                  key={e._id}
                  className="border-b hover:bg-gray-100 transition"
                >
                  <td className="p-3">{getStudentName(e.studentId)}</td>
                  <td className="p-3">{getCourseTitle(e.courseId)}</td>
                  <td className="p-3 capitalize">{e.status}</td>

                  <td className="p-3 flex gap-4 justify-center">
                    <button
                      onClick={() => openEditModal(e)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(e._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {enrollments.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    No enrollments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              {editMode ? "Edit Enrollment" : "Add Enrollment"}
            </h2>

            {/* Student Select */}
            <select
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
            >
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>

            {/* Course Select */}
            <select
              name="courseId"
              value={formData.courseId}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
            >
              <option value="">Select Course</option>
              {courses.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.title}
                </option>
              ))}
            </select>

            {/* Status */}
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
            >
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
              >
                {editMode ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
