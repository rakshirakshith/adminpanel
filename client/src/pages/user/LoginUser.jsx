import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllStudents, createStudent } from "../../services/student.service";
import toast from "react-hot-toast";

export default function LoginUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", name: "", phone: "" });
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const users = await getAllStudents();
      let student = users.find((u) => u.email === form.email);

      if (!student) {
        student = await createStudent({
          email: form.email,
          name: form.name || "New Student",
          phone: form.phone,
        });
      }

      localStorage.setItem("studentToken", student._id || student.id);
      toast.success("Login successful!");
      navigate("/student/dashboard");
    } catch (err) {
      toast.error("Login failed");
    }

    setLoading(false);
  }

  return (
    <div className="flex justify-center py-10">
      <form
        onSubmit={handleLogin}
        className="glass-card p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          Student Login
        </h2>

        <div className="mb-4">
          <label className="block text-slate-700 mb-1 font-medium">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border bg-white/40 backdrop-blur-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block text-slate-700 mb-1 font-medium">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="w-full px-4 py-2 rounded-lg border bg-white/40 backdrop-blur-lg"
          />
        </div>

        <div className="mb-6">
          <label className="block text-slate-700 mb-1 font-medium">Phone</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
            className="w-full px-4 py-2 rounded-lg border bg-white/40 backdrop-blur-lg"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="glass-button w-full py-2 text-lg rounded-xl"
        >
          {loading ? "Processing…" : "Login / Register"}
        </button>
      </form>
    </div>
  );
}
