// client/src/components/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const linkStyle = {
    display: "block",
    padding: "10px 14px",
    color: "#111827",
    textDecoration: "none",
  };

  return (
    <aside
      style={{
        width: 220,
        borderRight: "1px solid #e5e7eb",
        minHeight: "calc(100vh - 60px)",
        background: "#fff",
      }}
    >
      <nav style={{ padding: 12 }}>
        <div style={{ marginBottom: 10, fontWeight: 700 }}>Menu</div>

        <Link to="/admin" style={linkStyle}>Dashboard</Link>
        <Link to="/admin/courses" style={linkStyle}>Manage Courses</Link>
        <Link to="/admin/students" style={linkStyle}>Manage Students</Link>
        <Link to="/admin/payments" style={linkStyle}>Manage Payments</Link>
        <Link to="/admin/enrollments" style={linkStyle}>Manage Enrollments</Link>
      </nav>
    </aside>
  );
}
