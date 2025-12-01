// client/src/pages/Admin/Courses.jsx
import React, { useEffect, useState } from "react";
import {
  getAllCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "@/services/course.service";

import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    _id: "",
    title: "",
    description: "",
    price: "",
  });

  // Load all courses
  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await getAllCourses();
      setCourses(data);
    } catch (err) {
      toast.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  // Open Add Modal
  const openAddModal = () => {
    setEditMode(false);
    setFormData({
      _id: "",
      title: "",
      description: "",
      price: "",
    });
    setModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (item) => {
    setEditMode(true);
    setFormData(item);
    setModalOpen(true);
  };

  // Input change
  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  // Submit Add/Edit
  const handleSubmit = async () => {
    if (!formData.title.trim()) return toast.error("Title required");
    if (!formData.description.trim()) return toast.error("Description required");
    if (!formData.price.trim()) return toast.error("Price required");

    try {
      if (editMode) {
        await updateCourse(formData._id, formData);
        toast.success("Course updated!");
      } else {
        await addCourse(formData);
        toast.success("Course added!");
      }
      setModalOpen(false);
      loadCourses();
    } catch (err) {
      toast.error("Operation failed");
    }
  };

  // Delete course
  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteCourse(id);
      toast.success("Course deleted");
      loadCourses();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Courses</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} /> Add Course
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
                <th className="p-3">Title</th>
                <th className="p-3">Description</th>
                <th className="p-3">Price</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr
                  key={c._id}
                  className="border-b hover:bg-gray-100 transition"
                >
                  <td className="p-3">{c.title}</td>
                  <td className="p-3">{c.description}</td>
                  <td className="p-3 font-semibold">₹{c.price}</td>

                  <td className="p-3 flex gap-4 justify-center">
                    <button
                      onClick={() => openEditModal(c)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(c._id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {courses.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    No courses found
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
              {editMode ? "Edit Course" : "Add Course"}
            </h2>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
              placeholder="Course Title"
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
              rows={3}
              placeholder="Description"
            />

            <input
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
              placeholder="Price"
            />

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
