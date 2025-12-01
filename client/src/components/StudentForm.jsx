// client/src/components/StudentForm.jsx
import React, { useEffect, useState } from "react";
import { addStudent, updateStudent } from "../services/student.service";

function StudentForm({ student = null, onSuccess, onCancel }) {
  const [name, setName] = useState(student?.name || "");
  const [email, setEmail] = useState(student?.email || "");
  const [phone, setPhone] = useState(student?.phone || "");
  const [notes, setNotes] = useState(student?.notes || "");

  useEffect(() => {
    setName(student?.name || "");
    setEmail(student?.email || "");
    setPhone(student?.phone || "");
    setNotes(student?.notes || "");
  }, [student]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name, email, phone, notes };

    try {
      if (student && student.id) {
        await updateStudent(student.id, payload);
      } else {
        await addStudent(payload);
      }
      if (typeof onSuccess === "function") onSuccess();
    } catch (err) {
      console.error("Save student failed", err);
      alert("Failed to save student");
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, display: "flex", justifyContent: "center", alignItems: "center",
      background: "rgba(0,0,0,0.35)", zIndex: 9999
    }}>
      <div style={{ background: "white", padding: 20, borderRadius: 8, width: 520, maxWidth: "95%" }}>
        <h3>{student ? "Edit Student" : "Add Student"}</h3>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label>Name</label><br />
            <input value={name} onChange={(e) => setName(e.target.value)} required style={{ width: "100%", padding: 8 }} />
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Email</label><br />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%", padding: 8 }} />
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Phone</label><br />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%", padding: 8 }} />
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Notes</label><br />
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} style={{ width: "100%", padding: 8 }} />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button type="button" onClick={onCancel} style={{ padding: "8px 12px" }}>Cancel</button>
            <button type="submit" style={{ padding: "8px 12px" }}>{student ? "Save" : "Create"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
