import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllCourses } from "../../services/course.service";

export default function CoursesList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await getAllCourses();
      setCourses(res || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="py-6">
      <h2 className="text-3xl font-semibold mb-6 text-slate-800">Available Courses</h2>

      {loading && <div className="text-slate-600">Loading...</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course._id || course.id} className="glass-card glass-hover p-5">
            <div className="text-lg font-semibold text-slate-800 mb-2">{course.title}</div>
            <div className="text-slate-600 text-sm mb-4">{course.description}</div>
            <div className="text-xl font-bold text-indigo-600 mb-4">₹{course.price}</div>

            <Link
              to={`/courses/${course._id || course.id}`}
              className="glass-button w-full text-center block py-2 rounded-lg"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
