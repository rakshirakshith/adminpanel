import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudentById, updateStudent } from "../../services/student.service";
import toast from "react-hot-toast";

export default function StudentProfile() {
  const navigate = useNavigate();
  const id = localStorage.getItem("studentToken");

  const [profile, setProfile] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const s = await getStudentById(id);
        if (s) {
          setProfile({
            name: s.name,
            email: s.email,
            phone: s.phone,
          });
        }
      } catch {}
    }
    load();
  }, []);

  async function saveChanges(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await updateStudent(id, profile);
      toast.success("Profile updated!");
      navigate("/student/dashboard");
    } catch {
      toast.error("Failed to update profile");
    }

    setLoading(false);
  }

  return (
    <div className="flex justify-center py-10">
      <form
        onSubmit={saveChanges}
        className="glass-card p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          Edit Profile
        </h2>

        <label className="block mb-4">
          <span className="text-slate-700 font-medium">Name</span>
          <input
            type="text"
            value={profile.name}
            onChange={(e) =>
              setProfile({ ...profile, name: e.target.value })
            }
            className="w-full px-4 py-2 rounded-lg border bg-white/40 backdrop-blur-lg"
          />
        </label>

        <label className="block mb-4">
          <span className="text-slate-700 font-medium">Email</span>
          <input
            type="email"
            readOnly
            value={profile.email}
            className="w-full px-4 py-2 rounded-lg border bg-gray-200 cursor-not-allowed"
          />
        </label>

        <label className="block mb-6">
          <span className="text-slate-700 font-medium">Phone</span>
          <input
            type="text"
            value={profile.phone}
            onChange={(e) =>
              setProfile({ ...profile, phone: e.target.value })
            }
            className="w-full px-4 py-2 rounded-lg border bg-white/40 backdrop-blur-lg"
          />
        </label>

        <button
          type="submit"
          className="glass-button w-full py-2 rounded-lg text-lg"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
