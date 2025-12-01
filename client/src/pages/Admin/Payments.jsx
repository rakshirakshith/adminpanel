// client/src/pages/Admin/Payments.jsx
import React, { useEffect, useState } from "react";
import {
  getAllPayments,
  addPayment,
  updatePayment,
  deletePayment,
} from "@/services/payment.service";

import { getAllStudents } from "@/services/student.service";
import { getAllCourses } from "@/services/course.service";

import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    _id: "",
    studentId: "",
    courseId: "",
    amount: "",
    status: "paid",
  });

  const loadData = async () => {
    try {
      setLoading(true);

      const [payList, studentList, courseList] = await Promise.all([
        getAllPayments(),
        getAllStudents(),
        getAllCourses(),
      ]);

      setPayments(payList);
      setStudents(studentList);
      setCourses(courseList);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load payments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setEditMode(false);
    setFormData({
      _id: "",
      studentId: "",
      courseId: "",
      amount: "",
      status: "paid",
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditMode(true);
    setFormData(item);
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!formData.studentId) return toast.error("Select student");
    if (!formData.courseId) return toast.error("Select course");
    if (!formData.amount.trim()) return toast.error("Enter amount");

    try {
      if (editMode) {
        await updatePayment(formData._id, formData);
        toast.success("Payment updated!");
      } else {
        await addPayment(formData);
        toast.success("Payment added!");
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      toast.error("Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deletePayment(id);
      toast.success("Payment deleted");
      loadData();
    } catch (err) {
      toast.error("Failed to delete");
    }
  };

  const getStudentName = (id) =>
    students.find((s) => s._id === id)?.name || "Unknown";

  const getCourseTitle = (id) =>
    courses.find((c) => c._id === id)?.title || "Unknown";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Payments</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          <Plus size={18} /> Add Payment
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
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr
                  key={p._id}
                  className="border-b hover:bg-gray-100 transition"
                >
                  <td className="p-3">{getStudentName(p.studentId)}</td>
                  <td className="p-3">{getCourseTitle(p.courseId)}</td>
                  <td className="p-3">₹{p.amount}</td>
                  <td className="p-3 capitalize">{p.status}</td>

                  <td className="p-3 flex gap-4 justify-center">
                    <button
                      onClick={() => openEditModal(p)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(p._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {payments.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No payments found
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
              {editMode ? "Edit Payment" : "Add Payment"}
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

            {/* Amount */}
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Amount"
              className="w-full border p-2 rounded mb-3"
            />

            {/* Status */}
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
            >
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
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
                className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700"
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
