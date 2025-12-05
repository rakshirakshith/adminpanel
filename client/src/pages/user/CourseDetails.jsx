import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourseById } from "../../services/course.service";
import toast from "react-hot-toast";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);

  const studentToken = typeof window !== "undefined" && localStorage.getItem("studentToken");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await getCourseById(id);
        setCourse(res);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load course");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading || !course) {
    return <div className="text-slate-600">Loading course…</div>;
  }

  function handleEnroll() {
    if (!studentToken) {
      navigate("/user/login");
      return;
    }
    navigate(`/student/enrollpay?courseId=${course._id ?? course.id}`);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-6">
      <div>
        <h2 className="text-4xl font-bold text-slate-800 mb-4">{course.title}</h2>
        <p className="text-slate-600 text-lg mb-6">{course.description}</p>

        <div className="mb-6">
          <h4 className="text-xl font-semibold text-slate-800 mb-2">What you will learn</h4>
          <ul className="list-disc pl-5 text-slate-600">
            <li>Concepts explained with examples</li>
            <li>Hands-on assignments</li>
            <li>Lifetime access</li>
            <li>Certificate on completion</li>
          </ul>
        </div>

        <button onClick={handleEnroll} className="glass-button text-lg px-6 py-3 rounded-xl">
          Enroll Now — ₹{course.price}
        </button>
      </div>

      <div className="glass-card p-6 glass-hover">
        <div className="text-xl font-semibold text-slate-800 mb-2">Course Summary</div>
        <div className="text-slate-600 text-sm mb-4">Duration: <strong>Self-paced</strong></div>
        <div className="text-slate-600 text-sm mb-4">Level: <strong>Beginner</strong></div>
        <div className="mt-6 text-center">
          <button onClick={handleEnroll} className="glass-button w-full py-2 rounded-lg">Start Learning</button>
        </div>
      </div>
    </div>
  );
}
