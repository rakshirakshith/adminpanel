// client/src/pages/Admin/Students.jsx
import React, { useEffect, useState } from "react";
import {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "@/services/student.service";

import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    _id: "",
    name: "",
    email: "",
    phone: "",
  });

  // Fetch all students
  const loadStudents = async () => {
    try {
      setLoading(true);
      const data = await getAllStudents();
      setStudents(data);
    } catch (err) {
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Open Add Student Modal
  const openAddModal = () => {
    setEditMode(false);
    setFormData({
      _id: "",
      name: "",
      email: "",
      phone: "",
    });
    setModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (item) => {
    setEditMode(true);
    setFormData(item);
    setModalOpen(true);
  };

  // Handle Input
  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  // Submit Add/Edit
  const handleSubmit = async () => {
    if (!formData.name.trim()) return toast.error("Name required");
    if (!formData.email.trim()) return toast.error("Email required");
    if (!formData.phone.trim()) return toast.error("Phone required");

    try {
      if (editMode) {
        await updateStudent(formData._id, formData);
        toast.success("Student updated!");
      } else {
        await addStudent(formData);
        toast.success("Student added!");
      }
      setModalOpen(false);
      loadStudents();
    } catch (err) {
      toast.error("Operation failed");
    }
  };

  // Delete Student
  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteStudent(id);
      toast.success("Deleted");
      loadStudents();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Students</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} /> Add Student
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
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr
                  key={s._id}
                  className="border-b hover:bg-gray-100 transition"
                >
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.email}</td>
                  <td className="p-3">{s.phone}</td>
                  <td className="p-3 flex gap-4 justify-center">
                    <button
                      onClick={() => openEditModal(s)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(s._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    No students found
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
              {editMode ? "Edit Student" : "Add Student"}
            </h2>

            {/* Form */}
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
              placeholder="Name"
            />
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
              placeholder="Email"
            />
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
              placeholder="Phone"
            />

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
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
