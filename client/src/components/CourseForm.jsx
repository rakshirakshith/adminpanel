// client/src/components/CourseForm.jsx
import React, { useEffect, useState } from "react";
import { addCourse, updateCourse } from "../services/course.service";

function CourseForm({ course = null, onSuccess, onCancel }) {
  const [title, setTitle] = useState(course?.title || "");
  const [description, setDescription] = useState(course?.description || "");
  const [price, setPrice] = useState(course?.price ?? "");
  const [duration, setDuration] = useState(course?.duration || "");

  useEffect(() => {
    setTitle(course?.title || "");
    setDescription(course?.description || "");
    setPrice(course?.price ?? "");
    setDuration(course?.duration || "");
  }, [course]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { title, description, price: Number(price || 0), duration };

    try {
      if (course && course.id) {
        await updateCourse(course.id, payload);
      } else {
        await addCourse(payload);
      }
      if (typeof onSuccess === "function") onSuccess();
    } catch (err) {
      console.error("Course save failed", err);
      alert("Failed to save course");
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, display: "flex", justifyContent: "center", alignItems: "center",
      background: "rgba(0,0,0,0.35)", zIndex: 9999
    }}>
      <div style={{ background: "white", padding: 20, borderRadius: 8, width: 520, maxWidth: "95%" }}>
        <h3>{course ? "Edit Course" : "Add Course"}</h3>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label>Title</label><br />
            <input value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: "100%", padding: 8 }} />
          </div>

          <div style={{ marginBottom: 10 }}>
            <label>Description</label><br />
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} style={{ width: "100%", padding: 8 }} />
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <div style={{ flex: 1 }}>
              <label>Price</label><br />
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", padding: 8 }} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Duration</label><br />
              <input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g. 6 weeks" style={{ width: "100%", padding: 8 }} />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button type="button" onClick={onCancel} style={{ padding: "8px 12px" }}>Cancel</button>
            <button type="submit" style={{ padding: "8px 12px" }}>{course ? "Save" : "Create"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CourseForm;
