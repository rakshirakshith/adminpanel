// client/src/components/PaymentForm.jsx
import React, { useEffect, useState } from "react";

export default function PaymentForm({ initial = null, onCancel, onSave }) {
  const [studentId, setStudentId] = useState(initial?.studentId || "");
  const [amount, setAmount] = useState(initial?.amount ?? "");
  const [date, setDate] = useState(
    initial?.date ? initial.date.split("T")[0] : new Date().toISOString().slice(0, 10)
  );
  const [status, setStatus] = useState(initial?.status || "pending");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setStudentId(initial?.studentId || "");
    setAmount(initial?.amount ?? "");
    setDate(initial?.date ? initial.date.split("T")[0] : new Date().toISOString().slice(0, 10));
    setStatus(initial?.status || "pending");
  }, [initial]);

  const validate = () => {
    if (!studentId) return "Student ID is required";
    if (!amount || Number(amount) <= 0) return "Amount must be > 0";
    if (!date) return "Date is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) return alert(v);
    setSaving(true);
    try {
      const payload = {
        studentId,
        amount: Number(amount),
        date: new Date(date).toISOString(),
        status,
      };
      await onSave(payload);
    } catch (err) {
      console.error(err);
      alert("Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3 style={{ marginTop: 0 }}>{initial ? "Edit Payment" : "Add Payment"}</h3>
        <form onSubmit={handleSubmit}>
          <div style={field}>
            <label>Student ID</label>
            <input value={studentId} onChange={(e) => setStudentId(e.target.value)} />
          </div>

          <div style={field}>
            <label>Amount</label>
            <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>

          <div style={field}>
            <label>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div style={field}>
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
            </select>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
            <button type="button" onClick={onCancel} disabled={saving}>Cancel</button>
            <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.35)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const modalStyle = {
  width: 420,
  background: "#fff",
  padding: 18,
  borderRadius: 8,
  boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
};

const field = { display: "flex", flexDirection: "column", gap: 6, marginBottom: 10 };
