// client/src/components/PaymentForm.jsx
import React, { useEffect, useState } from "react";
import { addPayment, updatePayment } from "../services/payment.service";
import { getStudents } from "../services/student.service";
import { getCourses } from "../services/course.service";

function PaymentForm({ payment = null, onSuccess, onCancel }) {
  const [studentId, setStudentId] = useState(payment?.studentId || "");
  const [courseId, setCourseId] = useState(payment?.courseId || "");
  const [amount, setAmount] = useState(payment?.amount ?? "");
  const [status, setStatus] = useState(payment?.status || "paid");
  const [date, setDate] = useState(payment?.date ? payment.date.substring(0,10) : new Date().toISOString().substring(0,10));

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    loadLookups();
  }, []);

  useEffect(() => {
    // keep form synced when editing prop changes
    setStudentId(payment?.studentId || "");
    setCourseId(payment?.courseId || "");
    setAmount(payment?.amount ?? "");
    setStatus(payment?.status || "paid");
    setDate(payment?.date ? payment.date.substring(0,10) : new Date().toISOString().substring(0,10));
  }, [payment]);

  async function loadLookups() {
    try {
      const s = await getStudents();
      const c = await getCourses();
      setStudents(Array.isArray(s) ? s : (s?.data || []));
      setCourses(Array.isArray(c) ? c : (c?.data || []));
    } catch (err) {
      console.error("Failed load lookups", err);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      studentId,
      courseId,
      amount: Number(amount || 0),
      status,
      date: date  // ISO date string (YYYY-MM-DD)
    };

    try {
      if (payment && payment.id) {
        await updatePayment(payment.id, payload);
      } else {
        await addPayment(payload);
      }
      if (typeof onSuccess === "function") onSuccess();
    } catch (err) {
      console.error("Save payment failed", err);
      alert("Failed to save payment");
    }
  }

  return (
    <div style={{
      position: "fixed", inset: 0, display: "flex", justifyContent: "center", alignItems: "center",
      background: "rgba(0,0,0,0.35)", zIndex: 9999
    }}>
      <div style={{ background: "white", padding: 20, borderRadius: 8, width: 540, maxWidth: "96%" }}>
        <h3>{payment ? "Edit Payment" : "Add Payment"}</h3>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label>Student</label><br />
            <select value={studentId} onChange={(e) => setStudentId(e.target.value)} required style={{ width: "100%", padding: 8 }}>
              <option value="">Select student</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.name ?? s.email ?? `#${s.id}`}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Course</label><br />
            <select value={courseId} onChange={(e) => setCourseId(e.target.value)} required style={{ width: "100%", padding: 8 }}>
              <option value="">Select course</option>
              {courses.map(c => <option key={c.id} value={c.id}>{c.title ?? `#${c.id}`}</option>)}
            </select>
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <div style={{ flex: 1 }}>
              <label>Amount</label><br />
              <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required style={{ width: "100%", padding: 8 }} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Status</label><br />
              <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: "100%", padding: 8 }}>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Date</label><br />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required style={{ width: "220px", padding: 8 }} />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button type="button" onClick={onCancel} style={{ padding: "8px 12px" }}>Cancel</button>
            <button type="submit" style={{ padding: "8px 12px" }}>{payment ? "Save" : "Create"}</button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default PaymentForm;
