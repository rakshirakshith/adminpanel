import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getEnrollmentsByStudent } from "../../services/enrollment.service";
import { getStudentById } from "../../services/student.service";
import { getCourseById } from "../../services/course.service";
import { getPaymentsByStudent } from "../../services/payment.service";
import toast from "react-hot-toast";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const studentId = typeof window !== "undefined" && localStorage.getItem("studentToken");

  const [student, setStudent] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!studentId) {
      toast.error("Please login");
      navigate("/user/login");
      return;
    }

    async function load() {
      setLoading(true);
      try {
        const s = await getStudentById(studentId);
        setStudent(s);

        const en = await getEnrollmentsByStudent(studentId);
        const enriched = await Promise.all((en || []).map(async (e) => {
          const c = await getCourseById(e.courseId);
          return { ...e, courseTitle: c?.title ?? `Course ${e.courseId}`, price: c?.price };
        }));
        setEnrollments(enriched);

        const pay = await getPaymentsByStudent(studentId);
        setPayments(pay || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [studentId, navigate]);

  if (loading) return <div className="text-slate-600">Loading dashboard…</div>;

  return (
    <div className="py-6">
      <div className="glass-card p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Welcome, {student?.name || "Student"}</h2>
            <p className="text-slate-600">{student?.email}</p>
            {student?.phone && <p className="text-slate-600">Phone: {student.phone}</p>}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/student/profile" className="glass-button px-4 py-2 rounded-lg text-sm">Edit Profile</Link>
            <button onClick={() => { localStorage.removeItem("studentToken"); navigate("/"); }} className="px-3 py-2 border rounded-lg text-sm text-red-600">
              Logout
            </button>
          </div>
        </div>
      </div>

      <h3 className="text-2xl font-semibold mb-4 text-slate-800">My Enrollments</h3>

      {enrollments.length === 0 && (
        <div className="text-slate-600 mb-6">
          No enrollments yet. <Link to="/courses" className="text-indigo-600">Browse courses</Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {enrollments.map((e) => (
          <div key={e.id ?? e._id} className="glass-card glass-hover p-5">
            <h4 className="text-xl font-semibold text-slate-800 mb-1">{e.courseTitle}</h4>
            <div className="text-slate-700 text-sm mb-1">Enrollment ID: {e.id ?? e._id}</div>

            <div className="text-slate-700 text-sm mb-2">
              Status:
              {e.status === "active" && <span className="px-2 py-1 text-xs rounded-lg bg-indigo-500/20 text-indigo-700 font-medium ml-2">Active</span>}
              {e.status === "completed" && <span className="px-2 py-1 text-xs rounded-lg bg-gray-500/20 text-gray-700 font-medium ml-2">Completed</span>}
            </div>

            <div className="text-slate-700 text-sm mb-3">Price: ₹{e.price}</div>

            <div className="flex gap-3 mt-3">
              <button onClick={() => navigate(`/student/enrollpay?courseId=${e.courseId}&enrollmentId=${e.id ?? e._id}`)} className="glass-button px-4 py-2 rounded-lg">Pay Now</button>
              <button onClick={() => navigate(`/courses/${e.courseId}`)} className="px-4 py-2 border rounded-lg text-sm">View Course</button>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-2xl font-semibold mb-4 text-slate-800">Payments & Receipts</h3>

      {payments.length === 0 && <div className="text-slate-600">No payments yet.</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {payments.map((p) => (
          <div key={p.id ?? p._id} className="glass-card glass-hover p-5">
            <div className="text-lg font-semibold text-slate-800 mb-1">Payment ID: {p.id ?? p._id}</div>
            <div className="text-slate-600 text-sm mb-1">Amount: ₹{p.amount}</div>
            <div className="text-slate-600 text-sm mb-1">Method: {p.method}</div>

            <div className="text-slate-600 text-sm mb-3">
              Status:
              {p.status === "paid" && <span className="px-2 py-1 text-xs rounded-lg bg-green-600/20 text-green-700 font-medium ml-2">Paid</span>}
              {p.status === "pending" && <span className="px-2 py-1 text-xs rounded-lg bg-yellow-500/20 text-yellow-700 font-medium ml-2">Pending</span>}
              {p.status === "failed" && <span className="px-2 py-1 text-xs rounded-lg bg-red-600/20 text-red-700 font-medium ml-2">Failed</span>}
            </div>

            <button onClick={() => navigate(`/student/receipt/${p.id ?? p._id}`)} className="glass-button px-4 py-2 rounded-lg">View Receipt</button>
          </div>
        ))}
      </div>
    </div>
  );
}
